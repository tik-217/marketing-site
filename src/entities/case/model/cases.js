import caseLegalBriefLight from '../../../shared/assets/images/case-legal-brief-light.avif'
import caseLegalBriefDark from '../../../shared/assets/images/case-legal-brief-dark.avif'
import caseLegalAudienceLight from '../../../shared/assets/images/case-legal-audience-light.avif'
import caseLegalAudienceDark from '../../../shared/assets/images/case-legal-audience-dark.avif'
import caseLegalCompetitorsLight from '../../../shared/assets/images/case-legal-competitors-light.avif'
import caseLegalCompetitorsDark from '../../../shared/assets/images/case-legal-competitors-dark.avif'
import caseLegalUspLight from '../../../shared/assets/images/case-legal-usp-light.avif'
import caseLegalUspDark from '../../../shared/assets/images/case-legal-usp-dark.avif'
import caseLegalDirect from '../../../shared/assets/images/case-legal-direct.avif'
import caseLegalMetrika from '../../../shared/assets/images/case-legal-metrika.avif'
import caseBankruptcyBriefLight from '../../../shared/assets/images/case-bankruptcy-brief-light.avif'
import caseBankruptcyBriefDark from '../../../shared/assets/images/case-bankruptcy-brief-dark.avif'
import caseBankruptcyAudienceLight from '../../../shared/assets/images/case-bankruptcy-audience-light.avif'
import caseBankruptcyAudienceDark from '../../../shared/assets/images/case-bankruptcy-audience-dark.avif'
import caseBankruptcyCompetitorsLight from '../../../shared/assets/images/case-bankruptcy-competitors-light.avif'
import caseBankruptcyCompetitorsDark from '../../../shared/assets/images/case-bankruptcy-competitors-dark.avif'
import caseBankruptcyUspLight from '../../../shared/assets/images/case-bankruptcy-usp-light.avif'
import caseBankruptcyUspDark from '../../../shared/assets/images/case-bankruptcy-usp-dark.avif'
import { DOC_MOBILE_CROP } from './crops'
import { documentLinks } from '@/shared/config/documentLinks'
import caseLegalBuilding from '@/shared/assets/images/case-legal-building-1.avif'
import caseEmobilLight from '@/shared/assets/images/case-legal-building-2.avif'
import caseEmobilDark from '@/shared/assets/images/case-legal-building-2.avif'

