<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

/**
 * Единая точка логирования.
 * Формат: JSON Lines, по строке на событие.
 * ПДн (телефон, IP, captcha-токен) в лог не попадают.
 */
function app_log(string $level, string $event, array $ctx = []): void
{
    static $fh = null;
    static $path = null;

    if ($fh === null) {
        $dir = __DIR__ . '/logs';
        if (!is_dir($dir)) {
            @mkdir($dir, 0750, true);
        }
        $path = $dir . '/contact.log';
        // Ротация при превышении 5 МБ
        if (is_file($path) && filesize($path) > 5 * 1024 * 1024) {
            @rename($path, $path . '.1');
        }
        $fh = @fopen($path, 'ab');
        if ($fh === false) {
            return; // логирование не должно ломать обработку запроса
        }
        @chmod($path, 0640);
    }

    // Маскируем IP: хеш, а не сам адрес
    $ipHash = substr(hash('sha256', $_SERVER['REMOTE_ADDR'] ?? ''), 0, 12);

    $line = json_encode([
        'ts'     => gmdate('Y-m-d\TH:i:s\Z'),
        'level'  => $level,
        'event'  => $event,
        'ip'     => $ipHash,
        'method' => $_SERVER['REQUEST_METHOD'] ?? null,
        'uri'    => substr($_SERVER['REQUEST_URI'] ?? '', 0, 200),
        'ctx'    => $ctx,
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    if ($line !== false) {
        @fwrite($fh, $line . "\n");
        @fflush($fh);
    }
}

function fail(int $status, string $event = 'reject', array $ctx = []): never
{
    app_log('warn', $event, $ctx + ['status' => $status]);
    http_response_code($status);
    echo '{"ok":false}';
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    fail(405, 'method_not_allowed');
}

// Браузерные заявки принимаем только с основного HTTPS-сайта.
if (($_SERVER['HTTP_ORIGIN'] ?? '') !== 'https://gabulyan-tigran.ru'
    || !in_array(strtolower($_SERVER['HTTP_HOST'] ?? ''), ['gabulyan-tigran.ru', 'gabulyan-tigran.ru:443'], true)
    || (isset($_SERVER['HTTP_SEC_FETCH_SITE']) && $_SERVER['HTTP_SEC_FETCH_SITE'] !== 'same-origin')) {
    fail(403, 'origin_rejected', [
        'origin' => $_SERVER['HTTP_ORIGIN'] ?? null,
        'host'   => $_SERVER['HTTP_HOST'] ?? null,
        'sfs'    => $_SERVER['HTTP_SEC_FETCH_SITE'] ?? null,
    ]);
}

$mediaType = trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '', 2)[0]);
if (strcasecmp($mediaType, 'application/json') !== 0) {
    fail(415, 'bad_content_type', ['ctype' => $_SERVER['CONTENT_TYPE'] ?? null]);
}

if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 8192) {
    fail(413, 'payload_too_large', ['len' => (int)($_SERVER['CONTENT_LENGTH'] ?? 0)]);
}

$input = json_decode(file_get_contents('php://input'), true);

// Принимаем только формат действующей формы, включая уже открытые вкладки.
if (!is_array($input) || !is_string($input['text'] ?? null)) {
    fail(400, 'bad_shape', ['keys' => is_array($input) ? array_keys($input) : null]);
}

$captchaToken = $input['captchaToken'] ?? null;
if (!is_string($captchaToken) || trim($captchaToken) === '' || strlen($captchaToken) > 6000) {
    fail(403, 'captcha_missing');
}

$lines = explode("\n", $input['text']);
if (array_shift($lines) !== 'Новая заявка с сайта') {
    fail(400, 'bad_message', ['step' => 'header']);
}

$phoneLine = array_pop($lines);
if (!is_string($phoneLine) || !preg_match('/\AТелефон: (\+?[0-9().\h-]{10,64})\z/u', $phoneLine, $match)) {
    fail(400, 'bad_message', ['step' => 'phone_format']);
}

$digits = preg_replace('/[^0-9]/', '', $match[1]);
if (strlen($digits) < 10 || strlen($digits) > 15) {
    fail(400, 'bad_phone', ['digits' => strlen($digits)]);
}

$message = ['Новая заявка с сайта'];
$pageForLog = null;
$topicForLog = null;

