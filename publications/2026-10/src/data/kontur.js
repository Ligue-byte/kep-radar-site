const konturPriceInfo = (href, text = 'Регион цены не указан.', label = 'Тарифы Контура ↗') => ({ text, source: { label, href } });
const konturUnspecifiedPriceRegion = { region: null, regionStatus: 'unspecified' };
const konturPriceListHref = 'https://ca.kontur.ru/Files/userfiles/file/instruction/kontur_price.pdf';

export const kontur = {
  brandName: 'Контур',
  eventsName: 'Контура',
  asOf: "2026-12-02",
  logo: {
    src: './src/assets/competitors/kontur.png',
    alt: 'Иконка Удостоверяющего центра Контур',
    variant: 'symbol'
  },
  hero: {
    eyebrow: 'ПРОФИЛЬ УЦ',
    summary: 'Аккредитованный УЦ экосистемы Контура, объединяющий выпуск КЭП с сервисами МЧД и корпоративным управлением электронными подписями.'
  },
  profile: [
    {
      label: 'Юридическое лицо',
      pairs: [
        { value: 'АО «ПФ „СКБ Контур“»', inn: '6663003127' },
        { value: 'ООО «Сертум-Про»', inn: '6673240328' }
      ]
    },
    { label: 'Сайт', value: 'ca.kontur.ru', href: 'https://ca.kontur.ru/' },
    { label: 'Статус', value: 'Не является доверенным лицом УЦ ФНС', status: true }
  ],
  marketComparison: {
  "period": "Январь–октябрь 2025 → Январь–октябрь 2026",
  "kpis": [
    {
      "label": "Выпущено КЭП",
      "value": "744 → 897 тыс.",
      "note": "+153 тыс. (+20,6%)"
    },
    {
      "label": "Место среди всех УЦ",
      "value": "№ 6 → № 5",
      "note": "+1 позиция"
    },
    {
      "label": "Доля среди коммерческих УЦ",
      "value": "13,1% → 14,1%",
      "note": "+1,1 п.п."
    }
  ],
  "growth": [
    {
      "id": "total",
      "label": "Весь рынок",
      "value": 18.8,
      "display": "+18,8%"
    },
    {
      "id": "commercial",
      "label": "Коммерческие УЦ",
      "value": 11.4,
      "display": "+11,4%"
    },
    {
      "id": "kontur",
      "label": "Контур",
      "value": 20.6,
      "display": "+20,6%"
    }
  ],
  "conclusion": "За январь–октябрь 2026 года Контур выпустил около 897 тыс. КЭП — на 153 тыс., или 20,6%, больше, чем за тот же период 2025 года. Он растёт быстрее коммерческого сегмента (+11,4%); доля в сегменте увеличилась с 13,1% до 14,1%. По темпу роста Контур уступает Тензору (+28,1%) и АйТи Мониторингу (+22,2%).",
  "categories": {
    "title": "КЭП по категориям",
    "tooltip": "Данные внутреннего продуктового учёта Контура, без НЭП и DSS. КЭП физлиц включают сертификаты сотрудников организаций. КЭП ФНС — сертификаты руководителей и ИП, оформленные с помощью Контура и выпускаемые УЦ ФНС. Показатели используются как внутренний продуктовый срез и могут отличаться от публичной рыночной статистики по периметру учёта.",
    "sourceNote": "Источник: внутренние продуктовые данные Контура · без НЭП и DSS.",
    "defaultYear": 2026,
    "series": [
      {
        "id": "individuals",
        "label": "КЭП физлиц"
      },
      {
        "id": "fns",
        "label": "КЭП ФНС"
      }
    ],
    "years": [
      {
        "year": 2025,
        "monthlySource": "2025 Серты ФЛ и ФНС.xlsx",
        "months": [
          {
            "month": 1,
            "individuals": 61347,
            "fns": 18594
          },
          {
            "month": 2,
            "individuals": 65189,
            "fns": 20299
          },
          {
            "month": 3,
            "individuals": 72131,
            "fns": 22144
          },
          {
            "month": 4,
            "individuals": 70276,
            "fns": 27243
          },
          {
            "month": 5,
            "individuals": 63033,
            "fns": 21501
          },
          {
            "month": 6,
            "individuals": 66280,
            "fns": 22966
          },
          {
            "month": 7,
            "individuals": 77217,
            "fns": 20760
          },
          {
            "month": 8,
            "individuals": 80002,
            "fns": 18617
          },
          {
            "month": 9,
            "individuals": 72821,
            "fns": 20652
          },
          {
            "month": 10,
            "individuals": 75311,
            "fns": 17966
          },
          {
            "month": 11,
            "individuals": 67983,
            "fns": 14419
          },
          {
            "month": 12,
            "individuals": 76376,
            "fns": 19277
          }
        ],
        "quarters": [
          {
            "quarter": 1,
            "individuals": 198667,
            "fns": 61037
          },
          {
            "quarter": 2,
            "individuals": 199589,
            "fns": 71710
          },
          {
            "quarter": 3,
            "individuals": 230040,
            "fns": 60029
          },
          {
            "quarter": 4,
            "individuals": 219670,
            "fns": 51662
          }
        ]
      },
      {
        "year": 2026,
        "monthlySource": "Копия 2026 Серты ФЛ и ФНС.xlsx",
        "months": [
  {
    "month": 1,
    "individuals": 56796,
    "fns": 15023
  },
  {
    "month": 2,
    "individuals": 70254,
    "fns": 17840
  },
  {
    "month": 3,
    "individuals": 89706,
    "fns": 19309
  },
  {
    "month": 4,
    "individuals": 77408,
    "fns": 23110
  },
  {
    "month": 5,
    "individuals": 69076,
    "fns": 17639
  },
  {
    "month": 6,
    "individuals": 79875,
    "fns": 20741
  },
  {
    "month": 7,
    "individuals": 89897,
    "fns": 21828
  },
  {
    "month": 8,
    "individuals": 130336,
    "fns": 26210
  },
  {
    "month": 9,
    "individuals": 118895,
    "fns": 21152
  },
  {
    "month": 10,
    "individuals": 90300,
    "fns": 15900
  }
],
        "quarters": [
          {
            "quarter": 1,
            "individuals": 216756,
            "fns": 52172
          },
          {
            "quarter": 2,
            "individuals": 226359,
            "fns": 61490
          },
          {
            "quarter": 3,
            "individuals": 339128,
            "fns": 69190
          }
        ]
      }
    ]
  },
  "scale": [
    {
      "label": "Клиентская база",
      "value": "3,1 млн+",
      "note": "2026 · все клиенты экосистемы",
      "infoEmbedded": {
        "before": "Клиенты всей экосистемы Контура, использующие различные продукты компании. Это не количество клиентов УЦ. Методика подсчёта не раскрыта. ",
        "source": {
          "href": "https://kontur.ru/about"
        },
        "linkText": "Данные с сайта Контура"
      },
      "sources": [
        {
          "label": "Сайт Контура ↗",
          "href": "https://kontur.ru/about"
        }
      ]
    },
    {
      "label": "Выручка компании",
      "value": "44,2 млрд ₽",
      "rawValue": 44.187,
      "note": "2025",
      "info": "Сумма выручки двух компаний: АО «ПФ „СКБ Контур“» — около 40,3 млрд ₽; ООО «Сертум-Про» — около 3,9 млрд ₽. Общая выручка по всем продуктам и услугам, не только КЭП. Внутригрупповые расчёты не исключены.",
      "source": {
        "label": "ГИР БО ФНС России ↗",
        "href": "https://bo.nalog.gov.ru/"
      }
    },
    {
      "label": "Сеть выдачи",
      "value": "6 000+",
      "note": "центров обслуживания",
      "infoEmbedded": {
        "before": "На сайте УЦ Контура заявлено более 6 000 центров обслуживания. В публикации компании за январь 2025 года аналогичный масштаб указан для офисов выдачи сертификатов ЭП. Точная актуальная структура сети не раскрыта. ",
        "source": {
          "href": "https://ca.kontur.ru/systems/obmosreg"
        },
        "linkText": "Сайт УЦ Контура",
        "after": "; ",
        "extraSources": [
          {
            "href": "https://kontur.ru/press/news/54820-uc_kontura_vypustil_18_mln_sertifikatov",
            "text": "официальная публикация Контура",
            "after": "."
          }
        ]
      },
      "sources": [
        {
          "label": "Сайт УЦ Контура ↗",
          "href": "https://ca.kontur.ru/systems/obmosreg"
        },
        {
          "label": "Официальная публикация Контура ↗",
          "href": "https://kontur.ru/press/news/54820-uc_kontura_vypustil_18_mln_sertifikatov"
        }
      ]
    }
  ]
},
  positioningV2: {
    positioning: {
      text: 'Коммерческий УЦ для частных лиц и организаций, сочетающий выпуск электронной подписи с сопровождением её использования и корпоративными решениями для работы с КЭП и МЧД.',
      source: { href: 'https://ca.kontur.ru/' }
    },
    value: {
      text: 'Помощь с получением и настройкой КЭП, чтобы быстрее начать работать с отчётностью, торгами и ЭДО. Для организаций — сокращение ручной работы при выпуске подписей сотрудников и контроле их полномочий.',
      source: { href: 'https://ca.kontur.ru/' },
      differentiation: 'Для руководителей и ИП КЭП бесплатно выпускает УЦ ФНС, поэтому коммерческое предложение строится на сопровождении и удобстве работы с подписью. В корпоративном сегменте дополнительные возможности монетизации создают КЭП сотрудников, МЧД и сервисы управления.'
    },
    segments: [
      {
        title: 'Физлица и самозанятые',
        text: 'КЭП для госуслуг, личных документов и сделок с недвижимостью. Самозанятые выделены как аудитория, но без отдельного тарифа.',
        source: { href: 'https://ca.kontur.ru/certificate/51' }
      },
      {
        title: 'Руководители организаций и ИП',
        text: 'Помощь с КЭП УЦ ФНС для отчётности и торгов. Получение — в ФНС или через доверенное лицо «Аналитический центр».',
        sources: [
          { href: 'https://ca.kontur.ru/certificate/fns' },
          { href: 'https://ca.kontur.ru/sc-certificates-fns' }
        ]
      },
      {
        title: 'Сотрудники организаций',
        text: 'КЭП физлица для подписания от имени компании с МЧД. Тарифы для ЭДО, отчётности, торгов и мобильной подписи.',
        sources: [
          { href: 'https://ca.kontur.ru/' },
          { href: 'https://ca.kontur.ru/podpis-dlya-glavbuha' }
        ]
      },
      {
        title: 'Организации с массовым выпуском',
        text: 'КЦР для централизованного выпуска, продления и отзыва КЭП сотрудников силами организации.',
        sources: [
          { href: 'https://ca.kontur.ru/korporativnim-klientam' },
          { href: 'https://ca.kontur.ru/korporativnim-klientam/vipusk' }
        ]
      }
    ],
    scenarios: [
      {
        title: 'КЭП для логистики',
        text: 'Электронная подпись и МЧД для подписания электронных перевозочных документов.',
        sources: [
          { href: 'https://ca.kontur.ru/articles/83753-elektronnaya_podpis_i_mchd_dlya_podpisaniya_etrn' },
          { href: 'https://ca.kontur.ru/articles/84894-elektronnaya_podpis_i_mchd_dlya_gruzoperevozchika' }
        ]
      },
      {
        title: 'ЭП для торгов',
        text: 'Специализированные тарифы для электронных закупок и торгов с экспертным сопровождением.',
        sources: [
          { href: 'https://ca.kontur.ru/articles/elektronnaya-podpis-dlya-torgov' },
          { href: 'https://ca.kontur.ru/systems/onlinecontract' }
        ]
      },
      { title: 'ЭП для АлкоЕГАИС', text: 'Специализированные тарифы для работы в системе учёта оборота алкогольной продукции.', source: { href: 'https://ca.kontur.ru/systems/egais' } },
      { title: 'КЭП для кадастровых инженеров', text: 'Сертификат с отметкой о профессии для подписания межевых и технических планов и работы с Росреестром.', source: { href: 'https://ca.kontur.ru/ep-kadastrovyi-injener' } },
      { title: 'ЭП для адвокатов', text: 'КЭП для подачи судебных документов через «Мой арбитр», ГАС «Правосудие» и другие судебные системы.', source: { href: 'https://ca.kontur.ru/podpis-dlya-advokata' } },
      { title: 'КЭП для главных бухгалтеров', text: 'Предложение КЭП физлица и МЧД для сдачи отчётности и подписания документов компании.', source: { href: 'https://ca.kontur.ru/podpis-dlya-glavbuha' } }
    ],
    advantages: [
      { title: 'Продуманные сервисы', text: 'Управление сертификатами и МЧД в браузере или через API.', source: { href: 'https://ca.kontur.ru/' } },
      { title: 'Работаем быстро', text: 'Использование подписи сразу после выпуска и онлайн-перевыпуск при наличии действующего сертификата.', source: { href: 'https://ca.kontur.ru/' } },
      { title: 'Помогаем в торгах и отчётности', text: 'Экспертная поддержка при работе на электронных площадках, порталах отчётности и с МЧД.', source: { href: 'https://ca.kontur.ru/podpis-dlya-glavbuha' } },
      { title: 'Заботимся 24/7', text: 'Круглосуточная помощь в чате и по телефону, автонастройка компьютера.', source: { href: 'https://ca.kontur.ru/' } }
    ],
    trust: [
      {
        value: '20 млн',
        label: 'выданных электронных подписей',
        infoEmbedded: {
          before: 'Накопительный выпуск сертификатов ЭП. Разбивка по видам сертификатов не раскрыта. Источник: ',
          linkText: 'сайт УЦ',
          after: '.',
          source: { href: 'https://ca.kontur.ru/' }
        }
      },
      {
        value: '23 года',
        label: 'работы на рынке'
      },
      {
        value: '597',
        label: 'госпорталов, информационных систем и ЭТП',
        infoEmbedded: {
          before: 'Госпорталы, государственные информационные системы и торговые площадки, принимающие ЭП. Методика подсчёта не раскрыта. Источник: ',
          linkText: 'сайт УЦ',
          after: '.',
          source: { href: 'https://ca.kontur.ru/about' }
        }
      }
    ],
    clients: {
      label: 'НАМ ДОВЕРЯЮТ',
      items: [
        { name: 'Группа Б1', product: 'Корпоративный центр регистрации', confirmation: 'Выпуск сертификатов КЭП и централизованный контроль сроков их действия.', case: 'Сократили выпуск сертификатов до двух часов с КЦР.', period: 'не указан в источнике', source: { href: 'https://ca.kontur.ru/responses' } },
        { name: 'Hilti Russia', product: 'Корпоративный центр регистрации и API КЦР', confirmation: 'Корпоративный выпуск сертификатов и интеграция процессов с внутренними системами компании.', period: 'не указан в источнике', source: { href: 'https://ca.kontur.ru/articles/84710-sokratili_oformlenie_i_poluchenie_sertifikatov' } },
        { name: 'РЖД Бизнес Актив', product: 'Корпоративный центр регистрации', confirmation: 'Выпуск сертификатов для региональных сотрудников без посещения офиса УЦ.', period: 'не указан в источнике', source: { href: 'https://ca.kontur.ru/articles/84660-dostupen_vypusk_sertifikatov_elektronnyh_podpisey' } },
        { name: 'Солар Секьюрити', legalName: 'ООО «СОЛАР СЕКЬЮРИТИ»', product: 'Корпоративный центр регистрации', confirmation: 'Выпуск сертификатов сотрудников на рабочих местах и централизованный контроль их жизненного цикла.', period: 'не указан в источнике', source: { href: 'https://ca.kontur.ru/articles/84717-vydavali_kep_na_rabochih_mestah_za_15_minut' } },
        { name: 'Стройтранснефтегаз', product: 'Корпоративный центр регистрации', confirmation: 'Централизованный выпуск сертификатов.', case: 'В историческом кейсе описано увеличение числа сертификатов в три раза за первый год использования КЦР.', period: 'исторический кейс; календарный период не указан', source: { href: 'https://ca.kontur.ru/articles/84723-uvelichili_kolichestvo_sertifikatov_ep' } }
      ]
    }
  },
  productsV2: {
    "baseNoteEmbedded": {
      "before": "Публичные цены проверены 22.10.2026. Источники: ",
      "linkText": "руководители и ИП",
      "source": {
        "href": "https://ca.kontur.ru/certificate/fns"
      },
      "after": " ·",
      "extraSources": [
        {
          "text": "сотрудники",
          "href": "https://ca.kontur.ru/certificate/employees",
          "after": " ·"
        },
        {
          "text": "физлиц",
          "href": "https://ca.kontur.ru/certificate/private",
          "after": "."
        }
      ]
    },
    "baseOffers": [
      {
        "role": "Руководитель / ИП",
        "comparisonId": "kep-leader",
        "region": null,
        "regionStatus": "unspecified",
        "priceInfo": {
          "text": "Регион цены не указан.",
          "source": {
            "label": "Тарифы Контура ↗",
            "href": "https://ca.kontur.ru/certificate/fns"
          }
        },
        "baseTariffId": "initial",
        "comparisonTerm": "15 месяцев",
        "priceSource": {
          "label": "КЭП для руководителей и ИП ↗",
          "href": "https://ca.kontur.ru/certificate/fns"
        },
        "priceCheckedAt": "22.10.2026",
        "price": "4 000 ₽",
        "meta": "15 месяцев · 4 варианта",
        "detailLabel": "Вариант",
        "tariffs": [
          {
            "name": "Для базовых задач",
            "tariffId": "initial",
            "price": "4 000 ₽ / 15 мес.",
            "includes": [
              "Сопровождение получения бесплатной КЭП УЦ ФНС",
              "управление сертификатами",
              "автонастройка и поддержка"
            ]
          },
          {
            "name": "Для торгов",
            "price": "5 900 ₽ / 15 мес.",
            "includes": [
              "Базовые возможности",
              "консультации по участию в торгах"
            ]
          },
          {
            "name": "Универсальная",
            "price": "7 900 ₽ / 15 мес.",
            "includes": [
              "Расширенное сопровождение",
              "торги",
              "отчётность",
              "возможность приобретения доступов к ЭТП"
            ]
          },
          {
            "name": "Универсальная 2.0",
            "price": "15 500 ₽ / 30 мес.",
            "includes": [
              "Два сертификата КЭП УЦ ФНС по 15 месяцев. Второй можно оформить онлайн, если первый заканчивается или требуется его замена. Повторная оплата пакета не нужна."
            ]
          }
        ]
      },
      {
        "role": "Сотрудник",
        "comparisonId": "kep-employee",
        "region": null,
        "regionStatus": "unspecified",
        "priceInfo": {
          "text": "Регион цены не указан.",
          "source": {
            "label": "Тарифы Контура ↗",
            "href": "https://ca.kontur.ru/certificate/employees"
          }
        },
        "baseTariffId": "initial",
        "comparisonTerm": "12 месяцев",
        "priceSource": {
          "label": "КЭП для сотрудников ↗",
          "href": "https://ca.kontur.ru/certificate/employees"
        },
        "priceCheckedAt": "22.10.2026",
        "price": "4 000 ₽",
        "meta": "12 месяцев · 4 варианта",
        "detailLabel": "Вариант",
        "tariffs": [
          {
            "name": "Для базовых задач",
            "tariffId": "initial",
            "price": "4 000 ₽ / 12 мес.",
            "includes": [
              "КЭП физлица",
              "управление сертификатами организации",
              "настройка и поддержка"
            ]
          },
          {
            "name": "Для торгов",
            "price": "6 900 ₽ / 12 мес.",
            "includes": [
              "КЭП сотрудника",
              "экспертное сопровождение участия в торгах"
            ]
          },
          {
            "name": "Универсальная",
            "price": "7 900 ₽ / 12 мес.",
            "includes": [
              "Расширенный набор сценариев",
              "консультации по торгам",
              "три перевыпуска по условиям тарифа"
            ]
          },
          {
            "name": "Мобильная подпись",
            "price": "4 000 ₽ / 12 мес.",
            "includes": [
              "Подписание со смартфона",
              "поддерживаемые мобильные сервисы Контура"
            ]
          }
        ]
      },
      {
        "role": "Физлицо",
        "comparisonId": "kep-person",
        "region": null,
        "regionStatus": "unspecified",
        "priceInfo": {
          "text": "Регион цены не указан.",
          "source": {
            "label": "Тарифы Контура ↗",
            "href": "https://ca.kontur.ru/certificate/private"
          }
        },
        "baseTariffId": "initial",
        "comparisonTerm": "12 месяцев",
        "priceSource": {
          "label": "КЭП для физлиц ↗",
          "href": "https://ca.kontur.ru/certificate/private"
        },
        "priceCheckedAt": "22.10.2026",
        "price": "2 400 ₽",
        "meta": "12 месяцев · 2 варианта",
        "detailLabel": "Вариант",
        "tariffs": [
          {
            "name": "Для личных целей",
            "tariffId": "initial",
            "price": "2 400 ₽ / 12 мес.",
            "includes": [
              "КЭП для личных документов",
              "Росреестра и других личных задач",
              "настройка и поддержка"
            ]
          },
          {
            "name": "Подписка на 24 месяца",
            "price": "4 400 ₽ / 24 мес.",
            "includes": [
              "КЭП для личных задач",
              "неограниченный перевыпуск в течение двух лет по условиям тарифа"
            ]
          }
        ]
      }
    ],
    "otherOffers": [
      {
        "title": "Контур.Доверенность",
        "comparisonId": "mchd",
        "region": null,
        "regionStatus": "unspecified",
        "priceInfo": {
          "text": "Цена онлайн-тарифа. Регион не указан.",
          "source": {
            "label": "Тарифы сервиса ↗",
            "href": "https://kontur.ru/mchd/price"
          }
        },
        "priceSource": {
          "label": "Тарифы Контур.Доверенности ↗",
          "href": "https://kontur.ru/mchd/price"
        },
        "priceCheckedAt": "22.10.2026",
        "price": "Стоимость: от 1 566 ₽",
        "description": "Создание и управление МЧД с пакетной оплатой по количеству доверенностей. Для интеграции предусмотрены отдельные API-лицензии.",
        "meta": "6 пакетов + API",
        "detailLabel": "Пакет / тариф",
        "tariffs": [
          {
            "name": "1 МЧД",
            "comparisonId": "mchd-1",
            "priceInfo": {
              "text": "Цена онлайн-тарифа. Регион не указан. Доступна только онлайн-оплата.",
              "source": {
                "label": "Тарифы сервиса ↗",
                "href": "https://kontur.ru/mchd/price"
              }
            },
            "price": "1 566 ₽",
            "includes": [
              "Одна доверенность"
            ]
          },
          {
            "name": "2 МЧД",
            "price": "2 610 ₽",
            "includes": [
              "Две доверенности в пакете"
            ]
          },
          {
            "name": "3 МЧД",
            "price": "3 298 ₽",
            "includes": [
              "Пакет из трёх МЧД"
            ]
          },
          {
            "name": "5 МЧД",
            "comparisonId": "mchd-5",
            "price": "4 698 ₽",
            "includes": [
              "Пакет из пяти МЧД"
            ]
          },
          {
            "name": "10 МЧД",
            "price": "7 925 ₽",
            "includes": [
              "Пакет из десяти МЧД"
            ]
          },
          {
            "name": "Безлимит",
            "comparisonId": "mchd-unlimited",
            "price": "49 851 ₽",
            "includes": [
              "Выпуск МЧД без ограничения количества по условиям тарифа"
            ]
          },
          {
            "name": "API — Основной",
            "price": "155 000 ₽ / год",
            "includes": [
              "Интеграция операций с МЧД в информационную систему"
            ]
          },
          {
            "name": "API + SDK — Расширенный",
            "price": "191 000 ₽ / год",
            "includes": [
              "API и инструменты интеграции, включая SDK"
            ]
          }
        ]
      },
      {
        "title": "Корпоративный центр регистрации",
        "price": "Стоимость: от 20 000 ₽/год",
        "description": "Корпоративный выпуск и централизованное управление сертификатами сотрудников. Возможности зависят от выбранного тарифа.",
        "meta": "4 тарифа + модификатор МЧД",
        "detailLabel": "Тариф",
        "tariffs": [
          {
            "name": "Стартовый",
            "price": "20 000 ₽ / год",
            "includes": [
              "1 приглашённый пользователь для работы с сертификатами; доступ администратора"
            ]
          },
          {
            "name": "Стандартный",
            "price": "34 000 ₽ / год",
            "includes": [
              "2 приглашённых пользователя; доступ администратора"
            ]
          },
          {
            "name": "Корпоративный",
            "price": "54 000 ₽ / год",
            "includes": [
              "Без ограничений по числу приглашённых пользователей; настройка прав и доступа к организациям"
            ]
          },
          {
            "name": "Корпоративный +",
            "price": "80 000 ₽ / год",
            "includes": [
              "Возможности Корпоративного тарифа и управление МЧД: проверка полномочий и контроль сроков доверенностей"
            ]
          },
          {
            "name": "Модификатор «Управление МЧД»",
            "price": "+16 000 ₽",
            "includes": [
              "Добавляет работу с МЧД к Стартовому, Стандартному и Корпоративному тарифам"
            ]
          }
        ]
      },
      {
        "title": "Контур.Крипто",
        "price": "Стоимость: платные тарифы от 2 499 ₽/год",
        "description": "Подписание и проверка документов с ЭП в браузере. Предусмотрены бесплатный тариф, индивидуальная подписка и командная работа.",
        "meta": "3 тарифа",
        "detailLabel": "Тариф",
        "tariffs": [
          {
            "name": "Бесплатный",
            "price": "Бесплатно",
            "includes": [
              "29 операций за 90 дней",
              "базовое подписание и проверка"
            ]
          },
          {
            "name": "Премиум",
            "price": "2 499 ₽ / год",
            "includes": [
              "Безлимит операций для одного пользователя"
            ]
          },
          {
            "name": "Командный",
            "price": "от 7 999 ₽ / год",
            "includes": [
              "Возможности Премиума для команды",
              "централизованное управление пользователями"
            ]
          }
        ]
      },
      {
        "title": "КЭП с носителем ESMART",
        "titleInfo": {
          "text": "Защищённый USB-носитель для хранения ключей электронной подписи. Используется с компьютером или совместимым мобильным устройством с USB-разъёмом",
          "ariaLabel": "Что такое ESMART"
        },
        "price": "Стоимость: от 4 000 ₽ / 12 мес.",
        "description": "Сертификат КЭП, носитель ESMART, встроенная лицензия КриптоПро CSP, кабинет для КЭП и МЧД, поддержка и автонастройка. Первое получение — в офисе; продление действующего сертификата — онлайн.",
        "meta": "12 месяцев · 3 варианта",
        "detailLabel": "Комплект",
        "region": null,
        "regionStatus": "unspecified",
        "priceInfo": {
          "text": "Сотруднику — 6 800 ₽; для личных целей — 5 200 ₽; медработнику — 4 000 ₽. Срок каждого комплекта — 12 месяцев. Регион цены не указан.",
          "source": {
            "label": "Комплекты ESMART ↗",
            "href": "https://ca.kontur.ru/certificate/esmart"
          }
        },
        "priceSource": {
          "label": "Комплекты ESMART ↗",
          "href": "https://ca.kontur.ru/certificate/esmart"
        },
        "priceCheckedAt": "01.12.2026",
        "tariffs": [
          {
            "name": "Сотруднику",
            "price": "6 800 ₽ / 12 мес.",
            "includes": [
              "Сертификат КЭП",
              "ESMART",
              "Встроенная лицензия КриптоПро CSP",
              "Кабинет для КЭП и МЧД",
              "Поддержка и автонастройка"
            ]
          },
          {
            "name": "Для личных целей",
            "price": "5 200 ₽ / 12 мес.",
            "includes": [
              "Сертификат КЭП",
              "ESMART",
              "Встроенная лицензия КриптоПро CSP",
              "Кабинет для КЭП и МЧД",
              "Поддержка и автонастройка"
            ]
          },
          {
            "name": "Медработнику",
            "price": "4 000 ₽ / 12 мес.",
            "includes": [
              "Сертификат КЭП",
              "ESMART",
              "Встроенная лицензия КриптоПро CSP",
              "Кабинет для КЭП и МЧД",
              "Поддержка и автонастройка"
            ]
          }
        ]
      }
    ],
    "addonsTitle": "СКЗИ и носители",
    "addonsPriceInfo": {
      "text": "Для отдельных лицензий CSP, Рутокен ЭЦП 3.0 и NFC отдельная цена Москвы и МО в прайсе не выделена. Наличие и возможность покупки уточняются в сервисном центре.",
      "source": {
        "label": "Прайс УЦ ↗",
        "href": "https://ca.kontur.ru/Files/userfiles/file/instruction/kontur_price.pdf"
      }
    },
    "addons": [
      {
        "title": "КриптоПро CSP",
        "comparisonId": "csp-certificate",
        "priceInfo": {
          "text": "Регион проверки цены не зафиксирован.",
          "source": {
            "label": "Внутренняя проверка онлайн-заказа 26.10.2026",
            "internal": true
          }
        },
        "region": null,
        "regionStatus": "unspecified",
        "price": "1 800 ₽",
        "condition": "Опция к тарифу «КЭП для личных целей ФЛ»; лицензия встроена в сертификат.",
        "priceDate": "26.10.2026",
        "priceSource": {
          "label": "Внутренняя проверка онлайн-заказа КЭП физлица, 26.10.2026",
          "internal": true
        }
      },
      {
        "title": "КриптоПро CSP 5.0",
        "comparisonId": "csp-annual",
        "region": null,
        "regionStatus": "unspecified",
        "price": "1 850 ₽",
        "condition": "Отдельная лицензия на 1 рабочее место, 1 год.",
        "priceDate": "25.09.2026",
        "priceCheckedAt": "11.11.2026",
        "priceSource": {
          "label": "Прайс-лист АО «ПФ „СКБ Контур“», действует с 25.09.2026",
          "href": "https://ca.kontur.ru/Files/userfiles/file/instruction/kontur_price.pdf"
        }
      },
      {
        "title": "КриптоПро CSP 5.0",
        "comparisonId": "csp-perpetual",
        "region": null,
        "regionStatus": "unspecified",
        "price": "3 700 ₽",
        "condition": "Отдельная лицензия на 1 рабочее место, бессрочно.",
        "priceDate": "25.09.2026",
        "priceCheckedAt": "11.11.2026",
        "priceSource": {
          "label": "Прайс-лист АО «ПФ „СКБ Контур“», действует с 25.09.2026",
          "href": "https://ca.kontur.ru/Files/userfiles/file/instruction/kontur_price.pdf"
        }
      },
      {
        "title": "Рутокен Lite",
        "comparisonId": "rutoken-lite",
        "region": null,
        "regionStatus": "unspecified",
        "price": "2 400 ₽",
        "priceInfo": {
          "text": "Базовая цена с НДС по прайсу, действующему с 25.09.2026. Регион цены не указан.",
          "source": {
            "label": "Прайс УЦ ↗",
            "href": "https://ca.kontur.ru/Files/userfiles/file/instruction/kontur_price.pdf"
          }
        },
        "condition": "Защищённый USB-носитель; для подписания нужно программное СКЗИ.",
        "priceDate": "25.09.2026",
        "priceCheckedAt": "11.11.2026",
        "priceSource": {
          "label": "Прайс-лист АО «ПФ „СКБ Контур“», действует с 25.09.2026",
          "href": "https://ca.kontur.ru/Files/userfiles/file/instruction/kontur_price.pdf"
        }
      },
      {
        "title": "Рутокен ЭЦП 3.0",
        "comparisonId": "rutoken-ecp3",
        "region": null,
        "regionStatus": "unspecified",
        "price": "2 950 ₽",
        "condition": "Криптотокен со встроенным СКЗИ.",
        "priceDate": "25.09.2026",
        "priceCheckedAt": "11.11.2026",
        "priceSource": {
          "label": "Прайс-лист АО «ПФ „СКБ Контур“», действует с 25.09.2026",
          "href": "https://ca.kontur.ru/Files/userfiles/file/instruction/kontur_price.pdf"
        }
      },
      {
        "title": "Рутокен ЭЦП 3.0 NFC",
        "comparisonId": "rutoken-ecp3-nfc",
        "region": null,
        "regionStatus": "unspecified",
        "price": "3 900 ₽",
        "condition": "Мобильное подписание через NFC в совместимых приложениях.",
        "priceDate": "25.09.2026",
        "priceCheckedAt": "11.11.2026",
        "priceSource": {
          "label": "Прайс-лист АО «ПФ „СКБ Контур“», действует с 25.09.2026",
          "href": "https://ca.kontur.ru/Files/userfiles/file/instruction/kontur_price.pdf"
        }
      }
    ],
    "promotions": [
      {
        "label": "СПЕЦПРЕДЛОЖЕНИЕ",
        "title": "Универсальная КЭП + сервисы Контура в подарок",
        "value": "7 900 ₽",
        "description": "Для ИП и ООО младше года: сопровождение получения КЭП ФНС и 3 месяца доступа к сервисам Контура в подарок. Срок окончания предложения не указан."
      },
      {
        "label": "СПЕЦПРЕДЛОЖЕНИЕ",
        "title": "КЭП + МЧД",
        "value": "от 4 624 ₽",
        "valueInfo": {
          "before": "Обнаружены расхождения цен на «КЭП + МЧД»: ",
          "linkText": "для главбухов",
          "source": {
            "href": "https://ca.kontur.ru/podpis-dlya-glavbuha"
          },
          "after": " — от 4 624 ₽,",
          "extraSources": [
            {
              "text": "для сотрудников",
              "href": "https://ca.kontur.ru/certificate/employees",
              "after": " — 7 900 ₽, а при переходе по"
            },
            {
              "text": "Подробнее",
              "href": "https://kontur-ep.ru/kep-mchd",
              "after": " — от 5 566 ₽. Причины различий в ценах и комплектациях не поясняются.",
              "observedAt": "2026-10-22",
              "observation": "Цена обнаружена при переходе пользователя 22.10.2026; временный hashtoken из пользовательской ссылки не используется."
            }
          ]
        },
        "description": "Базовый комплект на 12 месяцев: КЭП сотрудника и МЧД для подписания документов от имени организации."
      }
    ],
    "analysis": "Несколько уровней монетизации — сопровождение КЭП, расширенные тарифы, пакеты МЧД и корпоративные лицензии — создают возможности для дополнительных продаж. Широкая линейка охватывает задачи от разового подписания до массового выпуска, но пересечения тарифов и опций могут усложнять выбор и оценку итоговой стоимости."
  },
  salesV2: {
    purchaseModel: [
      {
        label: 'Первичный выпуск',
        value: 'Гибридный',
        note: 'Клиент самостоятельно оформляет заказ онлайн или через менеджера. КЭП физлица можно выпустить без посещения офиса, если заявление подписано подходящей действующей КЭП и данные успешно прошли проверку в госсистемах. В остальных случаях может потребоваться очная идентификация.'
      },
      {
        label: 'Продление',
        value: 'Онлайн',
        note: 'КЭП физлица можно продлить в личном кабинете при наличии действующего сертификата и неизменности персональных данных. Руководители и ИП могут дистанционно перевыпустить КЭП ФНС при выполнении требований ФНС. Для сотрудников предусмотрена заявка на продление.'
      },
      {
        label: 'Оплата',
        value: 'Онлайн · по счёту',
        note: 'После самостоятельного оформления заказа доступны оплата картой, через СБП, интернет-банк или по выставленному счёту. Участие менеджера для выставления счёта не требуется.'
      }
    ],
    channels: [
      'Прямые продажи',
      'Самостоятельная онлайн-покупка',
      'Партнёрский канал',
      'Реферальное привлечение'
    ],
    partnerModel: {
      label: 'Партнерская модель',
      value: 'Официальные представители · реферальная программа',
      note: 'Официальные представители привлекают клиентов и продают продукты Контура; сервисные центры участвуют в выдаче КЭП. Реферальные партнёры привлекают новых клиентов по ссылке или через счёт в партнёрском кабинете. Вознаграждение за КЭП — 10% от суммы без НДС.'
    },
    analysis: 'Контур снижает зависимость продажи КЭП от менеджера и очного обслуживания: заказ оформляется онлайн, а для части клиентов доступен выпуск без посещения офиса. Партнёрская и реферальная модели расширяют дистрибуцию за пределы собственных каналов продаж.'
  },
  journeyV2: {
    researchContext: {
      contextLabel: 'Консультация и контрольная покупка не проводились',
      status: 'Контрольная покупка не проводилась',
      statusLabel: 'Путь не проверен',
      statusTone: 'unverified',
      source: 'Внутренняя проверка онлайн-заказа КЭП физлица, 26.10.2026'
    },
    journeyStages: []
  },
  functionalityV2: {
    "user": {
      "personalAccount": {
        "status": "available",
        "description": "Заполнение и отслеживание заявок, просмотр действующих и архивных сертификатов и сроков их действия, запуск перевыпуска.",
        "sources": [
          {
            "href": "https://support.kontur.ru/ca/38743-vypusk_novogo_sertifikata_kep",
            "label": "Личный кабинет и получение КЭП ↗"
          },
          {
            "href": "https://support.kontur.ru/ca/38744-obnovlenie_sertifikata_kep",
            "label": "Обновление сертификата ↗"
          }
        ],
        "comparisonNote": "Заявки, статусы, сертификаты и заявки на обновление.",
        "scope": "standard-client-without-corporate-solution"
      },
      "remoteScenarios": {
        "status": "conditional",
        "description": "КЭП физлица можно выпустить и обновить без визита при электронном подписании заявления и запроса действующей КЭП либо Госключом и успешной проверке данных. Для имеющегося сертификата должны совпадать ФИО, СНИЛС и ИНН с заявкой.",
        "sources": [
          {
            "href": "https://support.kontur.ru/ca/38743-vypusk_novogo_sertifikata_kep",
            "label": "Официальная документация ↗"
          },
          {
            "href": "https://support.kontur.ru/ca/38744-obnovlenie_sertifikata_kep",
            "label": "Официальная документация ↗"
          }
        ],
        "comparisonNote": "Физлица: действующая КЭП либо Госключ, электронное подписание и проверка данных.",
        "checkedAt": "2026-11-02"
      },
      "mobileSignature": {
        "status": "conditional",
        "solutionName": "Контур.Подпись",
        "description": "Без токена — КЭП в Контур.Подписи для Диадока, регистрации бизнеса Контур.Банка и «Электронной сделки». Через Рутокен ЭЦП 3.0 NFC — подписание в Диадоке и Логистике; ключ остаётся на токене.",
        "sources": [
          {
            "href": "https://ca.kontur.ru/ep-na-mobilnom-telefone",
            "label": "Официальная документация ↗"
          }
        ],
        "comparisonNote": "Без токена — КЭП в Контур.Подписи для Диадока, регистрации бизнеса Контур.Банка и «Электронной сделки». Через Рутокен ЭЦП 3.0 NFC — подписание в Диадоке и Логистике; ключ остаётся на токене.",
        "checkedAt": "2026-11-02"
      },
      "mobileWithoutToken": {
        "description": "Ключ на смартфоне; Диадок, регистрация бизнеса Контур.Банка и «Электронная сделка».",
        "comparisonNote": "Ключ на смартфоне; Диадок, регистрация бизнеса Контур.Банка и «Электронная сделка».",
        "checkedAt": "2026-11-02",
        "sources": [
          {
            "href": "https://ca.kontur.ru/ep-na-mobilnom-telefone",
            "label": "Официальная документация ↗"
          }
        ],
        "status": "conditional",
        "solutionName": "Контур.Подпись"
      },
      "nfc": {
        "description": "Подписание в Диадоке и Логистике; ключ на токене. Нужен смартфон с NFC.",
        "comparisonNote": "Подписание в Диадоке и Логистике; ключ на токене. Нужен смартфон с NFC.",
        "checkedAt": "2026-11-02",
        "sources": [
          {
            "href": "https://ca.kontur.ru/ep-na-mobilnom-telefone",
            "label": "Официальная документация ↗"
          }
        ],
        "status": "conditional",
        "solutionName": "Контур.Подпись + Рутокен ЭЦП 3.0 NFC"
      },
      "remoteIssuance": {
        "status": "conditional",
        "description": "При действующей КЭП либо КЭП Госключа; заявление и запрос подписываются электронно, данные проходят проверку.",
        "comparisonNote": "При действующей КЭП либо КЭП Госключа; заявление и запрос подписываются электронно, данные проходят проверку.",
        "sources": [
          {
            "href": "https://support.kontur.ru/ca/38743-vypusk_novogo_sertifikata_kep",
            "label": "Получение КЭП ↗"
          }
        ],
        "checkedAt": "2026-11-02"
      },
      "remoteRenewal": {
        "status": "conditional",
        "description": "В личном кабинете с действующей КЭП либо Госключом и успешной проверкой данных.",
        "comparisonNote": "В личном кабинете с действующей КЭП либо Госключом и успешной проверкой данных.",
        "sources": [
          {
            "href": "https://support.kontur.ru/ca/38744-obnovlenie_sertifikata_kep",
            "label": "Продление КЭП ↗"
          }
        ],
        "checkedAt": "2026-11-02"
      }
    },
    "organization": {
      "certificateManagement": {
        "status": "available",
        "solutionName": "Корпоративный центр регистрации (КЦР)",
        "description": "Массовый выпуск КЭП и НЭП сотрудникам на рабочих местах, управление заявками, контроль сроков, перевыпуск и отзыв сертификатов через корпоративных администраторов.",
        "sources": [
          {
            "label": "Корпоративный выпуск сертификатов ↗",
            "href": "https://ca.kontur.ru/korporativnim-klientam/vipusk"
          }
        ],
        "comparisonNote": "Массовый выпуск, контроль сроков, обновление и отзыв через администраторов."
      },
      "apiIntegrations": {
        "status": "available",
        "description": "API КЦР автоматизирует создание заявок на КЭП из корпоративных систем, отслеживание статусов, обновление и отзыв сертификатов. API Контур.Доверенности — операции с МЧД.",
        "sources": [
          {
            "label": "API КЦР ↗",
            "href": "https://ca.kontur.ru/korporativnim-klientam/api"
          },
          {
            "label": "API Контур.Доверенности ↗",
            "href": "https://kontur.ru/mchd/api"
          }
        ],
        "comparisonNote": "API КЦР — сертификаты; API Контур.Доверенности — МЧД."
      },
      "mchd": {
        "status": "available",
        "solutionName": "Контур.Доверенность",
        "description": "Создание, подписание, регистрация, отзыв и проверка МЧД. В КЦР контроль доверенностей и полномочий доступен на тарифе «Корпоративный +» или с модификатором «Управление МЧД».",
        "sources": [
          {
            "label": "Возможности Контур.Доверенности ↗",
            "href": "https://support.kontur.ru/mchd/38893-vozmozhnosti_mchd"
          },
          {
            "label": "Условия функций МЧД в КЦР ↗",
            "href": "https://ca.kontur.ru/korporativnim-klientam"
          }
        ],
        "comparisonNote": "Создание, регистрация и отзыв; контроль полномочий в КЦР зависит от тарифа."
      }
    },
    "focus": "Контур объединяет мобильное подписание без токена и через NFC с корпоративным управлением КЭП и МЧД: КЦР и API встраивают выпуск и обслуживание сертификатов в рабочие процессы организаций."
  },
  presenceV2: {
    asOf: '2026-10-26',
    events: [
      {
        eventDate: '2026-10-08',
        date: '8 окт 2026',
        tags: ['СПИКЕР'],
        title: 'Форум «Цифровые решения»',
        description: 'Контур представил практику мобильного подписания электронных перевозочных документов через «Госключ» и обсудил барьеры применения ЭП в логистике.',
        source: { label: 'Контур', href: 'https://kontur.ru/press/news/88713-kontur_ot_imperativa_v_primenenii_epd_k_udobstvu_podpisaniya_dokumentov' }
      },
      {
        eventDate: '2026-09-15',
        date: '15–17 сен 2026',
        tags: ['СПИКЕР'],
        title: 'PKI-Форум Россия 2026',
        description: 'Контур представил доклады о трансграничном признании электронной подписи и долговременном хранении и проверке подписанных документов.',
        source: { label: 'PKI-Форум', href: 'https://pki-forum.ru/materials' }
      },
      {
        eventDate: '2026-06-10',
        date: '10 июн 2026',
        tags: ['ОРГАНИЗАТОР', 'СПИКЕР'],
        title: 'Конференция «Искусство бизнеса»',
        description: 'Контур обсудил компрометацию ключей ЭП, ответственность владельцев сертификатов и УЦ, а также меры снижения рисков.',
        source: { label: 'Контур', href: 'https://kontur.ru/press/news/86375-cifrovoy_perimetr_edo' }
      }
    ],
    reputation: {
      rating: '≈4,8 / 5',
      ratingsCount: '4 687 оценок · 3 055 текстовых отзывов',
      ratingTooltip: 'Средневзвешенный рейтинг 28 независимых наборов Яндекс Карт и 2ГИС, собранных в октябре 2026: 21 адрес в 17 городах. Часть карточек без адреса, даты индексации различаются. Оценки относятся к разным услугам; выборка не охватывает всю сеть.',
      complaintsState: 'identified',
      complaintThemes: [
        {
          title: 'Поддержка и решение проблем с ЭП',
          text: 'Задержки поддержки при неработающей ЭП; в отдельных случаях проблему удавалось решить только в офисе.',
          confirmedEpisodes: 10
        },
        {
          title: 'Мобильная подпись и совместимость',
          text: 'Жалобы на несовместимость токенов и сертификатов, ошибки настройки и мобильного подписания.',
          confirmedEpisodes: 8
        },
        {
          title: 'Выдача подписи и оформление',
          text: 'Сложности записи, согласования требований и получения сертификата или токена.',
          confirmedEpisodes: 5
        },
        {
          title: 'Стоимость и дополнительные услуги',
          text: 'Претензии к дополнительным услугам, стоимости носителей и платным условиям мобильного подписания.',
          confirmedEpisodes: 4
        }
      ],
      research: {
        workbook: 'Kontur_reputation_reviews_verified_2026-10-26.xlsx',
        collectedAt: 'октябрь 2026',
        ratingSets: 28,
        yandexSets: 12,
        yandexRatingsCount: 2687,
        twoGisSets: 16,
        twoGisRatingsCount: 2000,
        addresses: 21,
        cities: 17,
        weightedRating: 4.77333,
        negativeEpisodes: 29,
        complaintCorpus: {
          yandexAndTwoGis: 20,
          ruStoreKonturSignature: 9,
          excludedTheme: { title: 'МЧД и полномочия', confirmedEpisodes: 2 }
        }
      }
    },
    publicExperts: [
      {
        name: 'Дмитрий Покрышкин',
        position: 'Руководитель направления веб-сервисов для электронной подписи и информационной безопасности · УЦ, КЭП и цифровое подписание.',
        order: 1,
        source: { href: 'https://kontur.ru/about/management' }
      },
      {
        name: 'Сергей Лапшин',
        position: 'Менеджер продукта КЦР Контура · корпоративное управление сертификатами и безопасность ключей ЭП.',
        order: 2,
        source: { href: 'https://kontur.ru/press/news/86375-cifrovoy_perimetr_edo' }
      },
      {
        name: 'Иван Быков',
        position: 'Ведущий эксперт УЦ Контура в сфере электронной подписи · законодательство, КЭП и МЧД.',
        order: 3,
        source: { href: 'https://ca.kontur.ru/articles/88680-vypustit_mchd' }
      }
    ],
    analysis: 'Контур представлен в профессиональной повестке безопасности ЭП и цифрового подписания. При высоких оценках центров в изученных отзывах повторяются сложности с технической поддержкой и мобильной подписью. Масштаб этих проблем среди всех клиентов неизвестен.'
  },
  events: [
    {
      "id": "kontur-goskey-onboarding-2026",
      "eventDate": "2026-11-12",
      "eventDateBasis": "publication",
      "publishedAt": "2026-11-12",
      "date": "НОЯ 2026",
      "tags": [
        "НОВЫЙ СЦЕНАРИЙ"
      ],
      "title": "«Госключ» расширяет подписание в Диадоке",
      "summary": "Руководители и ИП могут зарегистрировать организацию в мобильном Диадоке. Физлица и самозанятые могут подписывать полученные от компаний документы через «Госключ» в личном кабинете для физлиц; поддерживаются УНЭП и УКЭП.",
      "details": "Руководители и ИП могут зарегистрировать организацию в мобильном Диадоке. Физлица и самозанятые могут подписывать полученные от компаний документы через «Госключ» в личном кабинете для физлиц; поддерживаются УНЭП и УКЭП.",
      "whyItMatters": "В поддержанных сценариях клиент может использовать бесплатную УКЭП «Госключа» вместо покупки отдельного сертификата у коммерческого УЦ. Для Контура расширяется применение Диадока; часть спроса на сертификаты может переходить к бесплатной подписи «Госключа».",
      "sources": [
        {
          "label": "Контур",
          "shortLabel": "Контур",
          "href": "https://kontur.ru/press/news/89330-kontur_uprostil_podklyuchenie_k_edo"
        }
      ]
    },
    {
      "id": "kontur-hidden-leaders-mchd-2026",
      "eventDate": "2026-11-09",
      "eventDateBasis": "publication",
      "publishedAt": "2026-11-09",
      "date": "НОЯ 2026",
      "tags": [
        "НОВЫЙ СЦЕНАРИЙ"
      ],
      "title": "Контур.Доверенность открыла выпуск МЧД компаниям со скрытыми руководителями",
      "summary": "Компания со скрытыми сведениями о руководителе может выпустить МЧД в сервисе. Условие: в течение 90 дней до выдачи доверенности в ЕГРЮЛ отсутствуют изменения в сведениях о лицах, действующих от имени компании без доверенности.",
      "details": "Компания со скрытыми сведениями о руководителе может выпустить МЧД в сервисе. Условие: в течение 90 дней до выдачи доверенности в ЕГРЮЛ отсутствуют изменения в сведениях о лицах, действующих от имени компании без доверенности.",
      "whyItMatters": "Контур расширил доступ к самостоятельному оформлению МЧД для этой группы корпоративных клиентов. Ранее им требовалось обращение к нотариусу или временное раскрытие сведений в ЕГРЮЛ.",
      "sources": [
        {
          "label": "Контур",
          "shortLabel": "Контур",
          "href": "https://kontur.ru/press/news/89271-organizacii_so_skrytymi_rukovoditelyami"
        }
      ]
    },
    {
      "id": "kontur-mobile-consignors-2026",
      "eventDate": "2026-11-03",
      "eventDateBasis": "publication",
      "publishedAt": "2026-11-03",
      "date": "НОЯ 2026",
      "tags": [
        "НОВЫЙ СЦЕНАРИЙ"
      ],
      "title": "Контур расширил мобильное подписание на грузоотправителей",
      "summary": "В Логистике от Контур.Диадока грузоотправители могут подписывать ЭТрН со смартфона — КЭП или УНЭП через Госключ.",
      "details": "В Логистике от Контур.Диадока грузоотправители могут подписывать ЭТрН со смартфона — КЭП или УНЭП через Госключ.",
      "whyItMatters": "Подписание становится доступно непосредственно на месте отгрузки. Для Контура это расширение применения мобильной ЭП в сегменте грузоотправителей.",
      "sources": [
        {
          "shortLabel": "Контур",
          "label": "Контур — мобильное подписание для грузоотправителей",
          "href": "https://kontur.ru/press/news/89189-etrn_v_mobilnom_prilozhenii_logistiki_ot_konturdiadoka"
        }
      ]
    },
    {
      "date": "ИЮН 2026",
      "eventDate": "2026-06-26",
      "tags": [
        "НОВЫЙ СЦЕНАРИЙ"
      ],
      "title": "NFC-подписание для сотрудников",
      "summary": "УЦ Контура и «Актив» расширили мобильное подписание через NFC-токен на сотрудников организаций. Ранее сценарий был доступен руководителям и ИП.",
      "details": "Для подписания используются Контур.Диадок, Контур.Подпись и Рутокен ЭЦП 3.0 NFC. Сертификаты сотрудников можно оформить через УЦ Контура или Корпоративный центр регистрации.",
      "whyItMatters": "Контур расширяет мобильное подписание на корпоративный сегмент, сохраняя аппаратное хранение ключа. Усиливается связь услуг УЦ с Диадоком.",
      "sources": [
        {
          "shortLabel": "Контур",
          "label": "Контур — NFC-подписание для сотрудников ↗",
          "href": "https://kontur.ru/press/news/86553-podpisyvat_dokumenty_na_telefone_s_pomoshchyu_nfc_tokenov"
        }
      ]
    },
    {
      "date": "ИЮН 2026",
      "eventDate": "2026-06-03",
      "tags": [
        "НОВЫЙ СЦЕНАРИЙ"
      ],
      "title": "«Госключ» появился в API Диадока",
      "summary": "Диадок добавил в API подписание через «Госключ». Сотрудники могут подписывать документы со смартфона без токена в интеграционных решениях.",
      "details": "С марта 2026 года подписание через «Госключ» доступно в веб-интерфейсе Диадока, с июня — через API.",
      "caveat": "Сертификат выпускается в «Госключе», а не в УЦ Контура.",
      "whyItMatters": "«Госключ» расширяет сценарии мобильного подписания в Диадоке и может частично замещать спрос на платные сертификаты в поддерживаемых сценариях.",
      "sources": [
        {
          "shortLabel": "Диадок",
          "label": "Диадок — «Госключ» через API ↗",
          "href": "https://www.diadoc.ru/articles/86081-gosklyuch_v_api_diadoka"
        },
        {
          "label": "Диадок — подписание через «Госключ» ↗",
          "href": "https://www.diadoc.ru/articles/84046-dokumenty_iz_diadoka"
        }
      ]
    },
    {
      "date": "МАЙ 2026",
      "eventDate": "2026-05-21",
      "tags": [
        "ПРОДУКТ"
      ],
      "title": "Мобильная КЭП без токена",
      "summary": "УЦ Контура совместно с КриптоПро внедрил электронную подпись на смартфоне без физического токена через приложение Контур.Подпись.",
      "details": "Решение использует технологию «КриптоПро Ключ». На момент запуска подписание поддерживалось в мобильном Диадоке, сервисах Контур.Банка и Контур.Недвижимости.",
      "whyItMatters": "Контур развивает альтернативу КЭП на аппаратном носителе и расширяет мобильное подписание внутри собственной экосистемы.",
      "sources": [
        {
          "shortLabel": "Контур",
          "label": "Контур — мобильная подпись с КриптоПро ↗",
          "href": "https://kontur.ru/press/news/85817-udostoveryayushchiy_centr_pri_uchastii_kriptopro"
        }
      ]
    },
    {
      "date": "МАЙ 2026",
      "eventDate": "2026-05-08",
      "tags": [
        "НОВЫЙ КАНАЛ"
      ],
      "title": "Онлайн-покупка тарифа «1 МЧД»",
      "summary": "Контур.Доверенность запустила самостоятельную покупку тарифа на одну МЧД без обращения к менеджеру.",
      "details": "Партнёры могут направлять клиентов по реферальной ссылке; покупатель самостоятельно оформляет заказ.",
      "whyItMatters": "Продажа единичной МЧД переходит в self-service, сокращая необходимость участия менеджера. Реферальный механизм поддерживает партнёрское привлечение.",
      "sources": [
        {
          "shortLabel": "Контур",
          "label": "Контур — обновления Контур.Доверенности ↗",
          "href": "https://kontur.ru/press/news/86334-obnovleniya_v_servisah_kontura"
        }
      ]
    }
  ],
  methodologyV2: {
    "reading": [
      "Рыночная статистика выпуска КЭП и внутренний продуктовый учёт Контура имеют разный периметр. Их показатели нельзя напрямую сопоставлять или суммировать."
    ],
    "sources": [
      {
        "name": "Внутренний документ «Конкурентный анализ КЭП»",
        "links": [
          {
            "label": "Google Sheets ↗",
            "href": "https://docs.google.com/spreadsheets/d/1DH1GR1PkLCfFp8jVYk-sDcFaSCtdHBwrp1JfqmmMwoE/edit?gid=0#gid=0"
          }
        ]
      },
      {
        "name": "Контур.Крипто",
        "links": [
          {
            "label": "Контур.Крипто ↗",
            "href": "https://crypto.kontur.ru/"
          }
        ]
      },
      {
        "name": "ФНС России — реестр доверенных лиц УЦ ФНС",
        "links": [
          {
            "label": "ФНС России ↗",
            "href": "https://www.nalog.gov.ru/rn77/related_activities/ucfns/dlucfns/"
          }
        ]
      },
      {
        "name": "ГИР БО ФНС России — бухгалтерская отчётность",
        "links": [
          {
            "label": "СКБ Контур ↗",
            "href": "https://bo.nalog.gov.ru/organizations-card/3446248"
          },
          {
            "label": "Сертум-Про ↗",
            "href": "https://bo.nalog.gov.ru/organizations-card/4654206"
          }
        ]
      },
      {
        "name": "Официальный сайт УЦ Контура и масштаб компании",
        "links": [
          {
            "label": "УЦ Контура ↗",
            "href": "https://ca.kontur.ru/"
          },
          {
            "label": "О компании ↗",
            "href": "https://kontur.ru/about"
          }
        ]
      },
      {
        "name": "Корпоративный центр регистрации и клиентские кейсы",
        "links": [
          {
            "label": "КЦР ↗",
            "href": "https://ca.kontur.ru/korporativnim-klientam"
          },
          {
            "label": "Корпоративный выпуск ↗",
            "href": "https://ca.kontur.ru/korporativnim-klientam/vipusk"
          },
          {
            "label": "Клиентские кейсы ↗",
            "href": "https://ca.kontur.ru/responses"
          }
        ]
      },
      {
        "name": "Контур.Доверенность и API",
        "links": [
          {
            "label": "Тарифы и пакеты МЧД ↗",
            "href": "https://kontur.ru/mchd/price"
          },
          {
            "label": "API Контур.Доверенности ↗",
            "href": "https://kontur.ru/mchd/api"
          },
          {
            "label": "API КЦР ↗",
            "href": "https://ca.kontur.ru/korporativnim-klientam/api"
          }
        ]
      },
      {
        "name": "Продукты, тарифы и специальные предложения КЭП",
        "links": [
          {
            "label": "КЭП для руководителей и ИП ↗",
            "href": "https://ca.kontur.ru/certificate/fns"
          },
          {
            "label": "КЭП для сотрудников ↗",
            "href": "https://ca.kontur.ru/certificate/employees"
          },
          {
            "label": "КЭП для физлиц ↗",
            "href": "https://ca.kontur.ru/certificate/private"
          },
          {
            "label": "Универсальная КЭП и сервисы ↗",
            "href": "https://ca.kontur.ru/certificate/158"
          },
          {
            "label": "КЭП и МЧД для главбуха ↗",
            "href": "https://ca.kontur.ru/podpis-dlya-glavbuha"
          },
          {
            "label": "Прайс-лист УЦ с 25.09.2026 ↗",
            "href": "https://ca.kontur.ru/Files/userfiles/file/instruction/kontur_price.pdf"
          },
          {
            "label": "Документы УЦ ↗",
            "href": "https://ca.kontur.ru/about/documents/48"
          }
        ]
      },
      {
        "name": "Онлайн-покупка и партнёрские продажи",
        "links": [
          {
            "label": "Оформление заказа ↗",
            "href": "https://support.kontur.ru/ca/86928-podbor_tarifa"
          },
          {
            "label": "Продление КЭП ↗",
            "href": "https://support.kontur.ru/ca/38744-obnovlenie_sertifikata_kep"
          },
          {
            "label": "Реферальная программа ↗",
            "href": "https://kontur.ru/partnership/online/ca"
          },
          {
            "label": "Официальные представители ↗",
            "href": "https://kontur.ru/partnership/sclegal"
          },
          {
            "label": "Условия вознаграждения ↗",
            "href": "https://kontur.ru/partnership/blog/85723-pravila_rascheta_voznagrazhdeniya_referalnoy_programmy"
          }
        ]
      },
      {
        "name": "Мобильная электронная подпись",
        "links": [
          {
            "label": "Подписание без токена ↗",
            "href": "https://kontur.ru/press/news/85817-udostoveryayushchiy_centr_pri_uchastii_kriptopro"
          },
          {
            "label": "Подписание через NFC ↗",
            "href": "https://kontur.ru/press/news/86553-podpisyvat_dokumenty_na_telefone_s_pomoshchyu_nfc_tokenov"
          }
        ]
      },
      {
        "name": "Профессиональное присутствие Контура",
        "links": [
          {
            "label": "Форум «Цифровые решения» ↗",
            "href": "https://kontur.ru/press/news/88713-kontur_ot_imperativa_v_primenenii_epd_k_udobstvu_podpisaniya_dokumentov"
          },
          {
            "label": "PKI-Форум Россия 2026 ↗",
            "href": "https://pki-forum.ru/materials"
          },
          {
            "label": "Конференция «Искусство бизнеса» ↗",
            "href": "https://kontur.ru/press/news/86375-cifrovoy_perimetr_edo"
          }
        ]
      },
      {
        "name": "Публичные представители Контура",
        "links": [
          {
            "label": "Эксперты Контура ↗",
            "href": "https://kontur.ru/about/management"
          },
          {
            "label": "Экспертиза по КЭП и МЧД ↗",
            "href": "https://ca.kontur.ru/articles/88680-vypustit_mchd"
          }
        ]
      },
      {
        "name": "Функциональность — проверка 02.11.2026",
        "links": [
          {
            "href": "https://support.kontur.ru/ca/80916-rabota_s_sertifikatami_organizacii",
            "label": "Официальная документация ↗"
          },
          {
            "href": "https://support.kontur.ru/ca/38743-vypusk_novogo_sertifikata_kep",
            "label": "Официальная документация ↗"
          },
          {
            "href": "https://ca.kontur.ru/ep-na-mobilnom-telefone",
            "label": "Официальная документация ↗"
          },
          {
            "href": "https://support.kontur.ru/mchd/38893-vozmozhnosti_mchd",
            "label": "Официальная документация ↗"
          }
        ]
      },
      {
        "name": "КЭП: январь–октябрь 2025 и 2026",
        "links": [
          {
            "label": "Январь–октябрь 2025 ↗",
            "href": "https://t.me/ep_uc/4241"
          },
          {
            "label": "Январь–октябрь 2026 ↗",
            "href": "https://t.me/ep_uc/5838"
          }
        ]
      },
      {
        "name": "Контур — мобильное подписание для грузоотправителей",
        "links": [
          {
            "label": "Контур",
            "href": "https://kontur.ru/press/news/89189-etrn_v_mobilnom_prilozhenii_logistiki_ot_konturdiadoka"
          }
        ]
      }
    ]
  }
};