// TODO: под ссылками "Бриф", "Анализ ЦА", "Анализ конкурентов", "УТП" нужна одна находка из каждого документа.
// TODO: у второго кейса добавить цифру по обращениям после первого месяца рекламы, тогда вернуть фразу про тестовый период.
export const cases = [
  {
    id: 'legal',
    slug: 'legalizaciya-kommercheskih-obektov',
    title: 'Легализация коммерческих объектов',
    pageTitle: '3 клиента с общей выручкой более 3 млн ₽',
    keyFacts: [],
    firstLeadLine: '',
    seoDescription: 'Как маркетинг юридической услуги привел 3 клиентов с общей выручкой более 3 млн ₽',
    niche: 'Юридические услуги',
    orderedService: 'Анализ и Директ',
    eyebrow: 'Легализация коммерческих объектов',
    previewSummary: {
      result: '3 клиента с общей выручкой более 3 млн ₽',
      challenge: 'Проверить спрос на новую услугу и получить первые обращения',
      solution: 'Маркетинговый анализ, запуск рекламы и настройка аналитики',
    },
    cover: { src: caseLegalAudienceLight, srcDark: caseLegalAudienceDark, alt: 'Описание целевой аудитории', mobileCrop: DOC_MOBILE_CROP },
    gallery: [
      { light: caseLegalAudienceLight, dark: caseLegalAudienceDark, alt: 'Описание целевой аудитории', mobileCrop: DOC_MOBILE_CROP },
      { light: caseLegalCompetitorsLight, dark: caseLegalCompetitorsDark, alt: 'Анализ конкурентов', mobileCrop: DOC_MOBILE_CROP },
      { light: caseLegalUspLight, dark: caseLegalUspDark, alt: 'Уникальное торговое предложение', mobileCrop: DOC_MOBILE_CROP },
      { light: caseLegalDirect, alt: 'Кампании в кабинете Яндекс Директа' },
      { light: caseLegalMetrika, alt: 'Конверсии в Яндекс Метрике' },
    ],
    status: 'in_progress',
    period: '3 месяца',
    scope: ['Маркетинговый анализ', 'Реклама в Яндекс Директе'],
    clientStory: [
      'Фирма открыла новое направление, легализацию коммерческих объектов. Никто не знал, ищут ли такую услугу в Яндексе. Нужно было проверить спрос и получить первые обращения.',
    ],
    resultTitle: 'Результат',
    resultText: 'Привел 3 клиентов с общей выручкой более 3 млн ₽.',
    solutionSteps: [
      {
        title: 'Маркетинговый анализ',
        text: 'Собрал бриф, описал целевую аудиторию, разобрал конкурентов и сформулировал уникальное торговое предложение.',
        images: [
          { src: caseLegalBriefLight, srcDark: caseLegalBriefDark, wide: true, alt: 'Бриф перед запуском Яндекс Директа', caption: 'Бриф', docHref: documentLinks.legal.brief },
          { src: caseLegalAudienceLight, srcDark: caseLegalAudienceDark, wide: true, alt: 'Описание целевой аудитории', caption: 'Анализ аудитории', docHref: documentLinks.legal.audience },
          { src: caseLegalCompetitorsLight, srcDark: caseLegalCompetitorsDark, wide: true, alt: 'Анализ конкурентов', caption: 'Анализ конкурентов', docHref: documentLinks.legal.competitors },
          { src: caseLegalUspLight, srcDark: caseLegalUspDark, wide: true, alt: 'Уникальное торговое предложение', caption: 'Торговое предложение', docHref: documentLinks.legal.usp },
        ],
      },
      {
        title: 'Реклама в Яндекс Директе',
        text: 'Запустил кампании и настроил отслеживание конверсий в Яндекс Метрике.',
        images: [
          { src: caseLegalDirect, wide: true, alt: 'Кампании в кабинете Яндекс Директа', caption: 'Кампании в Яндекс Директе' },
          { src: caseLegalMetrika, wide: true, alt: 'Конверсии в Яндекс Метрике', caption: 'Конверсии в Яндекс Метрике' },
        ],
      },
    ],
    metrics: [],
    description: [],
      image: caseLegalBuilding,
  },
    {
        id: 'emobil',
        slug: 'zaryadnye-stancii-dlya-elektromobiley',
        title: 'Установка зарядных станций для электромобилей',
        pageTitle: 'Получили заявки на установку зарядных станций на сумму более 300 000 ₽',
        seoDescription: 'Кейс продвижения зарядных станций для электромобилей в Казани: настройка Яндекс Директа и привлечение клиентов.',
        firstLeadLine: 'Маркетинговый анализ и запуск рекламы',
        niche: 'Зарядные станции для электромобилей',
        orderedService: 'Яндекс Директ',
        eyebrow: '',
        previewSummary: {
            result: 'Получили заявки на сумму более 300 000 ₽',
            challengeLabel: 'Задача',
            challenge: 'Проверить спрос и получить заявки в Казани',
            solution: 'Настройка Яндекс Директа',
        },
        cover: {
            src: caseEmobilLight,
            srcDark: caseEmobilDark,
            alt: 'Сайт компании E-Mobil по установке зарядных станций в Казани',
        },
        gallery: [
            {
                light: caseEmobilLight,
                dark: caseEmobilDark,
                alt: 'Первый экран сайта E-Mobil',
            },
        ],
        status: 'done',
        period: '3 месяца',
        scope: [
            'Маркетинговый анализ',
            'Яндекс Директ',
        ],
        clientStory: [
            'E-Mobil — проект строительной компании ПСК "Регион Строй", которая устанавливает зарядные станции для электромобилей в подземных и наземных паркингах жилых комплексов Казани.',
            'Задача состояла в том, чтобы проверить спрос на услугу и привлечь владельцев электромобилей через интернет-рекламу.',
        ],
        resultText:
            'Получили заявки на установку зарядных станций на общую сумму более 300 000 ₽.',
        solutionSteps: [
            {
                title: 'Маркетинговый анализ',
                text: 'Изучил спрос, целевую аудиторию и конкурентов. Сформулировал предложение для владельцев электромобилей.',
                images: [],
            },
            {
                title: 'Яндекс Директ',
                text: 'Настроил рекламные кампании для привлечения владельцев электромобилей, заинтересованных в установке зарядной станции в Казани.',
                images: [],
            },
        ],
        metrics: [],
        description: [
            'Более 300 000 ₽ в потенциальной выручке по заявкам',
            'Привлечение клиентов через Яндекс Директ',
        ],
        image: caseEmobilLight,
    },
]