if (isset($lines[0]) && str_starts_with($lines[0], 'Страница: ')) {
    $path = rtrim(substr(array_shift($lines), strlen('Страница: ')), '/') ?: '/';
    $pages = ['/', '/bankrotstvo', '/audit', '/privacy', '/cases',
        '/cases/legalizaciya-kommercheskih-obektov', '/cases/zaryadnye-stancii-dlya-elektromobiley'];
    // Не пересылаем произвольные пути или идентификаторы отчетов.
    $safePath = in_array($path, $pages, true) ? $path : 'Другая страница';
    $message[] = 'Страница: ' . $safePath;
    $pageForLog = $safePath;
}

if ($lines) {
    $topics = ['Тема: Обсудить поисковые запросы', 'Тема: Получить бесплатный разбор',
        'Тема: Получить бесплатный расчет', 'Тема: Обсудить сайт и рекламу'];
    if (count($lines) !== 1 || !in_array($lines[0], $topics, true)) {
        fail(400, 'bad_topic', ['lines' => count($lines)]);
    }
    $message[] = $lines[0];
    $topicForLog = $lines[0];
}

$message[] = 'Телефон: ' . (str_starts_with($match[1], '+') ? '+' : '') . $digits;
$text = implode("\n", $message);

$configFile = __DIR__ . '/contact-config.php';
if (!is_file($configFile)) {
    fail(503, 'config_missing');
}
$config = require $configFile;
if (!is_array($config) || empty($config['token']) || empty($config['chat_id'])) {
    fail(503, 'config_incomplete');
}
if (empty($config['captchaSecret']) || !function_exists('curl_init')) {
    fail(503, 'captcha_unavailable');
}

$check = curl_init('https://smartcaptcha.cloud.yandex.ru/validate');
curl_setopt_array($check, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 3,
    CURLOPT_TIMEOUT => 6,
    CURLOPT_POSTFIELDS => http_build_query([
        'secret' => $config['captchaSecret'],
        'token'  => $captchaToken,
        'ip'     => $_SERVER['REMOTE_ADDR'] ?? '',
    ]),
]);
$body = curl_exec($check);
$code = curl_getinfo($check, CURLINFO_HTTP_CODE);
curl_close($check);
if ($body === false || $code !== 200) {
    fail(503, 'captcha_network', ['http' => $code ?: null]);
}
$verdict = json_decode($body, true);
if (($verdict['status'] ?? '') !== 'ok' || ($verdict['host'] ?? '') !== 'gabulyan-tigran.ru') {
    fail(403, 'captcha_rejected', [
        'status' => $verdict['status'] ?? null,
        'host'   => $verdict['host'] ?? null,
    ]);
}

// Ограничиваем частоту отправки с одного IP. Данные заявки здесь не сохраняются.
$rateFile = sys_get_temp_dir() . '/site-contact-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rate = fopen($rateFile, 'c+');
if (!$rate || !flock($rate, LOCK_EX)) {
    fail(503, 'rate_storage');
}
$last = (int)stream_get_contents($rate);
if (time() - $last < 30) {
    flock($rate, LOCK_UN);
    fclose($rate);
    fail(429, 'rate_limited');
}
ftruncate($rate, 0);
rewind($rate);
fwrite($rate, (string)time());
fflush($rate);
flock($rate, LOCK_UN);
fclose($rate);

$curl = curl_init('https://api.telegram.org/bot' . $config['token'] . '/sendMessage');
curl_setopt_array($curl, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_POSTFIELDS => http_build_query([
        'chat_id' => $config['chat_id'],
        'text'    => $text,
    ]),
]);
$result = curl_exec($curl);
$status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
curl_close($curl);
$data = $result === false ? null : json_decode($result, true);
if ($status !== 200 || !is_array($data) || empty($data['ok'])) {
    fail(502, 'telegram_failed', [
        'http' => $status ?: null,
        'ok'   => is_array($data) ? ($data['ok'] ?? null) : null,
        'err'  => is_array($data) ? ($data['description'] ?? null) : 'network',
    ]);
}

app_log('info', 'sent', [
    'page'   => $pageForLog,
    'topic'  => $topicForLog,
    'digits' => strlen($digits),
]);

echo '{"ok":true}';
