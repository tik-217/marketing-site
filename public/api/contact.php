<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function fail(int $status): never { http_response_code($status); echo '{"ok":false}'; exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405);
// Браузерные заявки принимаем только с основного HTTPS-сайта.
if (($_SERVER['HTTP_ORIGIN'] ?? '') !== 'https://gabulyan-tigran.ru'
    || !in_array(strtolower($_SERVER['HTTP_HOST'] ?? ''), ['gabulyan-tigran.ru', 'gabulyan-tigran.ru:443'], true)
    || (isset($_SERVER['HTTP_SEC_FETCH_SITE']) && $_SERVER['HTTP_SEC_FETCH_SITE'] !== 'same-origin')) fail(403);
$mediaType = trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '', 2)[0]);
if (strcasecmp($mediaType, 'application/json') !== 0) fail(415);
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 8192) fail(413);
$input = json_decode(file_get_contents('php://input'), true);
// Принимаем только формат действующей формы, включая уже открытые вкладки.
if (!is_array($input) || count($input) !== 2 || !is_string($input['text'] ?? null)) fail(400);
$captchaToken = $input['captchaToken'] ?? null;
if (!is_string($captchaToken) || trim($captchaToken) === '' || strlen($captchaToken) > 6000) fail(403);
$lines = explode("\n", $input['text']);
if (array_shift($lines) !== 'Новая заявка с сайта') fail(400);
$phoneLine = array_pop($lines);
if (!is_string($phoneLine) || !preg_match('/\AТелефон: (\+?[0-9().\h-]{10,64})\z/u', $phoneLine, $match)) fail(400);
$digits = preg_replace('/[^0-9]/', '', $match[1]);
if (strlen($digits) < 10 || strlen($digits) > 15) fail(400);

$message = ['Новая заявка с сайта'];
if (isset($lines[0]) && str_starts_with($lines[0], 'Страница: ')) {
    $path = rtrim(substr(array_shift($lines), strlen('Страница: ')), '/') ?: '/';
    $pages = ['/', '/bankrotstvo', '/audit', '/privacy', '/cases',
        '/cases/legalizaciya-kommercheskih-obektov', '/cases/zaryadnye-stancii-dlya-elektromobiley'];
    // Не пересылаем произвольные пути или идентификаторы отчетов.
    $message[] = 'Страница: ' . (in_array($path, $pages, true) ? $path : 'Другая страница');
}
if ($lines) {
    $topics = ['Тема: Обсудить поисковые запросы', 'Тема: Получить бесплатный разбор',
        'Тема: Получить бесплатный расчет', 'Тема: Обсудить сайт и рекламу'];
    if (count($lines) !== 1 || !in_array($lines[0], $topics, true)) fail(400);
    $message[] = $lines[0];
}
$message[] = 'Телефон: ' . (str_starts_with($match[1], '+') ? '+' : '') . $digits;
$text = implode("\n", $message);
$configFile = __DIR__ . '/contact-config.php';
if (!is_file($configFile)) fail(503);
$config = require $configFile;
if (!is_array($config) || empty($config['token']) || empty($config['chat_id'])) fail(503);
if (empty($config['captchaSecret']) || !function_exists('curl_init')) fail(503);
$check = curl_init('https://smartcaptcha.cloud.yandex.ru/validate');
curl_setopt_array($check, [
    CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 3, CURLOPT_TIMEOUT => 6,
    CURLOPT_POSTFIELDS => http_build_query([
        'secret' => $config['captchaSecret'], 'token' => $captchaToken,
        'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
    ]),
]);
$body = curl_exec($check);
$code = curl_getinfo($check, CURLINFO_HTTP_CODE);
curl_close($check);
if ($body === false || $code !== 200) fail(503);
$verdict = json_decode($body, true);
if (($verdict['status'] ?? '') !== 'ok' || ($verdict['host'] ?? '') !== 'gabulyan-tigran.ru') fail(403);
// Ограничиваем частоту отправки с одного IP. Данные заявки здесь не сохраняются.
$rateFile = sys_get_temp_dir() . '/site-contact-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rate = fopen($rateFile, 'c+');
if (!$rate || !flock($rate, LOCK_EX)) fail(503);
$last = (int)stream_get_contents($rate);
if (time() - $last < 30) { flock($rate, LOCK_UN); fclose($rate); fail(429); }
ftruncate($rate, 0); rewind($rate); fwrite($rate, (string)time()); fflush($rate); flock($rate, LOCK_UN); fclose($rate);
$curl = curl_init('https://api.telegram.org/bot' . $config['token'] . '/sendMessage');
curl_setopt_array($curl, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15,
    CURLOPT_POSTFIELDS => http_build_query(['chat_id' => $config['chat_id'], 'text' => $text])]);
$result = curl_exec($curl);
$status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
curl_close($curl);
$data = $result === false ? null : json_decode($result, true);
if ($status !== 200 || !is_array($data) || empty($data['ok'])) fail(502);
echo '{"ok":true}';
