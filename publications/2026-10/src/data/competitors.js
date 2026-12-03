const competitorUnknownPriceInfo = (source) => ({ text: 'Регион цены не указан.', source });
const competitorUnspecifiedPriceRegion = { region: null, regionStatus: 'unspecified' };
const osnovanieTariffsSource = { label: 'Тарифы Основания ↗', href: 'https://api.uc-osnovanie.ru/api/tariffs' };
const tenzorTariffsSource = { label: 'Тарифы Тензора ↗', href: 'https://tensor.ru/uc/tariffs' };
const tenzorPriceRegion = { region: 'Москва и Московская область', regionStatus: 'moscow_mo' };
const tenzorPriceInfo = { text: 'Цена для Москвы и Московской области.', source: tenzorTariffsSource };
const sabyMchdSource = { label: 'Тарифы Saby ↗', href: 'https://saby.ru/tariffs/info' };
const taxcomMoscowSource = { label: 'Прайс Такскома для Москвы и МО ↗', href: 'https://taxcom.ru/upload/price/price_77.pdf' };
const astralCertificateSource = { label: 'Тарифы Астрала ↗', href: 'https://astral.ru/products/astral-et/' };
const astralFnsSource = { label: 'КЭП ФНС в Астрале ↗', href: 'https://astral.ru/products/kep-v-fns/' };
const astralMchdSource = { label: 'Тарифы МЧД Астрала ↗', href: 'https://astral.ru/products/astral-doverennost/' };

const checkedAt = '19.08.2026';

export const competitors = {
  osnovanie: {
  asOf: "2026-12-02",
    slug: 'osnovanie',
    shortName: 'Основание',
    eventsName: 'Основания',
    brandName: 'УЦ «Основание»',
    logo: { src: './src/assets/competitors/osnovanie-normalized.png', alt: 'Логотип УЦ «Основание»', variant: 'symbol' },
    checkedAt,
    hero: {
      eyebrow: 'ПРОФИЛЬ КОНКУРЕНТА',
      summary: 'Федеральный УЦ с фокусом на электронной подписи и связанных сервисах, широкой сетью выдачи и партнерскими каналами. Доверенное лицо УЦ ФНС.'
    },
    profile: [
      { label: 'Юридическое лицо', value: 'АО «Аналитический Центр»' },
      { label: 'ИНН', value: '5260270696' },
      { label: 'Сайт', value: 'uc-osnovanie.ru', href: 'https://uc-osnovanie.ru/' },
      { label: 'Доверенное лицо УЦ ФНС', value: 'Да' }
    ],
    marketPosition: [
      { label: 'Выпущено КЭП', value: '235 тыс.', note: '1П 2026' },
      { label: 'Место по выпуску', value: '№ 9', note: 'рейтинг 1П 2026' },
      { label: 'Доля raw-рынка', value: '2,4%', note: '235 тыс. / 9,91 млн' },
      { label: 'Динамика выпуска', value: '+13,5%', note: 'к 1П 2025 (207 тыс.)' },
      { label: 'Клиентская база', value: '7+ млн', note: 'по данным УЦ' },
      { label: 'Выручка компании', value: '619,5 млн ₽', note: '2025; не выручка КЭП' }
    ],
    positioning: {
      title: 'Доверие ФНС и сопровождение клиента',
      summary: 'КЭП для бизнеса и граждан с акцентом на регуляторное доверие, помощь в оформлении и широкую сеть выдачи. В отличие от экосистемных игроков, ценность строится вокруг надёжности выпуска и сервисного сопровождения.',
      value: 'КЭП для юридически значимых действий с проверкой документов и поддержкой на этапах выпуска и использования.',
      segments: ['Юридические лица', 'Индивидуальные предприниматели', 'Физические лица', 'Средние и крупные компании с массовым выпуском'],
      advantages: ['Доверенное лицо УЦ ФНС', '300+ точек выдачи в 74+ регионах', 'Поддержка 24/7', 'Корпоративный центр регистрации и API'],
      proofs: ['Более 7 млн клиентов', '17+ лет опыта управленческой команды', 'Среди упомянутых клиентов — Полиметалл, УАЗ и МФЦ']
    },
    positioningV2: {
      positioning: {
        text: 'Федеральный УЦ для бизнеса и граждан. КЭП позиционируется как универсальный инструмент для госсистем, ЭДО и электронных торгов.',
        source: { href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/' }
      },
      value: {
        text: 'Универсальная КЭП для личных и бизнес-задач с федеральной доступностью получения и помощью при оформлении.',
        differentiation: 'Отстройка: явного уникального преимущества относительно крупных коммерческих УЦ в публичной коммуникации не выявлено.',
        source: { href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/' }
      },
      segments: [
        { title: 'Физлица и самозанятые', text: 'КЭП для личных юридически значимых и цифровых задач.', note: 'Отдельного позиционирования для самозанятых не выявлено.', source: { href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/' } },
        { title: 'Руководители организаций и ИП', text: 'КЭП для отчетности, ЭДО, работы с госорганами и торгов.', source: { href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/' } },
        { title: 'Сотрудники организаций', text: 'КЭП для работы от имени организации.', source: { href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/korporativnym-klientam/' } },
        { title: 'Организации с массовым выпуском', text: 'Массовый выпуск КЭП и НЭП через КЦР, централизованное управление и интеграции.', source: { href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/korporativnym-klientam/' } }
      ],
      scenarios: [
        { title: 'Торги и отчетность', text: 'КЭП отдельно продвигается для отчетности и электронных торгов.', source: { href: 'https://uc-osnovanie.ru/' } },
        { title: 'Корпоративный выпуск сотрудникам', text: 'Массовый выпуск подписей сотрудникам через корпоративный центр регистрации.', source: { href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/korporativnym-klientam/' } },
        { title: 'Получение КЭП за рубежом', text: 'Получение КЭП гражданами России за пределами РФ.', source: { href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/za-granicey/' } }
      ],
      advantages: [
        { title: 'Доверенное лицо УЦ ФНС', text: 'Статус доверенного лица в сценариях выдачи КЭП УЦ ФНС.', sources: [{ href: 'https://uc-osnovanie.ru/' }, { href: 'https://www.nalog.gov.ru/rn77/related_activities/ucfns/dlucfns/' }] },
        { title: 'Федеральная доступность получения', text: 'Широкая география получения через точки выдачи и партнерскую инфраструктуру.', sources: [{ href: 'https://uc-osnovanie.ru/o-kompanii/' }] },
        { title: 'КЭП для личных и бизнес-задач', text: 'Одна КЭП для широкого набора юридически значимых цифровых сценариев.', sources: [{ href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/' }] },
        { title: 'Помощь с оформлением', text: 'Помощь с документами и получением КЭП.', sources: [{ href: 'https://uc-osnovanie.ru/uslugi/poluchit-ep/' }] }
      ],
      trust: [
        { value: '7+ млн', label: 'клиентов', source: { href: 'https://uc-osnovanie.ru/o-kompanii/' } },
        { value: '24+ лет', label: 'на рынке электронной подписи', source: { href: 'https://uc-osnovanie.ru/o-kompanii/' } },
        { value: '300+', label: 'точек выдачи', source: { href: 'https://uc-osnovanie.ru/o-kompanii/' } },
        { value: '74+', label: 'региона', source: { href: 'https://uc-osnovanie.ru/o-kompanii/' } }
      ],
      clients: { label: 'Нам доверяют', text: 'Росреестр · Аэрофлот · РоссельхозБанк · Транснефть · Ростех', source: { href: 'https://uc-osnovanie.ru/' } }
    },
    methodologyV2: {
      "reading": [
        "Факты конкурента отделены от аналитических выводов Radar.",
        "Публичное заявление конкурента не равно результату контрольной покупки.",
        "Показатели компании в целом не равны показателям направления КЭП."
      ],
      "sources": [
        {
          "name": "Внутренний документ «Конкурентный анализ КЭП»",
          "links": [
            {
              "label": "Google Sheets ↗",
              "href": "https://docs.google.com/spreadsheets/d/1DH1GR1PkLCfFp8jVYk-sDcFaSCtdHBwrp1JfqmmMwoE/edit?gid=0#gid=0"
            },
            {
              "label": "Wiki ↗",
              "href": "https://wiki.skbkontur.ru/pages/viewpage.action?pageId=1029510909#id-2026.%D0%A1%D0%A1%D0%90%D0%B4%D0%BB%D1%8F%D0%9A%D0%AD%D0%9F-%D0%91%D0%BB%D0%BE%D0%BA-7%D0%9A%D0%BE%D0%BD%D0%BA%D1%83%D1%80%D0%B5%D0%BD%D1%82%D1%8B%D0%BD%D0%B0%D1%80%D1%8B%D0%BD%D0%BA%D0%B5%D0%9A%D0%AD%D0%9F"
            }
          ]
        },
        {
          "name": "Внутренний документ «КЭП дневник покупки»",
          "links": [
            {
              "label": "Google Sheets ↗",
              "href": "https://docs.google.com/spreadsheets/d/1mQyQpnhwI7PVCHVHnA_pJ2r-7yOJ5SZf_2kloaZg1d4/edit?gid=444945529#gid=444945529"
            }
          ]
        },
        {
          "name": "Telegram-канал «Об ЭП и УЦ»",
          "links": [
            {
              "label": "Telegram ↗",
              "href": "https://t.me/ep_uc"
            }
          ]
        },
        {
          "name": "Официальный сайт УЦ «Основание»",
          "links": [
            {
              "label": "Сайт Основания ↗",
              "href": "https://uc-osnovanie.ru/"
            }
          ]
        },
        {
          "name": "ФНС России — официальный реестр доверенных лиц УЦ ФНС",
          "links": [
            {
              "label": "ФНС России ↗",
              "href": "https://www.nalog.gov.ru/rn77/related_activities/ucfns/dlucfns/"
            }
          ]
        },
        {
          "name": "Контур.Фокус — АО «Аналитический Центр»",
          "links": [
            {
              "label": "Контур.Фокус ↗",
              "href": "https://focus.kontur.ru/"
            }
          ]
        },
        {
          "name": "Основание.МЧД и региональная цена заполнения",
          "links": [
            {
              "label": "Основание.МЧД ↗",
              "href": "https://uc-osnovanie.ru/mchd/"
            },
            {
              "label": "Прайс Иркутского филиала на сайте агента ↗",
              "href": "https://ed2inteh.ru/services/e-sign/"
            }
          ]
        },
        {
          "name": "СКЗИ и носители — УЦ «Основание»",
          "links": [
            {
              "label": "Тарифы Основания ↗",
              "href": "https://api.uc-osnovanie.ru/api/tariffs"
            },
            {
              "label": "JaCarta PKI/ГОСТ ↗",
              "href": "https://uc-osnovanie.ru/uslugi/tokeny-dlya-ep/jacarta/"
            },
            {
              "label": "Форма заказа JaCarta ↗",
              "href": "https://uc-osnovanie.ru/tokenPreapplication/?partnerId=1&source=uc&tariffId=929"
            },
            {
              "label": "Цены КриптоПро — исторический период ↗",
              "href": "https://t.me/ucosnovanie/840"
            }
          ]
        },
        {
          "name": "Публичные мероприятия УЦ «Основание»",
          "links": [
            {
              "label": "УЦ «Основание» ↗",
              "href": "https://t.me/ucosnovanie/1714"
            },
            {
              "label": "PKI-Форум ↗",
              "href": "https://pki-forum.ru/program"
            }
          ]
        },
        {
          "name": "Публичные отзывы об УЦ «Основание»",
          "links": []
        },
        {
          "name": "Функциональность — проверка 02.11.2026",
          "links": [
            {
              "href": "https://uc-osnovanie.ru/longread/",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://uc-osnovanie.ru/docs/Rukovodstvo_Moj_klyuch_V_00.02.pdf",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://www.rutoken.ru/partners/tech/osnovanie.html",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://uc-osnovanie.ru/uslugi/poluchit-ep/korporativnym-klientam/",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://t.me/ucosnovanie/797",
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
          "name": "Официальный канал УЦ «Основание» — совместный сервис с КриптоАРМ",
          "links": [
            {
              "label": "УЦ «Основание»",
              "href": "https://t.me/ucosnovanie/1761"
            }
          ]
        }
      ]
    },
    marketComparison: {
      "period": "Январь–октябрь 2025 → Январь–октябрь 2026",
      "kpis": [
        {
          "label": "Выпущено КЭП",
          "value": "372 тыс. → Нет данных",
          "note": "Данные за октябрь по Основанию в источнике отсутствуют.",
          "info": "Количество квалифицированных сертификатов, выпущенных УЦ за период."
        },
        {
          "label": "Позиция в опубликованном топ-10 УЦ",
          "value": "№ 8 → Вне топ-10",
          "note": "Рейтинг отдельных УЦ",
          "info": "Позиция в исходном опубликованном рейтинге до объединения СКБ Контур и Сертум-Про. Точное место за пределами десятки не указано."
        },
        {
          "label": "Доля среди коммерческих УЦ",
          "value": "6,5% → Нет данных",
          "note": "Январь–октябрь 2025 → 2026",
          "info": "Доля выпуска Основания в совокупном выпуске коммерческих УЦ."
        }
      ],
      "growth": [
        {
          "label": "Основание",
          "value": null,
          "display": "Нет данных",
          "id": "osnovanie"
        },
        {
          "label": "Коммерческие УЦ",
          "value": 11.4,
          "display": "+11,4%",
          "id": "commercial"
        },
        {
          "label": "Контур",
          "value": 20.6,
          "display": "+20,6%",
          "id": "kontur"
        }
      ],
      "conclusion": "За январь–октябрь 2026 года Т-Банк занял десятую строку опубликованного рейтинга отдельных УЦ с выпуском 305 тыс. КЭП. Основание, входившее в топ-10 за январь–сентябрь, в новой десятке отсутствует. Данные за октябрь по Основанию в используемом источнике отсутствуют.",
      "scale": [
        {
          "label": "Клиентская база",
          "value": "7+ млн",
          "note": "2026",
          "info": "Показатель публично заявлен УЦ «Основание». Методика подсчета не раскрыта."
        },
        {
          "label": "Выручка компании",
          "value": "619,5 млн ₽",
          "note": "2025",
          "info": "Выручка АО «Аналитический Центр» за 2025 год. Может включать другие продукты и сервисы, не только КЭП. Источник:",
          "source": {
            "label": "Контур.Фокус",
            "href": "https://focus.kontur.ru/"
          }
        }
      ]
    },
    events: [
      {
        "id": "osnovanie-top10-october-2026",
        "eventDate": "2026-11-11",
        "eventDateBasis": "publication",
        "publishedAt": "2026-11-11",
        "date": "НОЯ 2026",
        "tags": [
          "РЫНОЧНАЯ ПОЗИЦИЯ"
        ],
        "title": "Основание вышло из опубликованного топ-10 по выпуску КЭП",
        "summary": "В рейтинге отдельных УЦ за январь–октябрь 2026 года Основание отсутствует. В срезе за январь–сентябрь оно входило в десятку; десятую строку нового списка занял Т-Банк с 305 тыс. КЭП.",
        "details": "В рейтинге отдельных УЦ за январь–октябрь 2026 года Основание отсутствует. В срезе за январь–сентябрь оно входило в десятку; десятую строку нового списка занял Т-Банк с 305 тыс. КЭП.",
        "whyItMatters": "Данные за октябрь по Основанию в используемом источнике отсутствуют.",
        "sources": [
          {
            "label": "Об ЭП и УЦ",
            "shortLabel": "Об ЭП и УЦ",
            "href": "https://t.me/ep_uc/5838"
          },
          {
            "label": "Об ЭП и УЦ",
            "shortLabel": "Об ЭП и УЦ",
            "href": "https://t.me/ep_uc/5686"
          }
        ]
      },
      {
        "id": "osnovanie-cryptoarm-channel-2026",
        "eventDate": "2026-11-06",
        "eventDateBasis": "publication",
        "publishedAt": "2026-11-06",
        "date": "НОЯ 2026",
        "tags": [
          "НОВЫЙ КАНАЛ"
        ],
        "title": "Основание получило партнёрский канал заявок на КЭП",
        "summary": "Компания «Цифровые технологии», партнёр Основания, добавила на свою платформу КриптоАРМ заявки на выпуск и перевыпуск КЭП Основания. На этой платформе пользователи подписывают и проверяют документы.",
        "details": "Компания «Цифровые технологии», партнёр Основания, добавила на свою платформу КриптоАРМ заявки на выпуск и перевыпуск КЭП Основания. На этой платформе пользователи подписывают и проверяют документы.",
        "whyItMatters": "Получение сертификата встроено в работу с документами. Для Основания это дополнительный канал обращений от пользователей партнёрского продукта.",
        "sources": [
          {
            "shortLabel": "УЦ «Основание»",
            "label": "Официальный канал УЦ «Основание» — совместный сервис с КриптоАРМ",
            "href": "https://t.me/ucosnovanie/1761"
          }
        ]
      },
      {
        "date": "С 01.07.2026",
        "status": "ФЕДЕРАЛЬНЫЙ ЭКСПЕРИМЕНТ",
        "type": "geography",
        "title": "Основание расширяет выдачу КЭП за рубежом",
        "summary": "АО «Аналитический Центр» стало уполномоченной организацией федерального эксперимента по получению КЭП и ряда услуг гражданами России за рубежом.",
        "details": "Эксперимент действует с 1 июля 2026 года до конца 2027 года и охватывает 12 стран. АО «Аналитический Центр» определено уполномоченной организацией эксперимента.",
        "caveat": "Участие в эксперименте по 12 странам не означает, что собственные точки Основания уже работают во всех 12 странах.",
        "whyItMatters": "Расширяется география работы и появляется отдельный государственный сценарий получения КЭП для россиян за рубежом. Это может усилить роль Основания как инфраструктурного партнера государства и расширить доступный клиентский сегмент.",
        "sources": [
          {
            "label": "Постановление Правительства РФ",
            "shortLabel": "Правительство РФ",
            "href": "https://publication.pravo.gov.ru/file/pdf?eoNumber=0001202606190026"
          },
          {
            "label": "Ростех",
            "href": "https://rostec.ru/media/news/analiticheskiy-tsentr-goskorporatsii-rostekh-obespechit-s-1-iyulya-vydachu-elektronnykh-podpisey-za-/"
          }
        ]
      },
      {
        "date": "МАЙ 2026",
        "status": "СОГЛАШЕНИЕ / В ПРОЕКТЕ",
        "type": "technology",
        "title": "Основание готовит интеграцию мобильной КЭП",
        "summary": "АО «Аналитический Центр» и СТКрипт подписали соглашение о внедрении «КриптоКлюча» в информационную систему УЦ «Основание».",
        "details": "Проект предполагает использование мобильного сценария получения и применения КЭП, включая подписание со смартфона.",
        "caveat": "Подтверждено соглашение о реализации проекта; массовый запуск функциональности для клиентов пока не подтвержден.",
        "whyItMatters": "При реализации проект может изменить клиентский путь: снизить зависимость от ПК и физического носителя и усилить дистанционные сценарии получения и использования КЭП.",
        "sources": [
          {
            "label": "Сообщение РБК Компании",
            "shortLabel": "РБК Компании",
            "href": "https://companies.rbc.ru/news/CJuzu3b1Ha/ao-analiticheskij-tsentr-uts-osnovanie-i-stkript-realizuyut-proekt/"
          }
        ]
      },
      {
        "date": "ИЮЛЬ 2026",
        "status": "НОВЫЙ КАНАЛ",
        "type": "channel",
        "title": "Основание подключило МФЦ как точку входа в покупку КЭП",
        "summary": "В МФЦ Омской области появился сценарий подачи заявки на КЭП Основания с первичной консультацией сотрудника МФЦ.",
        "details": "Сотрудник МФЦ проводит первичную консультацию и принимает заявку. Дальнейший выпуск и взаимодействие с клиентом выполняет УЦ «Основание».",
        "caveat": "МФЦ не осуществляет самостоятельный выпуск КЭП: подтвержден его сценарий как точки входа и приема заявки, дальнейший выпуск выполняет УЦ «Основание».",
        "whyItMatters": "Появляется новый институциональный канал привлечения клиентов. Если модель будет масштабироваться на другие регионы, она может усилить региональную дистрибуцию Основания.",
        "sources": [
          {
            "label": "Публикация УЦ «Основание»",
            "shortLabel": "Telegram Основания",
            "href": "https://t.me/ucosnovanie/1697"
          }
        ]
      }
    ],
    productsV2: {
      baseNote: 'Базовые цены подтверждены по публичному каталогу сайта и форме заказа 30.10.2026. Регион цены не указан; состав вариантов раскрывается по кнопке «Подробнее».',
      baseOffers: [
        {
          role: 'Руководитель / ИП',
          comparisonId: 'kep-leader', ...competitorUnspecifiedPriceRegion, priceInfo: competitorUnknownPriceInfo(osnovanieTariffsSource),
          baseTariffId: 'initial',
          priceSource: osnovanieTariffsSource,
          priceCheckedAt: '30.10.2026',
          price: '4 200 ₽',
          meta: '5 тарифов',
          tariffs: [
            { name: 'Базовый ЮЛ', tariffId: 'initial', price: '4 200 ₽', includes: ['подготовка документов', 'лицензия СКЗИ указана в составе сертификата'] },
            { name: 'Оптимальный', price: '7 250 ₽', includes: ['дополнительно USB-носитель'] },
            { name: 'Универсальный', price: '8 450 ₽', includes: ['USB-носитель', 'техническая поддержка'] },
            { name: 'Персональный', price: '12 700 ₽', includes: ['USB-носитель', 'техническая поддержка', 'удаленная настройка рабочего места', 'приоритетное обслуживание'] },
            { name: 'Приоритет', price: '16 400 ₽', includes: ['расширенная комплектация предыдущих тарифов', 'КриптоАРМ ГОСТ 3 «Защищенная почта»'] }
          ]
        },
        {
          role: 'Сотрудник',
          comparisonId: 'kep-employee', ...competitorUnspecifiedPriceRegion, priceInfo: competitorUnknownPriceInfo(osnovanieTariffsSource),
          baseTariffId: 'initial',
          priceSource: osnovanieTariffsSource,
          priceCheckedAt: '30.10.2026',
          price: '3 200 ₽',
          meta: '4 тарифа',
          tariffs: [
            { name: 'Стажер', tariffId: 'initial', price: '3 200 ₽', includes: ['выпуск КЭП', 'техническая поддержка'] },
            { name: 'Спец', price: '5 100 ₽', includes: ['дополнительно СКЗИ'] },
            { name: 'Профи', price: '6 880 ₽', includes: ['дополнительно Рутокен LITE'] },
            { name: 'Эксперт', price: '9 200 ₽', includes: ['Рутокен LITE', 'СКЗИ', 'цифровое страхование', 'удаленная настройка рабочего места'] }
          ]
        },
        {
          role: 'Физлицо',
          comparisonId: 'kep-person', ...competitorUnspecifiedPriceRegion, priceInfo: competitorUnknownPriceInfo(osnovanieTariffsSource),
          baseTariffId: 'initial',
          priceSource: osnovanieTariffsSource,
          priceCheckedAt: '30.10.2026',
          price: '2 550 ₽',
          meta: '4 тарифа',
          tariffs: [
            { name: 'Легкий АЦ', tariffId: 'initial', price: '2 550 ₽', includes: ['подготовка документов и выпуск ЭП'] },
            { name: 'Легкий АЦ Плюс', price: '4 330 ₽', includes: ['дополнительно USB-носитель'] },
            { name: 'Базовый АЦ', price: '4 400 ₽', includes: ['годовая лицензия КриптоПро CSP 5.0'] },
            { name: 'Оптимальный АЦ', price: '6 180 ₽', includes: ['годовая лицензия КриптоПро CSP 5.0', 'USB-носитель'] }
          ]
        }
      ],
      otherOffers: [
        {
          title: 'Корпоративный центр регистрации',
          price: 'Стоимость: зависит от объема выпуска',
          description: 'Массовый выпуск КЭП и НЭП сотрудникам на рабочих местах. Расчет — по количеству выпущенных сертификатов за период.'
        },
        {
          title: 'Неквалифицированная электронная подпись',
          price: 'Стоимость: цена не раскрыта',
          description: 'НЭП для внутренних документов и бизнес-процессов: облачный вариант или подпись на носителе, получение онлайн или очно.'
        },
        {
          title: 'МЧД',
          fullName: 'Основание.МЧД',
          comparisonId: 'mchd',
          comparisonTariffId: 'mchd-1',
          excludePriceDelta: true,
          price: 'Стоимость: 735 ₽',
          priceStatus: 'Региональная цена услуги заполнения МЧД',
          priceSource: { label: 'Прайс Иркутского филиала УЦ «Основание» ↗', href: 'https://ed2inteh.ru/services/e-sign/' },
          priceInfoEmbedded: {
            before: 'Заполнение МЧД по прайсу ',
            linkText: 'Иркутского филиала УЦ «Основание»',
            source: { href: 'https://ed2inteh.ru/services/e-sign/' },
            after: '. Цена для Москвы и Московской области не подтверждена.'
          },
          region: 'Иркутский филиал', regionStatus: 'regional',
          priceCheckedAt: '30.10.2026',
          checkedAt: "02.12.2026",
          description: 'Создание, подписание, загрузка и отзыв МЧД в личном кабинете; проверка доверенностей доступна без авторизации. Для корпоративных клиентов предусмотрен API',
          source: { href: 'https://uc-osnovanie.ru/mchd/' },
          researchNote: '735 ₽ — цена услуги заполнения МЧД в прайсе Иркутского филиала, опубликованном агентом ООО «Инфотех». Это не подтверждённая федеральная тарифная линейка «Основание.МЧД». Цена опубликована с региональным tooltip, без расчёта delta; пакеты и безлимит не подтверждены.',
          researchSource: { href: 'https://ed2inteh.ru/services/e-sign/' },
          publisherRoleSource: { href: 'https://ed2inteh.ru/about/' }
        }
      ],
      addonsTitle: 'СКЗИ и носители',
      addonsPriceInfo: competitorUnknownPriceInfo(osnovanieTariffsSource),
      addons: [
        { title: 'КриптоПро CSP 5.0', comparisonId: 'csp-annual', price: '1 850 ₽', condition: 'Отдельная лицензия на 1 рабочее место, 1 год', priceSource: osnovanieTariffsSource, checkedAt: '30.10.2026', ...competitorUnspecifiedPriceRegion },
        { title: 'КриптоПро CSP 5.0', comparisonId: 'csp-perpetual', price: '3 700 ₽', condition: 'Отдельная лицензия на 1 рабочее место, бессрочно', priceSource: osnovanieTariffsSource, checkedAt: '30.10.2026', ...competitorUnspecifiedPriceRegion },
        { title: 'Рутокен Lite 128 КБ', comparisonId: 'rutoken-lite', price: '2 550 ₽', condition: 'Защищённый USB-носитель, сертификат ФСТЭК', priceSource: osnovanieTariffsSource, checkedAt: '30.10.2026', ...competitorUnspecifiedPriceRegion, historicalPrice: { price: '2 050 ₽', region: 'Ивановский филиал', checkedAt: '28.10.2026', href: 'https://xn--b1aahn2beei.xn--p1ai/prays-list_uc' } },
        { title: 'Рутокен ЭЦП 3.0', comparisonId: 'rutoken-ecp3', price: '3 400 ₽', condition: 'Криптотокен со встроенным СКЗИ, сертификат ФСБ', priceSource: osnovanieTariffsSource, checkedAt: '30.10.2026', ...competitorUnspecifiedPriceRegion, historicalPrice: { price: '3 100 ₽', region: 'Ивановский филиал', checkedAt: '28.10.2026', href: 'https://xn--b1aahn2beei.xn--p1ai/prays-list_uc' } },
        { title: 'JaCarta PKI/ГОСТ', price: '5 100 ₽', condition: 'Для ЭТП Казахстана; ЭП выпускает УЦ «Гамма», доставка отдельно', priceSource: osnovanieTariffsSource, source: { label: 'Страница JaCarta PKI/ГОСТ ↗', href: 'https://uc-osnovanie.ru/uslugi/tokeny-dlya-ep/jacarta/' }, additionalSource: { label: 'Форма заказа JaCarta ↗', href: 'https://uc-osnovanie.ru/tokenPreapplication/?partnerId=1&source=uc&tariffId=929' }, checkedAt: '30.10.2026', ...competitorUnspecifiedPriceRegion }
      ],
      promotions: [
        {
          label: 'СПЕЦПРЕДЛОЖЕНИЕ',
          title: 'КЭП онлайн по биометрии',
          value: '2 500 ₽',
          description: 'Оформление документов и идентификация проходят дистанционно.',
          note: 'КриптоПро для работы с КЭП приобретается отдельно.'
        },
        {
          label: 'СПЕЦПРЕДЛОЖЕНИЕ',
          title: 'Акция с Точка Банк',
          value: 'USB-носитель — 0 ₽',
          description: 'При открытии счета доступно оформление КЭП и скидка 20% на онлайн-бухгалтерию и ЭДО.'
        }
      ],
      analysis: 'Базовое предложение Основания строится вокруг КЭП по ролям и пакетной комплектации: цена зависит от носителя, СКЗИ и сервисов. Корпоративный выпуск вынесен в КЦР, для физлиц продвигается дистанционный сценарий по биометрии. Полный актуальный публичный прайс базовых тарифов не раскрыт.'
    },
    offers: [
      { name: 'КЭП для руководителя / ИП', price: 'от 4 200 ₽', note: 'тарифы до 16 400 ₽ отличаются составом и скоростью' },
      { name: 'ЭП для физлица', price: 'от 2 550 ₽', note: 'тарифы с носителем и КриптоПро — дороже' },
      { name: 'ЭП для сотрудника', price: 'от 3 200 ₽', note: 'поддержка включена; расширенные комплекты — до 9 200 ₽' },
      { name: 'КриптоПро CSP 5.0', price: '1 350 ₽', note: 'данные 2025' },
      { name: 'Удалённая настройка', price: '2 000 ₽' },
      { name: 'УКЭП для ЕГАИС', price: '4 850 ₽' }
    ],
    commercial: {
      pricePolicy: 'Тарифы едины по регионам по данным 2025 года.',
      promotion: 'Промо строится вокруг банковских партнёрств и бесплатной КЭП или токена при подключении расчётного счёта. Агент-лидогенератор получает 20% с оплаченных услуг.',
      caveat: 'Сравнивать тарифы можно только с учётом носителя, СКЗИ, поддержки и срочности.'
    },
    sales: {
      purchase: 'Частично онлайн',
      payment: 'Карта и СБП доступны, но оплата не делает первичный выпуск полностью онлайн.',
      manager: 'Менеджер ведёт клиента от заявки до визита и связывается после выпуска.',
      visit: 'Первичный выпуск в контрольной покупке прошёл в партнёрском офисе за 20 минут.',
      partners: 'Доверенные лица, агенты-лидогенераторы, филиалы и интеграторы.',
      renewal: 'Продление доступно в личном кабинете.',
      summary: 'Сильная сторона — сопровождаемая продажа. Цена этого сервиса — ручной обмен данными по e-mail и зависимость от менеджера.'
    },
    salesV2: {
      purchaseModel: [
        {
          label: 'Первичный выпуск',
          value: 'Гибридный',
          note: 'Стандартный путь — через менеджера и идентификацию; для физлиц доступен дистанционный выпуск по биометрии.'
        },
        {
          label: 'Продление',
          value: 'Онлайн в личном кабинете'
        },
        {
          label: 'Оплата',
          value: 'Онлайн',
          note: 'Карта / СБП'
        }
      ],
      channels: ['Прямые продажи', 'Партнерская сеть'],
      partnerModel: {
        label: 'Партнерская модель',
        value: 'Доверенные лица · агенты · филиалы · интеграторы',
        note: 'Агенты-лидогенераторы — 20% с оплаченных услуг'
      },
      analysis: 'Модель продаж гибридная: стандартный первичный выпуск остается сопровождаемым, но для физлиц доступен дистанционный сценарий по биометрии. Масштабирование продаж опирается на партнерскую сеть.'
    },
    journey: [
      'После первого звонка менеджер перезванивает в тот же день.',
      'Клиент отправляет карточку предприятия и получает счёт и список документов по e-mail.',
      'Подтверждение оплаты заняло 3 дня; затем согласовали партнёрский офис.',
      'Визит без очереди занял около 20 минут; КЭП выдали на носителе.',
      'После выпуска менеджер запросил обратную связь и предложил связанные сервисы.'
    ],
    journeyV2: {
      researchContext: {
        scenario: 'КЭП для сотрудника',
        period: 'апрель 2026',
        status: 'Полный путь проверен'
      },
      journeyStages: [
        {
          id: 'contact',
          title: 'Обращение',
          status: 'checked',
          summary: 'После первого обращения менеджер перезвонил и провел консультацию.',
          metric: 'В тот же день',
          details: [
            'Первый контакт прошел после обращения клиента.',
            'Основной способ связи на старте — телефонная консультация.',
            'После консультации клиент получил дальнейшие инструкции по оформлению.'
          ]
        },
        {
          id: 'application',
          title: 'Заявка и документы',
          status: 'checked',
          summary: 'После принятия решения клиент отправил карточку предприятия по e-mail и получил счет и список необходимых документов.',
          details: [
            'Клиент отправил карточку предприятия.',
            'УЦ направил счет.',
            'Клиент получил список запрошенных документов и данных.',
            'E-mail использовался как основной канал обмена.'
          ]
        },
        {
          id: 'payment',
          title: 'Оплата',
          status: 'checked',
          summary: 'После оплаты УЦ подтверждает получение платежа и запрашивает данные для дальнейшего оформления.',
          metric: '3 дня до подтверждения',
          details: [
            'Счет оплачен 24.04.2026.',
            'Подтверждение оплаты получено 27.04.2026.',
            'После подтверждения оплаты УЦ запросил дополнительные данные для оформления.'
          ]
        },
        {
          id: 'identification',
          title: 'Идентификация',
          status: 'checked',
          summary: 'Дата и время визита были согласованы по e-mail. Идентификация прошла в партнерском офисе.',
          metric: 'Без очереди',
          details: [
            'Идентификация прошла в партнерском офисе.',
            'Дата и время визита были согласованы по e-mail.',
            'Очереди не было.',
            'На этапе идентификации использовались паспорт и токен.',
            'Клиент подписал необходимые документы.',
            'Проводилось фотографирование.'
          ]
        },
        {
          id: 'issuance',
          title: 'Выпуск и получение',
          status: 'checked',
          summary: 'КЭП была выпущена и выдана на носителе в рамках того же визита.',
          metric: '≈20 минут',
          details: [
            'Выпуск прошел в рамках того же визита.',
            'КЭП выдали на носителе.',
            'Клиент получил бумажный сертификат.',
            'Продолжительность визита составила около 20 минут.'
          ]
        }
      ],
      journeyObservations: [
        {
          title: 'Сопровождение менеджером',
          text: 'Менеджер остается основной точкой контакта на протяжении покупки.'
        },
        {
          title: 'Ручной обмен данными',
          text: 'Значительная часть взаимодействия проходит по e-mail.'
        }
      ],
      analysis: 'Путь сопровождается менеджером и завершается быстрым очным выпуском. Основная зафиксированная задержка — подтверждение оплаты: 3 дня; значительная часть обмена данными проходит вручную по e-mail.'
    },
    product: {
      capabilities: ['Личный кабинет и дистанционное продление', 'Корпоративный центр регистрации', 'МЧД, API и интеграция с ИС клиента', 'Мобильная ЭП «Мой ключ»'],
      differentiators: ['Сервисная модель с менеджером', 'Широкая партнёрская сеть', 'Статус доверенного лица УЦ ФНС'],
      limitations: ['Полностью дистанционный первичный выпуск не подтверждён контрольной покупкой.', 'Бесплатная настройка рабочего места не предоставляется.']
    },
    functionalityV2: {
      "user": {
        "personalAccount": {
          "status": "available",
          "value": "Личный кабинет",
          "description": "Заявки и сертификаты; подача заявления на отзыв сертификата АО «Аналитический Центр» через кабинет. При утрате или неисправности носителя инструкция предусматривает очное обращение.",
          "comparisonNote": "Заявки, сертификаты и заявление на отзыв сертификата своего УЦ.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://uc-osnovanie.ru/longread/",
              "label": "Официальная документация ↗"
            }
          ],
          "scope": "standard-client-without-corporate-solution"
        },
        "remoteScenarios": {
          "status": "conditional",
          "value": "Дистанционные сценарии",
          "description": "Физлицам доступен дистанционный выпуск через Единую биометрическую систему (ЕБС) при подтверждённых биометрии и учётной записи Госуслуг. До окончания действия ЭП можно дистанционно подать заявление на перевыпуск.",
          "comparisonNote": "Физлица: выпуск по подтверждённой биометрии; удалённое продление до окончания действия ЭП.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://uc-osnovanie.ru/longread/",
              "label": "Официальная документация ↗"
            }
          ]
        },
        "mobileSignature": {
          "status": "conditional",
          "value": "Мобильная ЭП",
          "description": "Приложение «Мой ключ» поддерживает подписание с NFC-токеном на Android 7+ и другие способы подключения носителя. Мобильная КЭП без физического токена не подтверждена.",
          "comparisonNote": "Приложение «Мой ключ» поддерживает подписание с NFC-токеном на Android 7+ и другие способы подключения носителя. Мобильная КЭП без физического токена не подтверждена.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://uc-osnovanie.ru/docs/Rukovodstvo_Moj_klyuch_V_00.02.pdf",
              "label": "Официальная документация ↗"
            }
          ],
          "solutionName": "Мой ключ"
        },
        "mobileWithoutToken": {
          "description": "Подтверждена работа с внешним носителем; КЭП без токена не установлена.",
          "comparisonNote": "Подтверждена работа с внешним носителем; КЭП без токена не установлена.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://uc-osnovanie.ru/docs/Rukovodstvo_Moj_klyuch_V_00.02.pdf",
              "label": "Официальная документация ↗"
            }
          ],
          "status": "unconfirmed",
          "solutionName": "Мой ключ"
        },
        "nfc": {
          "description": "Подписание с NFC-токеном на Android 7+; устройство должно поддерживать NFC.",
          "comparisonNote": "Подписание с NFC-токеном на Android 7+; устройство должно поддерживать NFC.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://uc-osnovanie.ru/docs/Rukovodstvo_Moj_klyuch_V_00.02.pdf",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://www.rutoken.ru/partners/tech/osnovanie.html",
              "label": "Официальная документация ↗"
            }
          ],
          "status": "conditional",
          "solutionName": "Мой ключ"
        },
        "remoteIssuance": {
          "status": "conditional",
          "description": "По биометрии, без действующей КЭП. Нужны подтверждённая биометрия в Единой биометрической системе (ЕБС) и учётная запись Госуслуг.",
          "comparisonNote": "По биометрии, без действующей КЭП. Нужны подтверждённая биометрия в ЕБС и учётная запись Госуслуг.",
          "sources": [
            {
              "href": "https://uc-osnovanie.ru/longread/",
              "label": "Получение КЭП ↗"
            }
          ],
          "checkedAt": "2026-11-02"
        },
        "remoteRenewal": {
          "status": "conditional",
          "description": "Удалённо до окончания действия ЭП; заявление подписывается действующей подписью.",
          "comparisonNote": "Удалённо до окончания действия ЭП; заявление подписывается действующей подписью.",
          "sources": [
            {
              "href": "https://uc-osnovanie.ru/longread/",
              "label": "Продление КЭП ↗"
            }
          ],
          "checkedAt": "2026-11-02"
        }
      },
      "organization": {
        "certificateManagement": {
          "status": "available",
          "value": "КЦР",
          "solutionName": "КЦР",
          "title": "Массовый выпуск и управление сертификатами",
          "description": "Массовый выпуск КЭП и НЭП сотрудникам с получением сертификатов на рабочих местах.",
          "comparisonNote": "Массовый выпуск КЭП и НЭП на рабочих местах.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://uc-osnovanie.ru/uslugi/poluchit-ep/korporativnym-klientam/",
              "label": "Официальная документация ↗"
            }
          ]
        },
        "apiIntegrations": {
          "status": "available",
          "value": "API и интеграции",
          "description": "Интеграция КЦР с системами организации для автоматизации выпуска, обновления и отзыва ЭП.",
          "comparisonNote": "Выпуск, обновление и отзыв ЭП из корпоративных систем.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://uc-osnovanie.ru/uslugi/poluchit-ep/korporativnym-klientam/",
              "label": "Официальная документация ↗"
            }
          ],
          "solutionName": "API КЦР"
        },
        "mchd": {
          "status": "available",
          "value": "Основание.МЧД",
          "solutionName": "Основание.МЧД",
          "title": "МЧД и полномочия",
          "description": "УЦ заявлял сервис оформления и управления «Основание.МЧД». Текущая доступность интерфейса и подробный состав операций не проверены; официальный анонс относится к 2024 году.",
          "comparisonNote": "Сервис заявлен УЦ; текущая доступность и состав операций требуют уточнения.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://t.me/ucosnovanie/797",
              "label": "Официальная документация ↗"
            }
          ],
          "verificationScope": "official-announcement-2024; current-interface-unverified"
        }
      },
      "focus": "Наиболее развит корпоративный контур: КЦР объединяет массовый выпуск КЭП и НЭП, централизованное управление и интеграцию с внутренними системами через API.",
      "claimedVsChecked": "Дистанционный выпуск по биометрии подтвержден публичной витриной для физлиц. Контрольная покупка апреля 2026 проходила с очным визитом, поэтому дистанционный сценарий фактически не проверен."
    },
    support: {
      channels: 'Горячая линия, e-mail, форма консультации, чат, Telegram-бот и очные центры.',
      response: 'Чат — 4 минуты; телефон — 2 минуты.',
      automation: 'Автоответы в чате и телефонный маршрутизатор.',
      knowledge: 'Личный кабинет, инструкции и материалы по дистанционному продлению.',
      limitation: 'Персональное сопровождение подтверждено прежде всего для корпоративного решения.'
    },
    reputation: { rating: '3,2–5,0', note: 'зависит от офиса; Москва — 4,5/5', topics: 'Основные претензии связаны с локальной организацией офисов: очередями, ремонтом и доступностью.' },
    presenceV2: {
      events: [
        {
          date: '5–6 авг 2026',
          eventDate: '2026-08-05',
          status: 'УЧАСТНИК',
          title: 'Внедряем ЭДО · Нижний Новгород',
          description: 'Участие в отраслевой конференции по ЭДО и электронным перевозочным документам.',
          source: { label: 'УЦ «Основание» — анонс конференции', href: 'https://t.me/ucosnovanie/1714' }
        },
        {
          date: '16 сен 2026',
          eventDate: '2026-09-16',
          status: 'В ПРОГРАММЕ',
          title: 'PKI-Форум Россия 2026',
          description: 'Александр Баранов — ведущий экспертной панели по надежности отечественной PKI и докладчик по безопасности электронной подписи.',
          source: { label: 'PKI-Форум Россия 2026 — программа', href: 'https://pki-forum.ru/program' }
        }
      ],
      publicExperts: [
        { name: 'Александр Баранов', position: 'Заместитель генерального директора по информационной безопасности', order: 1 },
        { name: 'Савва Белоногов', position: 'Генеральный директор АО «Аналитический Центр»', order: 2 },
        { name: 'Алексей Мухин', position: 'Директор департамента продаж УЦ «Основание»', order: 3 },
        { name: 'Игорь Белоцерковский', position: 'Директор Уральского филиала УЦ «Основание»', order: 4 }
      ],
      reputation: {
        rating: '≈4,9 / 5',
        ratingsCount: '564 оценки · ≥441 текстового отзыва',
        reviewsCount: '',
        ratingTooltip: 'Средневзвешенная оценка по числу опубликованных оценок в найденных активных карточках Яндекс Карт и 2ГИС. Срез данных — 28.08.2026. Это не число уникальных клиентов; выборки площадок могут пересекаться. Оценки различаются между точками: крупные офисы в выборке преимущественно имеют высокие рейтинги, но есть отдельные заметно более слабые точки.',
        complaintThemes: [
          { title: 'Ожидание и сроки', text: 'Очереди, задержки оформления и перевыпуска.' },
          { title: 'Координация каналов', text: 'Переводы между офисом, горячей линией и поддержкой.' },
          { title: 'Цена и дополнительные услуги', text: 'Отдельные претензии к стоимости и допуслугам.' }
        ],
        regionalNote: 'Оценки различаются между точками: крупные офисы в выборке преимущественно имеют высокие рейтинги, но есть отдельные заметно более слабые точки.'
      },
      analysis: 'Основание заметно присутствует в профессиональной повестке ЭП, PKI, ИБ и ЭДО и имеет несколько публичных представителей. Клиентские оценки в целом высокие; повторяющиеся риски связаны прежде всего со сроками и координацией между офисами и поддержкой.'
    },
    conclusions: [
      { title: 'Конкурирует доверием и сервисом', fact: 'Статус доверенного лица ФНС, 300+ точек и менеджерский путь.', meaning: 'Главный конкурентный аргумент — снижение риска и сопровождение, а не собственная цифровая экосистема.' },
      { title: 'Онлайн-витрина не равна self-service', fact: 'Оплата и продление доступны онлайн, но первичный выпуск в контрольном пути потребовал менеджера и визита.', meaning: 'При сравнении важно разделять дистанционные этапы и полностью самостоятельную покупку.' }
    ]
  },

  tenzor: {
  asOf: "2026-12-02",
    slug: 'tenzor',
    shortName: 'Тензор / Saby',
    brandName: 'УЦ «Тензор» / Saby',
    checkedAt,
    logo: { src: './src/assets/competitors/tenzor-normalized.png', alt: 'Логотип Тензор', variant: 'full' },
    eventsName: 'Тензора',
    hero: {
      eyebrow: 'ПРОФИЛЬ КОНКУРЕНТА',
      summary: 'Экосистемный УЦ: КЭП и МЧД встроены в Saby и используются как часть бизнес-процессов клиента, а не как отдельные сервисы.',
      info: { text: 'Saby — экосистема бизнес-сервисов Тензора.', source: { label: 'Saby ↗', href: 'https://saby.ru/' } }
    },
    profile: [
      { label: 'Юридическое лицо', value: 'ООО «Компания „Тензор“»' },
      { label: 'ИНН', value: '7605016030' },
      { label: 'Сайт', value: 'tensor.ru/uc', href: 'https://tensor.ru/uc' },
      { label: 'Доверенное лицо УЦ ФНС', value: 'Не является доверенным лицом УЦ ФНС', source: 'https://www.nalog.gov.ru/rn77/related_activities/ucfns/dlucfns/' }
    ],
    marketComparison: {
      "period": "Январь–октябрь 2025 → Январь–октябрь 2026",
      "kpis": [
        {
          "label": "Выпущено КЭП",
          "value": "367 → 470 тыс.",
          "note": "+103 тыс. (+28,1%)",
          "info": "Количество квалифицированных сертификатов, выпущенных УЦ за период."
        },
        {
          "label": "Место среди всех УЦ",
          "value": "№ 9 → № 8",
          "note": "+1 позиция",
          "info": "Рейтинг по количеству выпущенных КЭП среди государственных и коммерческих УЦ."
        },
        {
          "label": "Доля среди коммерческих УЦ",
          "value": "6,4% → 7,4%",
          "note": "+1,0 п.п.",
          "info": "Доля выпуска Тензора в совокупном выпуске коммерческих УЦ."
        }
      ],
      "growth": [
        {
          "label": "Тензор",
          "value": 28.1,
          "display": "+28,1%",
          "id": "competitor"
        },
        {
          "label": "Коммерческие УЦ",
          "value": 11.4,
          "display": "+11,4%",
          "id": "commercial"
        },
        {
          "label": "Контур",
          "value": 20.6,
          "display": "+20,6%",
          "id": "kontur"
        }
      ],
      "conclusion": "За январь–октябрь 2026 года Тензор выпустил около 470 тыс. КЭП — на 103 тыс., или 28,1%, больше, чем годом ранее. Он растёт быстрее Контура (+20,6%) и коммерческого сегмента (+11,4%). Доля в сегменте выросла с 6,4% до 7,4%, место в общем рейтинге — с девятого до восьмого.",
      "scale": [
        {
          "label": "Клиентская база",
          "value": "4,5 млн",
          "note": "2026 · все клиенты экосистемы Saby",
          "infoEmbedded": {
            "before": "Показатель относится ко всей клиентской базе экосистемы Saby, а не к числу клиентов УЦ. Методика подсчета не раскрыта. Данные с ",
            "linkText": "сайта Тензора",
            "after": ".",
            "source": {
              "href": "https://tensor.ru/"
            }
          }
        },
        {
          "label": "Выручка компании",
          "value": "22,5 млрд ₽",
          "note": "2025",
          "infoEmbedded": {
            "before": "Выручка ООО «Компания „Тензор“» за 2025 год. Может включать другие продукты и сервисы, не только КЭП. Источник: ",
            "linkText": "Контур.Фокус",
            "after": "",
            "source": {
              "href": "https://focus.kontur.ru/"
            }
          }
        },
        {
          "label": "Сеть выдачи",
          "values": [
            {
              "value": "350+",
              "label": "центров выдачи"
            },
            {
              "value": "85",
              "label": "регионов"
            }
          ],
          "infoEmbedded": {
            "before": "Данные о количестве центров выдачи и регионов присутствия взяты ",
            "linkText": "с сайта Тензора",
            "after": ".",
            "source": {
              "href": "https://tensor.ru/uc/contacts"
            }
          }
        }
      ]
    },
    events: [
      {
        "date": "НОЯ–ДЕК 2026",
        "eventDate": "2026-11-28",
        "publishedAt": "2026-11-20",
        "tags": [
          "ПРОДУКТ",
          "АНОНС"
        ],
        "title": "Saby автоматизирует подготовку электронной подписи к работе",
        "summary": "В обновлении, объявленном на 28 ноября — 5 декабря, Saby объединяет выбор ЭП и подходящей МЧД со смартфона. После выпуска подписи мастер рабочего места устанавливает плагины и расширения для ЭТП и госпорталов и загружает сертификат.",
        "details": "В обновлении, объявленном на 28 ноября — 5 декабря, Saby объединяет выбор ЭП и подходящей МЧД со смартфона. После выпуска подписи мастер рабочего места устанавливает плагины и расширения для ЭТП и госпорталов и загружает сертификат.",
        "whyItMatters": "Тензор расширяет сопровождение после выпуска сертификата: часть подбора полномочий и установки компонентов выполняет сам сервис. Для сравнения УЦ становится важен объём настройки, которую клиенту приходится выполнять самостоятельно.",
        "sources": [
          {
            "shortLabel": "Saby",
            "label": "Saby — анонс обновления",
            "href": "https://saby.ru/news/uc/01a1f36a-2db0-7f2a-9e9b-4f0995f9f09c"
          }
        ]
      },
      {
        "date": "АВГ 2026",
        "tags": [
          "ПИЛОТ",
          "НОВЫЙ СЦЕНАРИЙ"
        ],
        "title": "Тензор запустил пилот трансграничного e-CMR с Азербайджаном",
        "summary": "Тензор протестировал трансграничный обмен электронной международной транспортной накладной между Россией и Азербайджаном с использованием электронной подписи.",
        "details": "В пилоте проверены электронные подписи участников, трансграничный роуминг и взаимодействие с тестовым контуром ГИС ЭПД Минтранса.",
        "caveat": "Пока это пилот: массовый запуск и влияние на выпуск КЭП не подтверждены.",
        "whyItMatters": "При масштабировании Тензор получает новый сценарий использования электронной подписи в международной логистике и дополнительную точку спроса на услуги УЦ.",
        "sources": [
          {
            "shortLabel": "Saby",
            "label": "Saby",
            "href": "https://saby.ru/news/saby_main/01a01f71-13b4-7a24-8782-dd56355b55e4"
          },
          {
            "shortLabel": "Тензор",
            "label": "Тензор",
            "href": "https://tensor.ru/news/01a04260-f50b-7735-84db-56556f5fc7c6"
          }
        ]
      },
      {
        "date": "АВГ 2026",
        "tags": [
          "ПРОДУКТ"
        ],
        "title": "Saby автоматизировал подбор ЭП и МЧД при отправке отчетности",
        "summary": "При отправке отчета Saby сам определяет подходящий сертификат электронной подписи и ищет необходимую МЧД.",
        "details": "Если для отправки нужна МЧД, Saby ищет ее автоматически. При отсутствии доверенности ее можно создать или загрузить в текущем сценарии; если МЧД еще регистрируется в ФНС, отчет будет отправлен после завершения регистрации.",
        "whyItMatters": "Сокращается число ручных действий при работе с ЭП и МЧД, а подпись глубже встраивается в процесс отчетности Saby. Это усиливает экосистемную модель Тензора и зависимость клиента от единого рабочего контура.",
        "sources": [
          {
            "shortLabel": "Saby",
            "label": "Saby",
            "href": "https://saby.ru/news/ereport/019fbe04-b4b0-76ae-90ab-2c5619acdace"
          }
        ]
      },
      {
        "date": "АВГ 2026",
        "tags": [
          "ПРОДУКТ"
        ],
        "title": "Мобильную ЭП связали с веб-сценарием через QR-код",
        "summary": "В Saby документ из веб-версии можно передать на смартфон по QR-коду и подписать мобильной электронной подписью.",
        "details": "Пользователь начинает работу с документом на компьютере, сканирует QR-код и подтверждает подписание на смартфоне.",
        "whyItMatters": "Упрощается повседневное использование ЭП и снижается зависимость от рабочего места: мобильная подпись глубже встраивается в сценарии Saby.",
        "sources": [
          {
            "shortLabel": "Saby",
            "label": "Saby",
            "href": "https://saby.ru/news/edo/019fcb7d-97f3-7c12-9d95-89f45be88a3f"
          }
        ]
      },
      {
        "date": "ЯНВ 2026",
        "tags": [
          "НОВЫЙ СЦЕНАРИЙ"
        ],
        "title": "Saby расширил оформление МЧД на внешних представителей",
        "summary": "В Saby МЧД можно оформить на внешнего агента, партнера или исполнителя, даже если его еще нет в системе.",
        "details": "Для внешнего представителя достаточно указать его реквизиты и полномочия. Уже существующую МЧД можно загрузить в Saby; после появления карточки представителя система может связать ее с человеком по ИНН и СНИЛС.",
        "whyItMatters": "Контур управления МЧД расширяется за пределы штатных сотрудников на агентов, партнеров и внешних исполнителей. Это делает Saby применимее для компаний с распределенной моделью полномочий и глубже встраивает сервис в корпоративные процессы.",
        "sources": [
          {
            "shortLabel": "Saby",
            "label": "Saby",
            "href": "https://saby.ru/news/uc/db0003dc-9dbb-4e6a-9389-0e1f4b8ad858"
          }
        ]
      }
    ],
    methodologyV2: {
      "reading": [
        "Факты конкурента отделены от аналитических выводов Radar.",
        "Публичное заявление конкурента не равно результату контрольной покупки.",
        "Показатели экосистемы Saby и компании Тензор не равны показателям направления КЭП.",
        "Клиентская репутация рассчитана по активным карточкам официальных филиалов на Яндекс Картах и 2ГИС; партнерские точки исключены."
      ],
      "sources": [
        {
          "name": "Официальный сайт УЦ «Тензор»",
          "links": [
            {
              "label": "tensor.ru/uc ↗",
              "href": "https://tensor.ru/uc"
            }
          ]
        },
        {
          "name": "Saby",
          "links": [
            {
              "label": "saby.ru ↗",
              "href": "https://saby.ru/"
            }
          ]
        },
        {
          "name": "Официальный сайт Тензора",
          "links": [
            {
              "label": "tensor.ru ↗",
              "href": "https://tensor.ru/"
            }
          ]
        },
        {
          "name": "Сеть выдачи УЦ «Тензор»",
          "links": [
            {
              "label": "tensor.ru/uc/contacts ↗",
              "href": "https://tensor.ru/uc/contacts"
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
          "name": "Контур.Фокус — ООО «Компания „Тензор“»",
          "links": [
            {
              "label": "Контур.Фокус ↗",
              "href": "https://focus.kontur.ru/"
            }
          ]
        },
        {
          "name": "Saby — мобильная ЭП через QR",
          "links": [
            {
              "label": "Saby ↗",
              "href": "https://saby.ru/news/edo/019fcb7d-97f3-7c12-9d95-89f45be88a3f"
            }
          ]
        },
        {
          "name": "Saby — трансграничный e-CMR",
          "links": [
            {
              "label": "Saby ↗",
              "href": "https://saby.ru/news/saby_main/01a01f71-13b4-7a24-8782-dd56355b55e4"
            }
          ]
        },
        {
          "name": "Тензор — трансграничный e-CMR",
          "links": [
            {
              "label": "Тензор ↗",
              "href": "https://tensor.ru/news/01a04260-f50b-7735-84db-56556f5fc7c6"
            }
          ]
        },
        {
          "name": "Функциональность — проверка 02.11.2026",
          "links": [
            {
              "href": "https://saby.ru/help/ep/kep/order",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/kep/del",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/kep/order/biometr",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/mep",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/mep/nfc",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/kuc",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/integration/api/trust",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/integration/api/powers",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/mchd",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/edo/mchd",
              "label": "Официальная документация ↗"
            }
          ]
        },
        {
          "name": "Личный кабинет и дистанционные сценарии",
          "links": [
            {
              "href": "https://saby.ru/help/ep/kep/prolong",
              "label": "Продление КЭП ↗"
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
        }
      ]
    },
    marketPosition: [
      { label: 'Выпущено КЭП', value: '239 тыс.', note: '1П 2026' },
      { label: 'Место по выпуску', value: '№ 8', note: 'рейтинг 1П 2026' },
      { label: 'Доля raw-рынка', value: '2,4%', note: '239 тыс. / 9,91 млн' },
      { label: 'Динамика выпуска', value: '+16,0%', note: 'к 1П 2025 (206 тыс.)' },
      { label: 'Выручка компании', value: '22,5 млрд ₽', note: '2025; не выручка КЭП' }
    ],
    positioning: {
      title: 'КЭП и МЧД внутри экосистемы Saby',
      summary: 'Электронная подпись встроена в ЭДО, отчётность, торги и взаимодействие с госпорталами. Для крупных компаний заявлены корпоративный УЦ и выпуск подписей в офисе клиента.',
      value: 'Единый инструмент для юридически значимых бизнес-процессов — от отчётности до торгов и ЭДО.',
      segments: ['Малый и средний бизнес', 'Крупные компании и холдинги', 'Участники закупок', 'Партнёры и интеграторы'],
      advantages: ['Оформление от 15 минут', '350+ центров выдачи в 85 регионах', 'Удалённая идентификация заявлена по КЭП или биометрии', 'КЭП и МЧД встроены в Saby/СБИС'],
      proofs: ['239 тыс. КЭП в 1П 2026', 'Партнёрская маржа до 40%', 'Корпоративная выдача в офисе клиента']
    },
    positioningV2: {
      positioning: { text: 'Экосистемная электронная подпись и МЧД для бизнеса внутри Saby. КЭП и МЧД встроены в отчетность, ЭДО, торги и работу с госпорталами.', source: { href: 'https://tensor.ru/uc' } },
      value: { text: 'КЭП и МЧД для юридически значимых бизнес-процессов в едином контуре Saby — от отчетности и ЭДО до торгов и госпорталов.', differentiation: 'Главная отстройка Тензора — встраивание КЭП и МЧД в экосистему Saby: для клиентов экосистемы они становятся частью уже используемых рабочих процессов.' },
      segments: [
        { title: 'Физлица и самозанятые', text: 'КЭП для госпорталов, Росреестра, сделок с недвижимостью и других личных юридически значимых задач. Отдельного позиционирования для самозанятых не выявлено.' },
        { title: 'Руководители организаций и ИП', text: 'КЭП для отчетности, ЭДО, работы с госорганами и электронных торгов.' },
        { title: 'Сотрудники организаций', text: 'КЭП и МЧД для работы от имени организации в отчетности, ЭДО и госпорталах.' },
        { title: 'Организации с массовым выпуском', text: 'Корпоративный УЦ для массового выпуска и администрирования ЭП и МЧД непосредственно в компании.' }
      ],
      scenarios: [
        { title: 'Торги и закупки', text: 'КЭП отдельно упакована под государственные и коммерческие торги и работу на электронных торговых площадках.' },
        { title: 'Таможенное оформление', text: 'Отдельная КЭП для таможенного оформления и электронного взаимодействия с ФТС.' },
        { title: 'Врачи и медработники', text: 'Отдельная КЭП для работы с электронными листками нетрудоспособности и направлениями на медико-социальную экспертизу.' },
        { title: 'ЕГАИС «Алкоголь»', text: 'Отдельная КЭП для производителей, импортеров, оптовых и розничных продавцов алкоголя и общепита — для передачи данных о сделках в ЕГАИС.' }
      ],
      advantages: [
        { title: 'Быстрый выпуск', text: 'Получение электронной подписи — через 15 минут.' },
        { title: 'Дистанционный выпуск', text: 'Получение ключа ЭП в один клик; для удаленной идентификации используются действующая КЭП или биометрия.' },
        { title: 'Корпоративный УЦ', ...tenzorPriceRegion, priceSource: tenzorTariffsSource, priceInfo: tenzorPriceInfo, text: 'Пункт выдачи ЭП и МЧД в офисе компании за день без доработок и доплат.' },
        { title: 'Сопровождение торгов', text: 'Регистрация в ЕИС, подготовка и проведение торгов, обучение работе на электронных торговых площадках.' }
      ],
      trust: [
        { value: '45%', label: 'рынка УЦ', infoEmbedded: { before: 'На сайте Тензора показатель приведен без периода, базы и методики расчета. Данные с ', linkText: 'сайта Тензора', after: '.', source: { href: 'https://tensor.ru/uc' } } },
        { value: '13+ млн', label: 'электронных подписей выдано', infoEmbedded: { before: 'На сайте Тензора показатель опубликован без периода и описания методики подсчета. Данные с ', linkText: 'сайта Тензора', after: '.', source: { href: 'https://tensor.ru/uc' } } },
        { value: '200', label: 'центров выдачи', infoEmbedded: { before: 'На основной странице Тензор указывает 200 центров выдачи, а в разделе контактов — более 350 центров в 85 регионах. В блоке сохранено значение с основной страницы. Данные с ', linkText: 'сайта Тензора', after: ' и из', extraSources: [{ text: 'раздела контактов', href: 'https://tensor.ru/uc/contacts', after: '.' }], source: { href: 'https://tensor.ru/uc' } } }
      ],
      clients: { label: 'Нам доверяют', text: 'Банк России · Газпром · РЖД · МегаФон · Аэрофлот', source: { href: 'https://tensor.ru/uc' } }
    },
    productsV2: {
      baseNote: 'Цены сверены по публичным тарифам Тензора 30.10.2026 для Москвы и Московской области. Для руководителя / ИП в карточке указана цена первичного получения; другие варианты раскрываются по кнопке «Подробнее».',
      baseOffers: [
        {
          role: 'Руководитель / ИП',
          comparisonId: 'kep-leader', ...tenzorPriceRegion, priceInfo: tenzorPriceInfo,
          baseTariffId: 'initial',
          priceSource: tenzorTariffsSource,
          priceCheckedAt: '30.10.2026',
          price: '4 000 ₽',
          meta: '3 варианта',
          detailLabel: 'Вариант',
          tariffs: [
            { name: 'Получение подписи ФНС', tariffId: 'initial', price: '4 000 ₽', includes: ['Получение КЭП руководителя / ИП'] },
            { name: 'Продление подписи ФНС', price: '3 000 ₽', includes: ['Продление действующей КЭП'] },
            { name: 'Бизнес-пакет ФНС', price: '10 500 ₽', includes: ['КЭП руководителя / ИП и одного сотрудника', 'подготовка документов', 'помощь с регистрацией на площадках', 'техподдержка', 'вебинары по закупкам', 'помощь с банковской гарантией'] }
          ]
        },
        { role: 'Сотрудник', comparisonId: 'kep-employee', ...tenzorPriceRegion, priceInfo: tenzorPriceInfo, price: '4 000 ₽', meta: 'базовая цена', priceSource: tenzorTariffsSource, priceCheckedAt: '30.10.2026' },
        { role: 'Физлицо', comparisonId: 'kep-person', ...tenzorPriceRegion, priceInfo: tenzorPriceInfo, price: '2 000 ₽', meta: 'базовая цена', priceSource: tenzorTariffsSource, priceCheckedAt: '30.10.2026' }
      ],
      otherOffers: [
        {
          title: 'КЭП для торгов и бизнес-задач', ...tenzorPriceRegion, priceSource: tenzorTariffsSource, priceInfo: tenzorPriceInfo,
          price: 'Стоимость: 4 000–16 000 ₽',
          description: 'Тарифы различаются набором торговых площадок и сценариев. Дополнительные коммерческие площадки — 4 200 ₽ за площадку.',
          meta: '4 тарифа',
          detailLabel: 'Тариф',
          tariffs: [
            { name: 'Базовая', price: '4 000 ₽', includes: ['Отчетность, госпорталы и коммерческие торги'] },
            { name: 'Оптимальная', price: '5 000 ₽', includes: ['Дополнительно федеральные торги по 44-ФЗ'] },
            { name: 'Профи', price: '8 500 ₽', includes: ['Дополнительно B2B-Center и «Фабрикант»'] },
            { name: 'Максимальная', price: '16 000 ₽', includes: ['Расширенный набор торговых площадок, включая РегТорг', 'КриптоПро'] }
          ]
        },
        {
          title: 'МЧД',
          comparisonId: 'mchd', ...competitorUnspecifiedPriceRegion, priceInfo: competitorUnknownPriceInfo(sabyMchdSource),
          priceSource: sabyMchdSource,
          priceCheckedAt: '30.10.2026',
          price: 'Стоимость: от 1 100 ₽',
          description: 'Пакеты от 1 МЧД до безлимита для регистрации и управления доверенностями. Для интеграции доступен МЧД API.',
          meta: '8 пакетов + API',
          detailLabel: 'Пакет',
          tariffs: [
          { name: '1 МЧД', comparisonId: 'mchd-1', price: '1 100 ₽', includes: ['1 регистрация МЧД'] },
            { name: '3 МЧД', price: '2 700 ₽', includes: ['3 регистрации МЧД'] },
          { name: '5 МЧД', comparisonId: 'mchd-5', price: '3 800 ₽', includes: ['5 регистраций МЧД'] },
            { name: '10 МЧД', price: '6 500 ₽', includes: ['10 регистраций МЧД'] },
            { name: '25 МЧД', price: '15 000 ₽', includes: ['25 регистраций МЧД'] },
            { name: '50 МЧД', price: '25 000 ₽', includes: ['50 регистраций МЧД'] },
            { name: '100 МЧД', price: '38 000 ₽', includes: ['100 регистраций МЧД'] },
          { name: 'Безлимит', comparisonId: 'mchd-unlimited', price: '45 000 ₽', includes: ['Безлимитный пакет МЧД'] },
            { name: 'МЧД API', price: '87 000 ₽', includes: ['Интеграция операций с МЧД во внутренние системы компании'] }
          ]
        },
        {
          title: 'Корпоративный УЦ',
          price: 'Стоимость: 40 000 ₽',
          description: 'Выпуск, продление и отзыв ЭП сотрудников в компании. Включены 5 МЧД, API, работа с филиальной сетью, настройка и обучение администратора, поддержка 24/7.'
        }
      ],
      addonsTitle: 'СКЗИ и носители',
      addonsPriceInfo: tenzorPriceInfo,
      addons: [
        { ...tenzorPriceRegion, priceSource: tenzorTariffsSource, title: 'КриптоПро CSP', comparisonId: 'csp-annual', price: '1 850 ₽', condition: 'годовая лицензия', source: tenzorTariffsSource, checkedAt: "02.12.2026" },
        { ...tenzorPriceRegion, priceSource: tenzorTariffsSource, title: 'КриптоПро CSP', price: '3 700 ₽', condition: 'бессрочная лицензия' },
        { ...tenzorPriceRegion, priceSource: tenzorTariffsSource, title: 'Рутокен', comparisonId: 'rutoken-lite', price: '2 250 ₽', condition: 'защищенный носитель', source: tenzorTariffsSource, checkedAt: '30.10.2026' },
        { ...tenzorPriceRegion, priceSource: tenzorTariffsSource, title: 'Рутокен ЭЦП', comparisonId: 'rutoken-ecp3', price: '3 000 ₽', condition: 'носитель со встроенной криптографией', source: tenzorTariffsSource, checkedAt: '30.10.2026' },
        { ...tenzorPriceRegion, priceSource: tenzorTariffsSource, title: 'Рутокен ЭЦП NFC', comparisonId: 'rutoken-ecp3-nfc', price: '3 900 ₽', condition: 'NFC-носитель', source: tenzorTariffsSource, checkedAt: '30.10.2026' }
      ],
      promotions: [
        { label: 'СПЕЦПРЕДЛОЖЕНИЕ', title: 'КЭП для физлица по биометрии', value: '0 ₽', description: 'КЭП для физлица можно получить бесплатно при использовании биометрии.' }
      ],
      analysis: 'Тензор использует базовую КЭП как входной продукт, а рост чека формирует за счет специализированных пакетов, МЧД/API и корпоративного выпуска. Основные цены и состав предложений раскрыты публично.'
    },
    salesV2: {
      purchaseModel: [
        {
          label: 'Первичный выпуск',
          value: 'Гибридный',
          note: 'Онлайн-заявка; идентификация — очно или дистанционно. В контрольной покупке КЭП сотрудника оформление вел менеджер, идентификация и выпуск прошли в офисе.'
        },
        {
          label: 'Продление',
          value: 'Онлайн',
          note: 'КЭП ФНС можно продлить без визита, если реквизиты не изменились; в остальных дистанционных сценариях продление подтверждается действующей ЭП.'
        },
        {
          label: 'Оплата',
          value: 'Удалённо',
          note: 'По ссылке или СБП; встроенная оплата на сайте не подтверждена.'
        }
      ],
      channels: ['Прямые продажи', 'Самостоятельная онлайн-покупка', 'Партнерский канал'],
      partnerModel: {
        label: 'Партнерская модель',
        value: 'Партнерская схема · агентская схема',
        note: 'Партнер самостоятельно продает услуги УЦ; агент передает клиента Тензору. Для партнеров — до 40% стоимости ЭП.'
      },
      analysis: 'Тензор совмещает самостоятельные онлайн-сценарии и сопровождаемую продажу: дистанционный выпуск и продление доступны онлайн, но в контрольной покупке КЭП сотрудника первичный путь вел менеджер и потребовалась очная идентификация. Масштабирование дополняют партнерская и агентская модели.'
    },
    journeyV2: {
      researchContext: {
        scenario: 'КЭП для сотрудника',
        period: 'апрель 2026',
        status: 'Полный путь проверен'
      },
      journeyStages: [
        {
          id: 'contact',
          title: 'Обращение',
          status: 'checked',
          summary: 'Менеджер провел консультацию и направил ссылку на электронную заявку вместе со счетом.',
          metric: 'В первом звонке',
          details: [
            'Консультация получена при первом обращении.',
            'Менеджер направил ссылку на заявку и счет.',
            'Ожидание ответа не зафиксировано.'
          ]
        },
        {
          id: 'application',
          title: 'Заявка и документы',
          status: 'checked',
          summary: 'Клиент заполнил электронную заявку, загрузил паспорт и подписанное заявление на выпуск КЭП.',
          details: [
            'При заполнении заявки загружаются сканы паспорта.',
            'Заявление на выпуск формируется автоматически.',
            'Его нужно распечатать, подписать и загрузить обратно.'
          ]
        },
        {
          id: 'payment',
          title: 'Оплата',
          status: 'checked',
          summary: 'После подтверждения оплаты клиент загрузил платежное поручение и отправил заявку менеджеру через ЛК.',
          metric: '3 дня до подтверждения',
          details: [
            'Счет оплачен 24.04.2026.',
            'Подтверждение оплаты появилось в ЛК 27.04.2026.',
            'После подтверждения заявка была отправлена менеджеру.'
          ]
        },
        {
          id: 'identification',
          title: 'Идентификация',
          status: 'checked',
          summary: 'Менеджер согласовал визит в офис; идентификация прошла очно.',
          metric: 'Без очереди',
          details: [
            'Время визита согласовали заранее; запись предлагалась с интервалом 15 минут.',
            'Перед визитом сообщили взять оригинал паспорта и носитель.',
            'В офисе дополнительно запросили СНИЛС, о котором заранее не предупреждали.',
            'В рамках оформления проводилось фотографирование и подписывался лист ознакомления с данными сертификата.'
          ]
        },
        {
          id: 'issuance',
          title: 'Выпуск и получение',
          status: 'checked',
          summary: 'КЭП оформили в рамках того же визита и записали на переданный носитель.',
          metric: '≈18 минут',
          details: [
            'Визит в офис занял около 18 минут.',
            'После выпуска пришло письмо с данными сертификата.',
            'В письме были правила использования, ссылка на настройку рабочего места и инструкции по работе с КЭП.'
          ]
        }
      ],
      journeyObservations: [
        {
          title: 'Сопровождение менеджером',
          text: 'Переходы между этапами сопровождает менеджер.'
        },
        {
          title: 'Ручные действия',
          text: 'Заявление нужно распечатать, подписать и загрузить обратно.'
        },
        {
          title: 'Неполные инструкции',
          text: 'О необходимости СНИЛС перед визитом заранее не сообщили.'
        }
      ],
      analysis: 'Путь частично цифровой: заявку и документы клиент оформляет в ЛК, но переходы между этапами сопровождает менеджер, а идентификация проходит очно. Основная зафиксированная задержка — подтверждение оплаты: 3 дня; сам визит занял около 18 минут.'
    },
    product: {
      capabilities: ['КЭП и МЧД в Saby/СБИС', 'Корпоративный УЦ', 'API и интеграции', 'Мобильная ЭП'],
      differentiators: ['Выпуск ключа «в один клик»', 'Пункт выдачи в офисе клиента', 'Связка подписи с экосистемой Saby'],
      limitations: ['Постоянный личный кабинет владельца КЭП не подтверждён.', 'Дистанционный первичный выпуск заявлен, но контрольный путь был офисным.', 'Использование Госключа именно для идентификации при выпуске КЭП не подтверждено.']
    },
    functionalityV2: {
      "user": {
        "personalAccount": {
          "status": "available",
          "description": "Заявки на выпуск и продление, просмотр сертификатов и сроков, самостоятельная заявка на отзыв с дальнейшей обработкой УЦ.",
          "comparisonNote": "Заявки на выпуск и продление, сертификаты, заявление на отзыв.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://saby.ru/help/ep/kep/order",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/kep/del",
              "label": "Официальная документация ↗"
            }
          ],
          "scope": "standard-client-without-corporate-solution"
        },
        "remoteScenarios": {
          "status": "conditional",
          "description": "Выпуск по действующей КЭП, включая сертификат другого УЦ, либо по подтверждённой биометрии в Единой биометрической системе (ЕБС). Продление выполняется по предусмотренному онлайн-сценарию; перевыпуск КЭП ФНС — отдельная процедура.",
          "comparisonNote": "Выпуск по КЭП или биометрии; онлайн-продление по предусмотренному сценарию.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://saby.ru/help/ep/kep/order",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/kep/order/biometr",
              "label": "Официальная документация ↗"
            }
          ]
        },
        "mobileSignature": {
          "status": "conditional",
          "description": "Для сотрудников доступна КЭП с ключом в смартфоне, используемая в Saby. Имеющуюся подпись можно подключить через Рутокен NFC; для руководителей и ИП инструкция предусматривает этот мобильный вариант.",
          "comparisonNote": "Для сотрудников доступна КЭП с ключом в смартфоне, используемая в Saby. Имеющуюся подпись можно подключить через Рутокен NFC; для руководителей и ИП инструкция предусматривает этот мобильный вариант.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://saby.ru/help/ep/mep",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/mep/nfc",
              "label": "Официальная документация ↗"
            }
          ],
          "solutionName": "Saby"
        },
        "mobileWithoutToken": {
          "description": "Для сотрудников: ключ в смартфоне, выпущенная на телефон КЭП используется в Saby.",
          "comparisonNote": "Для сотрудников: ключ в смартфоне, выпущенная на телефон КЭП используется в Saby.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://saby.ru/help/ep/mep",
              "label": "Официальная документация ↗"
            }
          ],
          "status": "conditional",
          "solutionName": "Saby"
        },
        "nfc": {
          "description": "Подключение имеющейся подписи к телефону; для руководителей и ИП — основной мобильный вариант.",
          "comparisonNote": "Подключение имеющейся подписи к телефону; для руководителей и ИП — основной мобильный вариант.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://saby.ru/help/ep/mep/nfc",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/ep/mep",
              "label": "Официальная документация ↗"
            }
          ],
          "status": "conditional",
          "solutionName": "Saby + Рутокен NFC"
        },
        "remoteIssuance": {
          "status": "conditional",
          "description": "По биометрии либо действующей КЭП, в том числе другого УЦ. После идентификации заявку проверяет сотрудник УЦ.",
          "comparisonNote": "По биометрии либо действующей КЭП, в том числе другого УЦ. После идентификации заявку проверяет сотрудник УЦ.",
          "sources": [
            {
              "href": "https://saby.ru/help/ep/kep/order/biometr",
              "label": "Получение КЭП ↗"
            },
            {
              "href": "https://saby.ru/help/ep/kep/order",
              "label": "Способы получения КЭП ↗"
            }
          ],
          "checkedAt": "2026-11-02"
        },
        "remoteRenewal": {
          "status": "conditional",
          "description": "До окончания действия КЭП; в Saby или на сайте УЦ. Мобильная КЭП — через приложение.",
          "comparisonNote": "До окончания действия КЭП; в Saby или на сайте УЦ. Мобильная КЭП — через приложение.",
          "sources": [
            {
              "href": "https://saby.ru/help/ep/kep/prolong",
              "label": "Продление КЭП ↗"
            }
          ],
          "checkedAt": "2026-11-02"
        }
      },
      "organization": {
        "certificateManagement": {
          "status": "available",
          "solutionName": "Корпоративный УЦ Saby",
          "description": "Выпуск, продление и отзыв КЭП и НЭП через администраторов организации на инфраструктуре УЦ Тензора.",
          "comparisonNote": "Выпуск, продление и отзыв ЭП через администраторов.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://saby.ru/help/ep/kuc",
              "label": "Официальная документация ↗"
            }
          ]
        },
        "apiIntegrations": {
          "status": "available",
          "solutionName": "API SabyTrust и МЧД",
          "description": "API SabyTrust формирует заявки на КЭП и требует тарифа «Корпоративный УЦ». Регистрация, получение и отзыв МЧД доступны отдельными методами API ЭДО; условия SabyTrust не переносятся автоматически на эти методы.",
          "comparisonNote": "SabyTrust — заявки на КЭП; операции с МЧД — отдельные методы API.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://saby.ru/help/integration/api/trust",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/help/integration/api/powers",
              "label": "Официальная документация ↗"
            }
          ]
        },
        "mchd": {
          "status": "available",
          "solutionName": "Saby МЧД",
          "description": "Создание, регистрация, проверка, передоверие, отзыв и реестр МЧД.",
          "comparisonNote": "Создание, регистрация, проверка, передоверие и отзыв МЧД.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://saby.ru/help/ep/mchd",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://saby.ru/edo/mchd",
              "label": "Официальная документация ↗"
            }
          ]
        }
      },
      "focus": "Тензор развивает два функциональных контура: для владельца ЭП — личный кабинет, дистанционные и мобильные сценарии; для организаций — массовый выпуск через Корпоративный УЦ, управление МЧД и API-интеграции.",
      "claimedVsChecked": "Дистанционный первичный выпуск заявлен по действующей КЭП или подтвержденной биометрии. В контрольной покупке КЭП сотрудника оформление вел менеджер, а идентификация и выпуск прошли в офисе; сквозной дистанционный сценарий не проверен."
    },
    support: {
      channels: 'Телефон 24/7, обратный звонок эксперта, центры выдачи; возможен выезд инженера.',
      response: 'Чат — 17 минут; телефон — 1 минута.',
      automation: 'Автоответы в чате и телефонный робот; сложные вопросы переводятся специалисту.',
      knowledge: 'Мастер настройки и инструкции по сертификату и работе с ЭП.',
      limitation: 'Настройка для торговых площадок — платная услуга.'
    },
    reputation: { rating: '4,5–5,0', note: 'диапазон по площадкам', topics: 'Очереди и организационные сложности, высокая цена, дополнительные услуги и задержки по сложным обращениям.' },
    presenceV2: {
      events: [
        {
          date: '5–6 авг 2026',
          eventDate: '2026-08-05',
          status: 'УЧАСТНИК',
          title: '«Внедряем ЭДО» · Нижний Новгород',
          description: 'Участие в отраслевой конференции по ЭДО и электронным перевозочным документам.',
          source: { label: 'Saby — «Внедряем ЭДО. Нижний Новгород»', href: 'https://saby.ru/news/tms/019f7f0c-da42-7766-9a42-78601af61704' }
        },
        {
          date: '26–29 мая 2026',
          eventDate: '2026-05-26',
          status: 'СПИКЕР',
          title: 'Всероссийский форум «ЭДО. ЭПД»',
          description: 'Участие в профессиональной повестке электронного документооборота и обязательных электронных перевозочных документов.',
          source: { label: 'Saby — форум «ЭДО. ЭПД»', href: 'https://saby.ru/news/tms/97981234-69ab-406c-9ddd-c491171135b3' }
        }
      ],
      publicExperts: [
        { name: 'Наталия Пышкина', position: 'Директор УЦ Тензора · КЭП, МЧД, регулирование электронной подписи', order: 1 },
        { name: 'Евгений Голованов', position: 'Директор департамента по работе с госорганами · регулирование ЭДО, трансграничный обмен', order: 2 },
        { name: 'Елена Загребова', position: 'Руководитель направления ЭДО · электронный документооборот, трансграничный обмен', order: 3 },
        { name: 'Денис Малышев', position: 'Руководитель направления «Транспорт» · ЭПД, транспортный ЭДО, электронная подпись', order: 4 }
      ],
      reputation: {
        rating: '≈4,6 / 5',
        ratingsCount: '4 180 оценок · ≥1 858 текстовых отзывов',
        ratingTooltip: 'Средневзвешенная оценка по числу опубликованных оценок в найденных активных карточках официальных филиалов Saby / Тензор на Яндекс Картах и 2ГИС. Срез — 21 сентября 2026. В выборке 39 активных карточек в 36 городах. Сертифицированные партнеры исключены. Это не число уникальных клиентов: выборки площадок могут пересекаться. Выборка не является полным реестром всех филиалов компании.',
        complaintThemes: [
          { title: 'Поддержка и обратная связь', text: 'Сложности с дозвоном и эскалацией, повторные обращения и задержки решения нестандартных вопросов.' },
          { title: 'Ожидание и организация обслуживания', text: 'Ожидание в офисах, необходимость предварительной записи и задержки очного обслуживания.' },
          { title: 'Цена и дополнительные услуги', text: 'Претензии к доплатам за настройку и сопровождение, составу первоначального счета и условиям отдельных услуг.' }
        ]
      },
      analysis: 'Тензор заметен в профессиональной повестке КЭП, МЧД, ЭДО и ЭПД. Средневзвешенная оценка официальных филиалов — ≈4,6/5. В негативных отзывах повторяются темы поддержки, очного обслуживания и дополнительных платных услуг.'
    },
    conclusions: [
      { title: 'Экосистема — основной барьер для конкуренции', fact: 'КЭП и МЧД встроены в Saby/СБИС, есть API и корпоративный УЦ.', meaning: 'Тензор продаёт не отдельный сертификат, а включение подписи в рабочий контур клиента.' },
      { title: 'Обещание дистанционности сильнее фактического пути', fact: 'Контрольная покупка включала менеджера, трёхдневную отметку оплаты и визит.', meaning: 'Есть пространство для конкуренции за более прозрачный и самостоятельный первичный выпуск.' }
    ]
  },

  taxcom: {
    slug: 'taxcom',
    eventsName: 'Такскома',
    shortName: 'Такском',
    brandName: 'УЦ «Такском»',
    logo: { src: './src/assets/competitors/taxcom.png', alt: 'Логотип Такском', variant: 'full' },
    checkedAt: "02.12.2026",
    asOf: '2026-12-02',
    v2BlockLimit: 6,
    hero: {
      eyebrow: 'ПРОФИЛЬ КОНКУРЕНТА',
      summary: 'Коммерческий УЦ в экосистеме ЭДО и электронной отчётности, развивающий корпоративное управление сертификатами и агентскую сеть продаж.'
    },
    profile: [
      { label: 'Юридическое лицо', value: 'ООО «Такском»' },
      { label: 'ИНН', value: '7704211201' },
      { label: 'Сайт', value: 'taxcom.ru/centr', href: 'https://taxcom.ru/centr/' },
      { label: 'Доверенное лицо УЦ ФНС', value: 'Не является доверенным лицом УЦ ФНС', source: 'https://www.nalog.gov.ru/rn77/related_activities/ucfns/dlucfns/' }
    ],
    marketComparison: {
      mode: 'scale-only',
      scale: [
        {
          label: 'Клиентская база',
          value: '2,5 млн',
          note: '2026 · клиенты компании',
          infoEmbedded: {
            before: 'Показатель относится ко всем сервисам Такском, а не только к УЦ. Методика подсчёта не раскрыта. Данные с ',
            linkText: 'официального сайта Такском',
            after: '.',
            source: { href: 'https://taxcom.ru/about/partners/' }
          }
        },
        {
          label: 'Выручка компании',
          value: '2,7 млрд ₽',
          note: '2025',
          infoEmbedded: {
            before: 'Выручка ООО «Такском» по всей деятельности компании, не только по направлению КЭП. Источник: ',
            linkText: 'бухгалтерская отчётность в ГИР БО ФНС',
            after: '.',
            source: { href: 'https://bo.nalog.gov.ru/organizations-card/6624212' }
          }
        },
        {
          label: 'Сеть выдачи',
          values: [
            { value: '26', label: 'филиалов' },
            { value: '2 600', label: 'агентов' }
          ],
          infoEmbedded: {
            before: 'Показатели сети всей компании. Количество точек идентификации КЭП отдельно не подтверждено. Данные с ',
            linkText: 'сайта Такском',
            after: '.',
            source: { href: 'https://taxcom.ru/about/partners/' }
          }
        }
      ]
    },
    events: [
      {
        date: 'ДЕК 2025',
        tags: ['ПАРТНЕРСТВО', 'СОГЛАШЕНИЕ'],
        title: 'Такском и Минцифры — соглашение по «Госключу»',
        summary: 'Минцифры и Такском заключили соглашение о развитии применения мобильной электронной подписи «Госключ» в электронном документообороте.',
        details: 'Соглашение предусматривает методическую и организационно-техническую поддержку интеграции с «Госключом». К сотрудничеству присоединились и другие операторы ЭДО, включая Тензор и Калуга Астрал.',
        caveat: 'Соглашение заключено в рамках сотрудничества с несколькими операторами ЭДО. Оно не подтверждает запуск новой функции УЦ Такском или эксклюзивную интеграцию.',
        whyItMatters: 'Сотрудничество может расширить использование мобильного подписания в сервисах ЭДО Такском, но фактическое внедрение новой функции пока не подтверждено.',
        sources: [
          { label: 'РБК Компании', href: 'https://companies.rbc.ru/news/uzd3ME7YRU/mintsifryi-i-takskom-dogovorilis-o-sovmestnoj-rabote/' },
          { label: 'Такском', href: 'https://taxcom.ru/baza-znaniy/elektronnyy-dokumentooborot/novosti/gosklyuch-dlya-biznesa-mintsifry-i-takskom-dogovorilis-o-sovmestnoy-rabote/' }
        ]
      },
      {
        date: 'МАР 2026',
        tags: ['НОВЫЙ КАНАЛ'],
        title: 'Такском подключился к 1С-ЭПД',
        summary: 'Пользователи 1С могут оформлять и подписывать электронные перевозочные документы через оператора Такском внутри привычной системы.',
        details: 'Такском подключился к технологии 1С-ЭПД для оформления, подписания и обмена электронными перевозочными документами. Операции выполняются внутри системы 1С с использованием электронной подписи участников перевозки.',
        whyItMatters: 'Такском получает дополнительный канал привлечения клиентов ЭПД через 1С, а электронное подписание глубже встраивается в рабочие процессы организаций.',
        caveat: 'Интеграция в 1С-ЭПД не означает запуск новой услуги по выпуску КЭП. Влияние на объём выпуска сертификатов не подтверждено.',
        sources: [
          { label: 'Такском', href: 'https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/takskom-predlagaet-biznesu-gotovuyu-infrastrukturu-dlya-raboty-s-epd-v-1s/' },
          { label: '1С', href: 'https://v8.1c.ru/static/obyazatelnye-elektronnye-perevozochnye-dokumenty-epd-s-01-09-2026/' }
        ]
      }
    ],
    positioningV2: {
      positioning: {
        text: 'Такском позиционирует свой УЦ как «один из ведущих коммерческих аккредитованных УЦ России». Наряду с розничным предложением развивает корпоративный выпуск и управление сертификатами.',
        info: '«Один из ведущих» — публичное позиционирование самого Такском, а не подтверждённое место в независимом рейтинге УЦ.',
        ariaLabel: 'Пояснение к заявлению о лидерстве Такском',
        source: { href: 'https://taxcom.ru/centr/' }
      },
      value: {
        text: 'Помощь с выбором и получением ЭП под конкретную задачу; для организаций — выпуск подписей сотрудникам без поездок в УЦ.',
        source: { href: 'https://taxcom.ru/t-sign/' },
        differentiation: 'Такском конкурирует в двух моделях: в рознице — охватом каналов продаж КЭП, в корпоративном сегменте — массовым выпуском и управлением сертификатами. Во втором случае значима встроенность решения в процессы клиента, а не только цена КЭП.'
      },
      segments: [
        { title: 'Физлица и самозанятые', text: 'КЭП для госуслуг, сделок и электронных торгов.', source: { href: 'https://taxcom.ru/centr/ep-dlya-gosuslug-fizlica/' } },
        { title: 'Руководители организаций и ИП', text: 'Сопровождение получения КЭП УЦ ФНС через доверенных лиц — УЦ «Основание» и «Росэлторг».', source: { href: 'https://taxcom.ru/centr/ep-bez-posesheniya-fns/' } },
        { title: 'Сотрудники организаций', text: 'КЭП физлица и МЧД для работы от имени организации.', sources: [{ href: 'https://taxcom.ru/t-sign/' }, { href: 'https://taxcom.ru/upload/price/price_all.pdf' }] },
        { title: 'Организации с массовым выпуском', text: 'Массовый выпуск ЭП и управление сертификатами через ТУС и API УЦ.', source: { href: 'https://taxcom.ru/centr/korporativnye-resheniya-taxcom/' } }
      ],
      additionalSegments: [
        { title: 'Государственные учреждения, министерства и ведомства', text: 'Корпоративное управление электронными подписями и полномочиями сотрудников.', source: { href: 'https://taxcom.ru/centr/korporativnye-resheniya-taxcom/' } }
      ],
      scenarios: [
        { title: 'Электронные торги', text: 'Специализированные сертификаты для отдельных электронных площадок и универсальный вариант для работы на нескольких ЭТП.', source: { href: 'https://taxcom.ru/centr/elektronnye-torgi/' } },
        { title: 'Таможенное оформление', text: 'Отдельные предложения «Зелёный коридор» и «Зелёный коридор + Альта-Софт» для взаимодействия с ФТС и таможенными системами.', source: { href: 'https://taxcom.ru/centr/dlya-tamozhni/' } },
        { title: 'ЕГАИС', text: 'Специализированная КЭП для работы с алкогольной ЕГАИС.', source: { href: 'https://taxcom.ru/upload/price/price_all.pdf' } }
      ],
      advantages: [
        { title: 'Быстрое оформление', text: 'Срочный выпуск ЭП от 30 минут при оплате онлайн.', source: { href: 'https://taxcom.ru/centr/elektronnye-torgi/' } },
        { title: 'Без посещения налоговой', text: 'Получение КЭП ФНС через офисы доверенных лиц без визита в инспекцию.', source: { href: 'https://taxcom.ru/centr/ep-bez-posesheniya-fns/' } },
        { title: 'Выпуск ЭП в офисе клиента', text: 'ТУС позволяет организовать оформление подписей сотрудников через администратора организации.', source: { href: 'https://taxcom.ru/centr/upravlenie-elektronnymi-podpisyami/' } },
        { title: 'Централизованное управление', text: 'Корпоративные сервисы обеспечивают учёт, перевыпуск и отзыв ЭП, работу с МЧД.', source: { href: 'https://taxcom.ru/centr/upravlenie-elektronnymi-podpisyami/' } }
      ],
      trust: [
        { value: '20+ лет', label: 'выдачи электронных подписей', source: { href: 'https://taxcom.ru/centr/prodlenie-ecp-fns-bez-poseshcheniya-nalogovoj/' } },
        { value: '1 500+', label: 'организаций с внедрёнными корпоративными решениями', source: { href: 'https://taxcom.ru/centr/korporativnye-resheniya-taxcom/' } },
        { value: '1 млн+', label: 'организаций доверяют Такском', info: 'Публичный показатель Такском. Методика подсчёта и доля клиентов непосредственно УЦ не раскрыты.', source: { href: 'https://taxcom.ru/centr/' } },
        { value: '2021', label: 'первым получил аккредитацию по новым требованиям 63-ФЗ', info: 'Историческое первенство по заявлению Такском, а не текущая рыночная позиция.', source: { href: 'https://taxcom.ru/centr/' } }
      ],
      clients: {
        label: 'Нам доверяют',
        text: 'Группа ЛСР · HeadHunter · ТЕХНОНИКОЛЬ · Металл Профиль · ХК СКА',
        items: [
          { name: 'Группа ЛСР', product: 'Такском — Управление Сертификатами (ТУС)', source: { href: 'https://taxcom.ru/centr/upravlenie-elektronnymi-podpisyami/' } },
          { name: 'HeadHunter', product: 'Такском — Управление Сертификатами (ТУС)', source: { href: 'https://taxcom.ru/centr/upravlenie-elektronnymi-podpisyami/' } },
          { name: 'ТЕХНОНИКОЛЬ', product: 'Такском — Управление Сертификатами (ТУС)', period: 'апрель 2020', source: { href: 'https://taxcom.ru/baza-znaniy/elektronnaya-podpis/stati/administriruyte-vypusk-elektronnykh-podpisey-vnutri-kompanii/' } },
          { name: 'Металл Профиль', product: 'Такском — Управление Сертификатами (ТУС)', period: 'апрель 2020', source: { href: 'https://taxcom.ru/baza-znaniy/elektronnaya-podpis/stati/administriruyte-vypusk-elektronnykh-podpisey-vnutri-kompanii/' } },
          { name: 'ХК СКА', product: 'Такском — Управление Сертификатами (ТУС)', period: 'апрель 2020', source: { href: 'https://taxcom.ru/baza-znaniy/elektronnaya-podpis/stati/administriruyte-vypusk-elektronnykh-podpisey-vnutri-kompanii/' } }
        ]
      }
    },
    productsV2: {
      "baseNoteEmbedded": {
        "before": "Цены для Москвы и Московской области по прейскуранту, утверждённому 13.10.2026 и действующему с 02.11.2026. Данные с ",
        "linkText": "сайта Такском",
        "after": ".",
        "source": {
          "href": "https://taxcom.ru/upload/price/price_77.pdf"
        }
      },
      "baseOffers": [
        {
          "role": "Руководитель / ИП",
          "comparisonId": "kep-leader",
          "baseTariffId": "initial",
          "price": "3 950 ₽",
          "meta": "2 варианта",
          "detailLabel": "Вариант",
          "region": "Москва и Московская область",
          "regionStatus": "moscow_mo",
          "priceSource": {
            "label": "Прайс Такскома для Москвы и МО · действует с 02.11.2026 ↗",
            "href": "https://taxcom.ru/upload/price/price_77.pdf"
          },
          "priceCheckedAt": "01.12.2026",
          "priceDocumentDate": "02.11.2026",
          "tariffs": [
            {
              "name": "Первичное получение",
              "tariffId": "initial",
              "price": "3 950 ₽",
              "includes": [
                "Сопровождение получения бесплатной КЭП УЦ ФНС через доверенное лицо"
              ]
            },
            {
              "name": "Удалённый перевыпуск",
              "price": "3 950 ₽",
              "includes": [
                "Сопровождение удалённого перевыпуска бесплатной КЭП УЦ ФНС без визита в инспекцию"
              ]
            }
          ]
        },
        {
          "role": "Сотрудник",
          "comparisonId": "kep-employee",
          "baseTariffId": "initial",
          "price": "3 000 ₽",
          "meta": "3 варианта",
          "detailLabel": "Вариант",
          "region": "Москва и Московская область",
          "regionStatus": "moscow_mo",
          "priceSource": {
            "label": "Прайс Такскома для Москвы и МО · действует с 02.11.2026 ↗",
            "href": "https://taxcom.ru/upload/price/price_77.pdf"
          },
          "priceCheckedAt": "01.12.2026",
          "priceDocumentDate": "02.11.2026",
          "tariffs": [
            {
              "name": "Базовая КЭП",
              "tariffId": "initial",
              "price": "3 000 ₽",
              "includes": [
                "КЭП физического лица для сотрудника"
              ]
            },
            {
              "name": "С КриптоПро CSP",
              "price": "3 950 ₽",
              "includes": [
                "КЭП сотрудника",
                "лицензия КриптоПро CSP"
              ]
            },
            {
              "name": "Для мобильных приложений",
              "price": "4 000 ₽",
              "includes": [
                "ЭП для корпоративного ЭДО",
                "использование Рутокен 3.0 NFC"
              ]
            }
          ]
        },
        {
          "role": "Физлицо",
          "comparisonId": "kep-person",
          "baseTariffId": "initial",
          "price": "2 000 ₽",
          "meta": "3 варианта",
          "detailLabel": "Вариант",
          "region": "Москва и Московская область",
          "regionStatus": "moscow_mo",
          "priceSource": {
            "label": "Прайс Такскома для Москвы и МО · действует с 02.11.2026 ↗",
            "href": "https://taxcom.ru/upload/price/price_77.pdf"
          },
          "priceCheckedAt": "01.12.2026",
          "priceDocumentDate": "02.11.2026",
          "tariffs": [
            {
              "name": "Стандартная КЭП",
              "tariffId": "initial",
              "price": "2 000 ₽",
              "includes": [
                "Срок действия 1 год"
              ]
            },
            {
              "name": "Экспресс",
              "price": "1 750 ₽",
              "includes": [
                "Срок действия 3 месяца"
              ]
            },
            {
              "name": "С КриптоПро CSP",
              "price": "2 950 ₽",
              "includes": [
                "КЭП на 1 год",
                "лицензия КриптоПро CSP"
              ]
            }
          ]
        }
      ],
      "otherOffers": [
        {
          "title": "Управление сертификатами (ТУС)",
          "price": "Стоимость: по запросу.",
          "description": "Корпоративное решение для выпуска ЭП сотрудникам в офисе организации, учёта сертификатов, перевыпуска и отзыва. Рекомендован компаниям со штатом от 50 человек; обязательный минимум подключения не подтверждён.",
          "source": {
            "href": "https://taxcom.ru/centr/upravlenie-elektronnymi-podpisyami/"
          }
        },
        {
          "title": "API УЦ",
          "price": "Стоимость: по запросу.",
          "description": "Интеграция операций с электронными подписями в корпоративные информационные системы. Для организаций от 200 сотрудников с собственной учётной системой.",
          "source": {
            "href": "https://taxcom.ru/centr/korporativnye-resheniya-taxcom/"
          }
        },
        {
          "title": "Управление доверенностями",
          "comparisonId": "mchd",
          "region": "Москва и Московская область",
          "regionStatus": "moscow_mo",
          "price": "Стоимость: от 1 500 ₽ в год",
          "description": "Сервис создания, регистрации, продления и отзыва МЧД с пакетными лицензиями и отдельным API.",
          "meta": "9 пакетов + API",
          "detailLabel": "Пакет",
          "source": {
            "href": "https://taxcom.ru/upload/price/price_77.pdf"
          },
          "priceSource": {
            "label": "Прайс Такскома для Москвы и МО · действует с 02.11.2026 ↗",
            "href": "https://taxcom.ru/upload/price/price_77.pdf"
          },
          "priceCheckedAt": "30.10.2026",
          "priceDocumentDate": "02.11.2026",
          "tariffs": [
            {
              "name": "1 МЧД",
              "comparisonId": "mchd-1",
              "price": "1 500 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            },
            {
              "name": "2 МЧД",
              "price": "2 500 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            },
            {
              "name": "5 МЧД",
              "comparisonId": "mchd-5",
              "price": "5 000 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            },
            {
              "name": "10 МЧД",
              "price": "8 000 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            },
            {
              "name": "25 МЧД",
              "price": "17 000 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            },
            {
              "name": "50 МЧД",
              "price": "30 000 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            },
            {
              "name": "75 МЧД",
              "price": "33 000 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            },
            {
              "name": "100 МЧД",
              "price": "38 000 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            },
            {
              "name": "Безлимит МЧД",
              "comparisonId": "mchd-unlimited",
              "price": "85 000 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            },
            {
              "name": "API управления доверенностями",
              "price": "90 000 ₽",
              "includes": [
                "Лицензия на 1 год"
              ]
            }
          ]
        }
      ],
      "addonsTitle": "СКЗИ и носители",
      "addonsPositionInfo": {
        "before": "Цены для Москвы и Московской области. ",
        "linkText": "Прайс Такскома",
        "source": {
          "href": "https://taxcom.ru/upload/price/price_77.pdf"
        },
        "after": "."
      },
      "addons": [
        {
          "title": "КриптоПро CSP",
          "comparisonId": "csp-annual",
          "region": "Москва и Московская область",
          "regionStatus": "moscow_mo",
          "price": "1 850 ₽",
          "condition": "Лицензия на 1 год",
          "source": {
            "label": "Прайс Такскома для Москвы и МО · действует с 02.11.2026 ↗",
            "href": "https://taxcom.ru/upload/price/price_77.pdf"
          },
          "checkedAt": "30.10.2026",
          "priceDocumentDate": "02.11.2026"
        },
        {
          "title": "Рутокен Lite",
          "comparisonId": "rutoken-lite",
          "price": "2 300 ₽",
          "priceInfoEmbedded": {
            "before": "Для Москвы и Московской области — 2 300 ₽; по региональному прайсу — 2 250 ₽. Итоговая стоимость уточняется при заказе. ",
            "linkText": "Москва и МО",
            "source": {
              "href": "https://taxcom.ru/upload/price/price_77.pdf"
            },
            "after": " ·",
            "extraSources": [
              {
                "text": "Региональный прайс",
                "href": "https://taxcom.ru/upload/price/price_all.pdf",
                "after": "."
              }
            ]
          },
          "condition": "Для подписания требуется программное СКЗИ",
          "source": {
            "label": "Прайс Такскома для Москвы и МО · действует с 02.11.2026 ↗",
            "href": "https://taxcom.ru/upload/price/price_77.pdf"
          },
          "checkedAt": "30.10.2026",
          "priceDocumentDate": "02.11.2026",
          "region": "Москва и Московская область",
          "regionStatus": "moscow_mo"
        },
        {
          "title": "Рутокен ЭЦП 3.0",
          "comparisonId": "rutoken-ecp3",
          "price": "3 000 ₽",
          "condition": "Подпись формируется на самом носителе",
          "source": {
            "label": "Прайс Такскома для Москвы и МО · действует с 02.11.2026 ↗",
            "href": "https://taxcom.ru/upload/price/price_77.pdf"
          },
          "checkedAt": "30.10.2026",
          "priceDocumentDate": "02.11.2026",
          "region": "Москва и Московская область",
          "regionStatus": "moscow_mo"
        },
        {
          "title": "Рутокен ЭЦП 3.0 NFC",
          "comparisonId": "rutoken-ecp3-nfc",
          "price": "3 900 ₽",
          "condition": "Поддержка мобильного подписания через NFC",
          "source": {
            "label": "Прайс Такскома для Москвы и МО · действует с 02.11.2026 ↗",
            "href": "https://taxcom.ru/upload/price/price_77.pdf"
          },
          "checkedAt": "30.10.2026",
          "priceDocumentDate": "02.11.2026",
          "region": "Москва и Московская область",
          "regionStatus": "moscow_mo"
        }
      ],
      "addonsTableNote": "Цены на носители ориентировочные. Окончательная стоимость указывается в счёте при заказе.",
      "promotionsEmptyNote": "Акция на четыре комплекта «Для корпоративных систем ЭДО + КриптоПро CSP» завершилась 30 ноября 2026 года. С 1 сентября по 30 ноября комплект предлагался за 12 750 ₽ вместо 17 000 ₽.",
      "promotionsCheck": {
        "checkedAt": "2026-12-01",
        "source": "https://taxcom.ru/baza-znaniy/elektronnaya-podpis/novosti/chetvyertaya-elektronnaya-podpis-v-podarok-spetsialnoe-predlozhenie-dlya-biznesa/",
        "validThrough": "2026-11-30",
        "status": "ended"
      },
      "analysis": "Модель монетизации сочетает базовые КЭП, специализированные сертификаты, платное сопровождение получения КЭП ФНС и самостоятельные корпоративные решения. Дополнительные источники выручки — лицензии, МЧД и услуги настройки."
    },
    salesV2: {
      purchaseModel: [
        { label: 'Первичный выпуск', value: 'Гибридный', note: 'Онлайн-заявка или менеджер; первичное получение требует идентификации. Полностью дистанционный выпуск для нового клиента не подтверждён.' },
        { label: 'Продление', value: 'Онлайн', note: 'Без визита при действующей ЭП и неизменных данных. Для КЭП ФНС доступно сопровождение дистанционного перевыпуска.' },
        { label: 'Оплата', value: 'По счёту · Онлайн', note: 'По счёту, банковской картой или платёжной ссылке от менеджера.' }
      ],
      channels: ['Прямые продажи', 'Партнёрский канал', 'Реферальное привлечение'],
      partnerModel: {
        label: 'Партнерская модель',
        value: 'Официальные представители · Реферальная программа',
        note: 'Партнёрам — 875 ₽ за привлечённого клиента по ЭП; физлицам по реферальной программе — 20% стоимости ЭП без НДС. Продажу и обслуживание выполняет Такском.'
      },
      analysis: 'Такском обеспечивает охват через прямые, партнёрские и реферальные продажи, но сквозная самостоятельная онлайн-покупка не подтверждена. Первичный выпуск остаётся гибридным, несмотря на возможность онлайн-заявки и удалённой оплаты.',
      sources: [
        { href: 'https://taxcom.ru/about/partners/' },
        { href: 'https://taxcom.ru/about/partners/referal/' },
        { href: 'https://taxcom.ru/t-sign/' },
        { href: 'https://taxcom.ru/centr/ep-bez-posesheniya-fns/' },
        { href: 'https://taxcom.ru/centr/prodlenie-ecp-fns-bez-poseshcheniya-nalogovoj/' },
        { name: 'КЭП дневник покупки', internal: true }
      ]
    },
    functionalityV2: {
      "user": {
        "personalAccount": {
          "status": "available",
          "description": "Список действующих и истёкших сертификатов, предупреждения о сроках и переход к выпуску или перевыпуску через Мастер выпуска. Самостоятельный отзыв в обычном кабинете не подтверждён.",
          "sources": [
            {
              "href": "https://lk.taxcom.ru/Content/Instruct/5__aboncert_list_export__.htm",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://lk.taxcom.ru/Content/Instruct/2_1_1_4___priv_cert_________print.htm",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Сертификаты, сроки действия и переход к выпуску или перевыпуску.",
          "checkedAt": "2026-11-02",
          "scope": "standard-client-without-corporate-solution"
        },
        "remoteScenarios": {
          "status": "conditional",
          "description": "Подтверждён дистанционный перевыпуск; для КЭП ФНС предлагается отдельная услуга. Полностью дистанционный первичный выпуск КЭП без действующей подписи не установлен.",
          "sources": [
            {
              "href": "https://taxcom.ru/centr/obn-el-pdps/",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://taxcom.ru/centr/prodlenie-ecp-fns-bez-poseshcheniya-nalogovoj/",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Подтверждён перевыпуск; дистанционный первичный выпуск требует подтверждения.",
          "checkedAt": "2026-11-02"
        },
        "mobileSignature": {
          "status": "conditional",
          "description": "Подписание в мобильном Такском-Файлере с Рутокен ЭЦП 3.0 NFC и ключом в формате ФКН. Это подтверждённое приложение в периметре ПО Такскома; общая совместимость носителя со сторонним ПО шире. Безтокенная мобильная КЭП не установлена.",
          "sources": [
            {
              "href": "https://taxcom.ru/support/etoken/",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Подписание в мобильном Такском-Файлере с Рутокен ЭЦП 3.0 NFC и ключом в формате ФКН. Это подтверждённое приложение в периметре ПО Такскома; общая совместимость носителя со сторонним ПО шире. Безтокенная мобильная КЭП не установлена.",
          "checkedAt": "2026-11-02",
          "solutionName": "Такском-Файлер"
        },
        "mobileWithoutToken": {
          "description": "КЭП с ключом на смартфоне без токена не подтверждена. Такском-Ручка отдельно поддерживает КЭП с ключом на компьютере и облачную НЭП; это другие сценарии, не доказательство мобильной КЭП.",
          "comparisonNote": "КЭП с ключом на смартфоне не подтверждена. КЭП на компьютере и облачная НЭП — другие сценарии.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://taxcom.ru/support/mobilniy-fayler/",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://taxcom.ru/support/etoken/",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://taxcom.ru/upload/instructions/t-sign_rukovodstvo_polzovatelja_v1_2.pdf",
              "label": "Сценарии Такском-Ручки ↗"
            }
          ],
          "status": "unconfirmed",
          "solutionName": ""
        },
        "nfc": {
          "description": "Нужны NFC и ключ в формате ФКН; среди приложений Такскома подтверждён Файлер.",
          "comparisonNote": "Нужны NFC и ключ в формате ФКН; среди приложений Такскома подтверждён Файлер.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://taxcom.ru/support/etoken/",
              "label": "Официальная документация ↗"
            }
          ],
          "status": "conditional",
          "solutionName": "Такском-Файлер + Рутокен ЭЦП 3.0 NFC"
        },
        "remoteIssuance": {
          "status": "unconfirmed",
          "description": "Дистанционный выпуск новой КЭП не установлен; подтверждён онлайн-перевыпуск.",
          "comparisonNote": "Дистанционный выпуск новой КЭП не установлен; подтверждён онлайн-перевыпуск.",
          "sources": [
            {
              "href": "https://taxcom.ru/centr/obn-el-pdps/",
              "label": "Получение КЭП ↗"
            }
          ],
          "checkedAt": "2026-11-02"
        },
        "remoteRenewal": {
          "status": "conditional",
          "description": "Через Мастер выпуска; для описанного сценария отчётности — при неизменных реквизитах.",
          "comparisonNote": "Через Мастер выпуска; для описанного сценария отчётности — при неизменных реквизитах.",
          "sources": [
            {
              "href": "https://taxcom.ru/centr/obn-el-pdps/",
              "label": "Продление КЭП ↗"
            }
          ],
          "checkedAt": "2026-11-02"
        }
      },
      "organization": {
        "certificateManagement": {
          "status": "available",
          "solutionName": "ТУС",
          "description": "Выпуск сотрудникам, учёт сертификатов, контроль сроков и отзыв. ТУС рекомендован компаниям от 50 сотрудников; обязательный минимум подключения не подтверждён.",
          "sources": [
            {
              "href": "https://taxcom.ru/centr/upravlenie-elektronnymi-podpisyami/",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://taxcom.ru/centr/korporativnye-resheniya-taxcom/",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Выпуск, учёт и отзыв ЭП; рекомендован компаниям от 50 сотрудников.",
          "checkedAt": "2026-11-02"
        },
        "apiIntegrations": {
          "status": "available",
          "solutionName": "API УЦ",
          "description": "Интеграция выпуска и управления ЭП с корпоративной системой. API УЦ рекомендован компаниям от 200 сотрудников с кастомизированной учётной системой; обязательный минимум подключения не установлен.",
          "sources": [
            {
              "href": "https://taxcom.ru/centr/korporativnye-resheniya-taxcom/",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Интеграция с корпоративной системой; рекомендован компаниям от 200 сотрудников.",
          "checkedAt": "2026-11-02"
        },
        "mchd": {
          "status": "available",
          "solutionName": "Управление доверенностями",
          "description": "Создание, подписание, регистрация, отзыв и хранение МЧД, контроль сроков и статусов.",
          "sources": [
            {
              "href": "https://taxcom.ru/baza-znaniy/elektronnaya-podpis/video/takskom-upravlenie-doverennostyami/",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Создание, регистрация, отзыв и контроль статусов МЧД.",
          "checkedAt": "2026-11-02"
        }
      },
      "focus": "Главный акцент — управление выпуском ЭП внутри организации и интеграция с её системами; мобильное подписание остаётся ограниченным сценарием для «Файлера»."
    },
    journeyV2: {
      researchContext: {
        scenario: 'Предпокупочная консультация по КЭП сотрудника',
        period: 'апрель 2026',
        status: 'Контрольная покупка не проводилась',
        statusLabel: 'Путь не проверен',
        statusTone: 'unverified',
        source: 'Внутренний документ «КЭП дневник покупки»'
      },
      journeyStages: []
    },
    presenceV2: {
      asOf: '2026-10-13',
      showAllEvents: true,
      events: [
        {
          date: '22–23 сен 2026',
          eventDate: '2026-09-22',
          status: 'СПИКЕР',
          title: '«ТрансЛогистика Санкт-Петербург»',
          description: 'Представил кейсы сквозного обмена ЭПД между участниками перевозки, включая распределение ролей, подписание документов и интеграцию систем.',
          source: { label: 'Такском — «ТрансЛогистика Санкт-Петербург»', href: 'https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/takskom-podelilsya-keysami-perekhoda-na-epd-na-translogistike-sanktpeterburg/' }
        },
        {
          date: '15 июл 2026',
          eventDate: '2026-07-15',
          status: 'СПИКЕР',
          title: '«Вебинар Минцифры о „Госключе“ и ЭПД»',
          description: 'Представил опыт внедрения электронных путевых листов и применения «Госключа» для подписания перевозочных документов с мобильных устройств.',
          source: { label: 'Такском — вебинар Минцифры', href: 'https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/ekspert-takskom-predstavil-praktiku-vnedreniya-elektronnykh-perevozochnykh-dokumentov-na-vebinare-mi/' }
        },
        {
          date: '25 июн 2026',
          eventDate: '2026-06-25',
          status: 'СПИКЕР',
          title: '«Заседание ТПП Ростовской области по ЭПД»',
          description: 'Представил рекомендации по внедрению ЭПД, подготовке к новым требованиям и организации подписания транспортных документов.',
          source: { label: 'Такском — заседание ТПП Ростовской области', href: 'https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/takskom-rasskazal-o-gotovnosti-biznesa-k-perekhodu-na-epd-na-zasedanii-tpp-rostovskoy-oblasti/' },
          additionalSources: [{ label: 'ТПП Ростовской области', href: 'https://rostov.tpprf.ru/ru/news/610469/' }]
        }
      ],
      reputation: {
        rating: '≈4,6 / 5',
        ratingsCount: '2 350 оценок · ≥867 текстовых отзывов',
        ratingTooltip: 'Средневзвешенный рейтинг 27 найденных наборов оценок Яндекс Карт и 2ГИС: 20 адресов в 18 городах, октябрь 2026. Учитываются точки с услугами ЭП, включая партнёрские. Оценки относятся к разным услугам; выборка может быть неполной.',
        complaintsState: 'identified',
        complaintThemes: [
          {
            title: 'Продление и перевыпуск',
            text: 'Клиенты сообщают о технических ошибках и задержках перевыпуска, иногда с истечением срока действующего сертификата.',
            confirmedEpisodes: 5,
            sources: [
              { href: 'https://yandex.com/maps/org/takskom/104679415573/reviews/' },
              { href: 'https://2gis.ru/barnaul/firm/70000001062814151/tab/reviews' },
              { href: 'https://2gis.ru/spb/firm/5348552838732135/tab/reviews' }
            ]
          },
          {
            title: 'Тарифы и комплектность',
            text: 'В отзывах отмечают неясные различия комплектов с КриптоПро и без него, неподходящий тип подписи и дополнительные расходы.',
            confirmedEpisodes: 4,
            sources: [
              { href: 'https://yandex.com/maps/org/takskom/104679415573/reviews/' },
              { href: 'https://2gis.ru/spb/firm/5348552838732135/tab/reviews' },
              { href: 'https://2gis.ru/perm/firm/70000001055974918/tab/reviews' }
            ]
          },
          {
            title: 'Поддержка и коммуникация',
            text: 'Встречаются жалобы на трудности получения помощи с сертификатом и носителем и необходимость повторных обращений к специалистам.',
            confirmedEpisodes: 2,
            sources: [{ href: 'https://yandex.com/maps/org/takskom/104679415573/reviews/' }]
          },
          {
            title: 'Выпуск и ожидание',
            text: 'Клиенты описывают ожидание в очереди и затянувшееся первичное оформление электронной подписи.',
            confirmedEpisodes: 2,
            sources: [{ href: 'https://yandex.com/maps/org/takskom/104679415573/reviews/' }]
          }
        ]
      },
      publicExperts: [
        {
          name: 'Сергей Жуков',
          position: 'Руководитель службы проектных и интеграционных решений · внедрение ЭПД, электронных путевых листов и мобильного подписания.',
          order: 1,
          source: { href: 'https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/ekspert-takskom-predstavil-praktiku-vnedreniya-elektronnykh-perevozochnykh-dokumentov-na-vebinare-mi/' }
        },
        {
          name: 'Ростислав Минаев',
          position: 'Ведущий специалист направления внедрения ЭПД · корпоративные интеграции, роли подписантов и сквозной обмен перевозочными документами.',
          order: 2,
          source: { href: 'https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/takskom-podelilsya-keysami-perekhoda-na-epd-na-translogistike-sanktpeterburg/' }
        },
        {
          name: 'Олег Максюта',
          position: 'Руководитель Западного дивизиона Такском · внедрение ЭПД, юридически значимый документооборот и подписание документов.',
          order: 3,
          source: { href: 'https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/takskom-rasskazal-o-gotovnosti-biznesa-k-perekhodu-na-epd-na-zasedanii-tpp-rostovskoy-oblasti/' }
        }
      ],
      analysis: 'Публичные выступления Такском посвящены ЭПД и сценариям электронного подписания. Найденные центры имеют рейтинг ≈4,6/5 по разным услугам; в исследованных отзывах о КЭП повторяются жалобы на продление и комплектацию, но распространённость проблем не установлена.'
    },
    methodologyV2: {
      "reading": [
        "3 950 ₽ — стоимость сопровождения получения или перевыпуска КЭП УЦ ФНС в Такскоме. Сам сертификат выпускается бесплатно. Токен и ПО при необходимости оплачиваются отдельно.",
        "Доступность онлайн-заявки, удалённого перевыпуска и других цифровых операций не подтверждает полностью самостоятельную покупку. Контрольная покупка Такском не проводилась."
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
          "name": "Внутренний документ «КЭП дневник покупки»",
          "links": [
            {
              "label": "Google Sheets ↗",
              "href": "https://docs.google.com/spreadsheets/d/1mQyQpnhwI7PVCHVHnA_pJ2r-7yOJ5SZf_2kloaZg1d4/edit?gid=444945529#gid=444945529"
            }
          ]
        },
        {
          "name": "Удостоверяющий центр Такском",
          "links": [
            {
              "label": "Сайт Такском ↗",
              "href": "https://taxcom.ru/centr/"
            }
          ]
        },
        {
          "name": "ФНС России — доверенные лица УЦ ФНС",
          "links": [
            {
              "label": "ФНС России ↗",
              "href": "https://www.nalog.gov.ru/rn77/related_activities/ucfns/dlucfns/"
            }
          ]
        },
        {
          "name": "Прейскуранты удостоверяющего центра Такском",
          "links": [
            {
              "label": "Прайс Такскома для Москвы и МО ↗",
              "href": "https://taxcom.ru/upload/price/price_77.pdf"
            },
            {
              "label": "Региональный прайс ↗",
              "href": "https://taxcom.ru/upload/price/price_all.pdf"
            }
          ]
        },
        {
          "name": "Корпоративные решения и МЧД Такском",
          "links": [
            {
              "label": "Корпоративные решения ↗",
              "href": "https://taxcom.ru/centr/korporativnye-resheniya-taxcom/"
            },
            {
              "label": "Управление сертификатами ↗",
              "href": "https://taxcom.ru/centr/upravlenie-elektronnymi-podpisyami/"
            },
            {
              "label": "Управление доверенностями ↗",
              "href": "https://taxcom.ru/centr/taxcom-mchd-doverennost/"
            }
          ]
        },
        {
          "name": "Выпуск, продление и мобильная ЭП",
          "links": [
            {
              "label": "Перевыпуск ЭП ↗",
              "href": "https://taxcom.ru/centr/obn-el-pdps/"
            },
            {
              "label": "КЭП ФНС без визита ↗",
              "href": "https://taxcom.ru/centr/prodlenie-ecp-fns-bez-poseshcheniya-nalogovoj/"
            },
            {
              "label": "Мобильное подписание ↗",
              "href": "https://taxcom.ru/support/etoken/"
            },
            {
              "label": "Такском-Файлер ↗",
              "href": "https://taxcom.ru/dokumentooborot/fajler/"
            }
          ]
        },
        {
          "name": "Партнёрские программы Такском",
          "links": [
            {
              "label": "Партнёры ↗",
              "href": "https://taxcom.ru/about/partners/"
            },
            {
              "label": "Реферальная программа ↗",
              "href": "https://taxcom.ru/about/partners/referal/"
            }
          ]
        },
        {
          "name": "Профессиональные мероприятия и представители",
          "links": [
            {
              "label": "ТрансЛогистика ↗",
              "href": "https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/takskom-podelilsya-keysami-perekhoda-na-epd-na-translogistike-sanktpeterburg/"
            },
            {
              "label": "Минцифры ↗",
              "href": "https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/ekspert-takskom-predstavil-praktiku-vnedreniya-elektronnykh-perevozochnykh-dokumentov-na-vebinare-mi/"
            },
            {
              "label": "ТПП Ростовской области ↗",
              "href": "https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/takskom-rasskazal-o-gotovnosti-biznesa-k-perekhodu-na-epd-na-zasedanii-tpp-rostovskoy-oblasti/"
            }
          ]
        },
        {
          "name": "Публичные отзывы Такском — примеры исследованных карточек",
          "links": [
            {
              "label": "Яндекс Карты ↗",
              "href": "https://yandex.com/maps/org/takskom/104679415573/reviews/"
            },
            {
              "label": "2ГИС, Санкт-Петербург ↗",
              "href": "https://2gis.ru/spb/firm/5348552838732135/tab/reviews"
            },
            {
              "label": "2ГИС, Пермь ↗",
              "href": "https://2gis.ru/perm/firm/70000001055974918/tab/reviews"
            }
          ]
        },
        {
          "name": "Оформление электронной подписи Такском",
          "links": [
            {
              "label": "Такском ↗",
              "href": "https://taxcom.ru/t-sign/"
            }
          ]
        },
        {
          "name": "Акции и специальные предложения Такском",
          "links": [
            {
              "label": "Такском ↗",
              "href": "https://taxcom.ru/about/promo/"
            }
          ]
        },
        {
          "name": "Такском и 1С-ЭПД",
          "links": [
            {
              "label": "Такском ↗",
              "href": "https://taxcom.ru/baza-znaniy/perevozochnye-dokumenty/novosti/takskom-predlagaet-biznesu-gotovuyu-infrastrukturu-dlya-raboty-s-epd-v-1s/"
            },
            {
              "label": "1С ↗",
              "href": "https://v8.1c.ru/static/obyazatelnye-elektronnye-perevozochnye-dokumenty-epd-s-01-09-2026/"
            }
          ]
        },
        {
          "name": "Соглашение Такском и Минцифры по «Госключу»",
          "links": [
            {
              "label": "РБК Компании ↗",
              "href": "https://companies.rbc.ru/news/uzd3ME7YRU/mintsifryi-i-takskom-dogovorilis-o-sovmestnoj-rabote/"
            },
            {
              "label": "Такском ↗",
              "href": "https://taxcom.ru/baza-znaniy/elektronnyy-dokumentooborot/novosti/gosklyuch-dlya-biznesa-mintsifry-i-takskom-dogovorilis-o-sovmestnoy-rabote/"
            }
          ]
        },
        {
          "name": "Бухгалтерская отчётность ООО «Такском»",
          "links": [
            {
              "label": "ГИР БО ФНС ↗",
              "href": "https://bo.nalog.gov.ru/organizations-card/6624212"
            }
          ]
        },
        {
          "name": "Функциональность — проверка 02.11.2026",
          "links": [
            {
              "href": "https://lk.taxcom.ru/Content/Instruct/5__aboncert_list_export__.htm",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://lk.taxcom.ru/Content/Instruct/2_1_1_4___priv_cert_________print.htm",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://taxcom.ru/support/mobilniy-fayler/",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://taxcom.ru/baza-znaniy/elektronnaya-podpis/video/takskom-upravlenie-doverennostyami/",
              "label": "Официальная документация ↗"
            }
          ]
        },
        {
          "name": "Личный кабинет и дистанционные сценарии",
          "links": [
            {
              "href": "https://taxcom.ru/upload/instructions/t-sign_rukovodstvo_polzovatelja_v1_2.pdf",
              "label": "Сценарии Такском-Ручки ↗"
            }
          ]
        }
      ]
    },
    marketPosition: [
      { label: 'Клиентская база компании', value: '2,5+ млн', note: 'за время работы; не только УЦ' },
      { label: 'Партнёрская сеть', value: '2 600 агентов', note: '2025' },
      { label: 'Выручка компании', value: '2,7 млрд ₽', note: '2025; не выручка КЭП' }
    ],
    positioning: {
      title: 'Электронные подписи для любых целей',
      summary: 'Такском связывает КЭП с отчётностью, ЭДО, МЧД и корпоративным управлением сертификатами. Широта сценариев усиливается интеграцией с 1С и отраслевыми системами.',
      value: 'Одна КЭП и сервисы управления для большинства государственных и коммерческих систем.',
      segments: ['Физлица и самозанятые', 'ИП и микробизнес', 'Малый и средний бизнес', 'Крупные распределённые компании'],
      advantages: ['Сервисы АИСТ и ТУС для корпоративного управления', 'Интеграции с 1С и ЭДО', 'Мобильный ЭДО с Рутокен 3.0 NFC', 'Развитая партнёрская и реферальная сеть'],
      proofs: ['2,5+ млн клиентов компании с 2000 года', '2 600 агентов в 2025 году', 'Отдельная реферальная программа для физлиц']
    },
    offers: [
      { name: 'КЭП для руководителя / ИП', price: '3 950 ₽', note: 'покупка и продление' },
      { name: 'ЭП для физлица', price: '2 000 ₽', note: 'с КриптоПро — 2 950 ₽' },
      { name: 'ЭП для сотрудника', price: 'от 3 000 ₽', note: 'мобильный корпоративный сценарий — 4 000 ₽' },
      { name: 'ЭП для торгов', price: '4 550–10 000 ₽' },
      { name: 'МЧД', price: '3 800 ₽', note: 'пакет из 5 доверенностей, данные 2025' },
      { name: 'АИСТ', price: 'от 30 000 ₽', note: 'управление сертификатами для штата 10–100 человек' }
    ],
    commercial: {
      pricePolicy: 'Цены едины по регионам по данным 2025 года.',
      promotion: 'Промо сочетает скидки 20% для физлиц, пакет «ЭП + МЧД» и усиленную реферальную программу с публичными ставками.',
      caveat: 'Стоимость корпоративных решений зависит от численности и состава сервиса.'
    },
    sales: {
      purchase: 'Частично подтверждено',
      payment: 'Оплата по платёжной ссылке; полностью самостоятельная покупка не подтверждена.',
      manager: 'Роль менеджера в полном первичном пути не проверена.',
      visit: 'Данных о необходимости визита недостаточно.',
      partners: '2 600 агентов, 1С-партнёры, интеграторы и продавцы кассовых решений.',
      renewal: 'Корпоративное продление предусмотрено; массовый self-service не подтверждён.',
      summary: 'Дистрибуция и реферальная механика развиты лучше, чем доказательная база по первичному self-service.'
    },
    product: {
      capabilities: ['ТУС и АИСТ для корпоративного управления', 'МЧД и API', 'Интеграции с 1С и ЭДО', 'Мобильная ЭП'],
      differentiators: ['Рутокен 3.0 NFC в мобильном «Такском-Файлере»', 'Реферальная программа с личным кабинетом', 'Сильная 1С-дистрибуция'],
      limitations: ['Дистанционный первичный выпуск без точки выдачи не подтверждён.', 'Личный кабинет владельца КЭП не подтверждён.', 'Практическая установка не проверялась.']
    },
    support: {
      channels: 'Телефон, e-mail, веб-форма, личный кабинет, офисы и форум поддержки.',
      response: 'Телефон — менее минуты; чат собирает обращение, но не отвечает сразу.',
      automation: 'Обращение из чата переводится в телефон или e-mail.',
      knowledge: 'База знаний по сертификатам и МЧД; продуктовые материалы по API.',
      limitation: 'Бесплатная настройка рабочего места для торгов не предоставляется.'
    },
    reputation: { rating: '4,2–4,8', note: 'московские офисы; по другим точкам различается', topics: 'Задержки до 2–3 недель, возвраты для физлиц, очереди и переадресация между сотрудниками.' },
    conclusions: [
      { title: 'Сила — в каналах и корпоративном контуре', fact: '2 600 агентов, 1С-интеграции, АИСТ, ТУС и реферальная программа.', meaning: 'Такском создаёт охват через дистрибуцию и управление жизненным циклом, а не только через витрину КЭП.' },
      { title: 'Self-service пока не доказан', fact: 'Есть онлайн-оформление и платёжная ссылка, но контрольной покупки нет.', meaning: 'Не стоит считать Такском полностью онлайн-конкурентом без проверки первичного сценария.' }
    ]
  },

  roseltorg: {
    slug: 'roseltorg',
    shortName: 'Росэлторг',
    showInMenu: false,
    brandName: 'УЦ «Росэлторг»',
    checkedAt,
    profile: [
      { label: 'Юридическое лицо', value: 'АО «ЕЭТП»' },
      { label: 'ИНН', value: '7707704692' },
      { label: 'Сайт', value: 'roseltorg.ru/uc', href: 'https://www.roseltorg.ru/uc' },
      { label: 'Доверенное лицо УЦ ФНС', value: 'Да, до 31.12.2026' }
    ],
    marketPosition: [
      { label: 'Клиенты площадки', value: '1,1+ млн', note: 'не только клиенты УЦ' },
      { label: 'Заказчики', value: '420+ тыс.', note: 'экосистема Росэлторга' },
      { label: 'Участники торгов', value: '680+ тыс.', note: 'экосистема Росэлторга' },
      { label: 'Выручка компании', value: '4,6 млрд ₽', note: '2025; не выручка КЭП' }
    ],
    positioning: {
      title: 'Универсальная КЭП с ядром под торги',
      summary: 'Росэлторг использует близость к федеральной торговой площадке: подпись адаптирована для закупок и имущественных торгов, но остаётся универсальной для отчётности, ЭДО и госпорталов.',
      value: 'КЭП от доверенного лица ФНС для торгов и других юридически значимых задач с быстрым выпуском и широкой инфраструктурой.',
      segments: ['Участники государственных и коммерческих закупок', 'Юридические лица и ИП', 'Сотрудники организаций', 'Физлица и самозанятые'],
      advantages: ['Доверенное лицо УЦ ФНС', 'Специализация на торгах и имуществе', '80+ точек выдачи и доставка в 300+ городов', 'Корпоративный УЦ и управление МЧД'],
      proofs: ['1,1+ млн клиентов площадки', '420+ тыс. заказчиков', '680+ тыс. участников торгов']
    },
    offers: [
      { name: 'МЧД', price: '1 000 ₽ / шт.', note: '10 — 5 000 ₽; 30 — 13 500 ₽, данные 2025' },
      { name: 'Безлимит МЧД', price: '45 000 ₽', note: 'данные 2025' },
      { name: 'КриптоПро CSP', price: '1 500 ₽', note: 'для юрлиц, данные 2025' },
      { name: 'КриптоПро для физлиц', price: '1 290–1 500 ₽', note: 'встроенная или отдельная лицензия' },
      { name: 'Корпоративный УЦ', price: 'По запросу' },
      { name: 'КЭП для имущественных торгов', price: 'По запросу', note: 'комплект: сертификат, КриптоПро и токен' }
    ],
    commercial: {
      pricePolicy: 'Цены заявлены едиными по регионам по данным 2025 года.',
      promotion: 'Спецпредложения строятся вокруг срока действия, комплектов и кросс-продаж с сервисами площадки.',
      caveat: 'Публичная цена базовой КЭП на сайте УЦ не раскрыта; партнёрские цены нельзя считать единым прайсом.'
    },
    sales: {
      purchase: 'Частично / условно',
      payment: 'Для КЭП подтверждён безналичный счёт; карта и СБП подтверждены для других сервисов площадки.',
      manager: 'Роль менеджера в первичном пути не проверена.',
      visit: 'Без действующей КЭП требуется точка выдачи.',
      partners: 'Агенты и точки выдачи; доход до 35% с продажи.',
      renewal: 'Онлайн при наличии действующей КЭП.',
      summary: 'Удалённый путь зависит от уже имеющейся КЭП; для нового клиента инфраструктура выдачи остаётся ключевой.'
    },
    journey: ['Контрольная закупка не проводилась.', 'При наличии действующей КЭП заявлен удалённый выпуск новой подписи примерно за час.', 'Без действующей КЭП клиенту нужна точка выдачи.'],
    product: {
      capabilities: ['Корпоративный УЦ', 'Управление МЧД', 'API', 'Мобильная ЭП', 'Интеграция с ЕЭТП и ЭДО «Росинвойс»'],
      differentiators: ['Глубокая специализация на электронных торгах', 'Комплект для покупки имущества', 'Клиентская база федеральной торговой площадки'],
      limitations: ['Первичный дистанционный выпуск доступен только при действующей КЭП.', 'Оплата картой или СБП именно для КЭП не подтверждена.', 'Фактический клиентский путь не проверялся.']
    },
    support: {
      channels: 'Контакт-центр, веб-центр поддержки, e-mail и Telegram-бот 24/7.',
      response: 'Сопоставимое время ответа не зафиксировано.',
      automation: 'Telegram-бот подбирает тип ЭП и точку выдачи и переводит в поддержку.',
      knowledge: 'База знаний, FAQ и пошаговые инструкции; заявлены API сертификатов и МЧД.',
      limitation: 'Полнота публичной API-документации не оценивалась.'
    },
    reputation: { rating: '4,4–5,0', note: 'зависит от города и числа отзывов', topics: 'Платные опции, сложность отмены, расхождение обещанного и фактического срока, техническая настройка.' },
    conclusions: [
      { title: 'Нишевая сила — торги и имущество', fact: 'КЭП связана с ЕЭТП, закупками и специальным имущественным комплектом.', meaning: 'Росэлторг особенно опасен в сегменте, где подпись покупают одновременно с доступом к торговому сценарию.' },
      { title: 'Онлайн зависит от действующей КЭП', fact: 'Удалённый выпуск и продление подтверждены только при наличии действующей подписи.', meaning: 'Для первичного клиента конкуренция по-прежнему идёт через точки выдачи и сопровождение.' }
    ]
  },

  itcom: {
    slug: 'itcom',
    shortName: 'ITCom',
    showInMenu: false,
    brandName: 'УЦ ITCom',
    checkedAt,
    profile: [
      { label: 'Юридическое лицо', value: 'ООО «АЙТИКОМ»' },
      { label: 'ИНН', value: '7714407563' },
      { label: 'Сайт', value: 'uc-itcom.ru', href: 'https://uc-itcom.ru/' },
      { label: 'Статус в материалах', value: 'Используется формулировка «доверенное лицо ФНС»' }
    ],
    marketPosition: [
      { label: 'Клиентская база', value: '1+ млн', note: 'публичная формулировка компании' },
      { label: 'Компании с КЭП ITCom', value: '673 тыс.', note: 'формулировка источника' },
      { label: 'Партнёрская сеть', value: '2 000+', note: 'по России' },
      { label: 'Выручка компании', value: '393,8 млн ₽', note: '2025; не выручка КЭП' }
    ],
    positioning: {
      title: 'Электронная подпись для любых задач',
      summary: 'ITCom соединяет КЭП, МЧД, API, ЭДО и СКЗИ в корпоративном кабинете и активно упаковывает отраслевые сценарии — от торгов и отчётности до таможни и маркировки.',
      value: 'Быстрый выпуск и широкий набор сценариев с корпоративным управлением и партнёрской доставкой.',
      segments: ['Руководители и ИП', 'Сотрудники организаций', 'Физлица и самозанятые', 'Корпоративные и государственные заказчики'],
      advantages: ['2000+ партнёров', 'Корпоративный кабинет и API', 'Широкая отраслевая упаковка', 'Заявленный выпуск онлайн за 15 минут'],
      proofs: ['Более 1 млн клиентов', '673 тыс. компаний используют КЭП ITCom', 'Партнёрское вознаграждение до 90%']
    },
    offers: [
      { name: 'КЭП для руководителя / ИП', price: 'от 7 000 ₽', note: 'расширенный комплект — 10 800 ₽' },
      { name: 'ЭП для физлица', price: 'от 3 000 ₽', note: 'максимальный комплект — 9 800 ₽' },
      { name: 'ЭП для сотрудника', price: '4 000 ₽', note: 'в КП — 3 650 ₽ с КриптоПро' },
      { name: 'ЭП для торгов', price: '4 000 ₽' },
      { name: 'МЧД', price: '3 600 ₽ / шт.', note: 'безлимит на год — 30 000 ₽' },
      { name: 'КриптоПро CSP', price: '3 000–3 700 ₽' }
    ],
    commercial: {
      pricePolicy: 'Комплекты различаются по настройке, КриптоПро и носителю.',
      promotion: 'Используются партнёрские скидки до 50%, реферальный промокод 20% и бонус 500 ₽ рекомендующему, а также сезонные и пакетные акции.',
      caveat: 'Цена в контрольном коммерческом предложении отличалась от витрины.'
    },
    sales: {
      purchase: 'Только заявка / частично онлайн',
      payment: 'Источники расходятся: заявлены карты, в контрольном пути — постоплата по счёту.',
      manager: 'Менеджер создаёт корпоративный кабинет и ведёт выпуск.',
      visit: 'Идентификация в партнёрском офисе заняла около 12 минут.',
      partners: '2000+ партнёров; ЭТП, ЭДО, СКЗИ, облака и региональные центры.',
      renewal: 'Онлайн-продление заявлено, но сквозной сценарий не проверен.',
      summary: 'Широкая витрина и агрессивная партнёрская модель контрастируют с высокой операционной сложностью контрольной покупки.'
    },
    journey: [
      'Менеджер перезвонил примерно через 1,5 часа.',
      'Создание корпоративного кабинета заняло около недели и потребовало напоминаний.',
      'Форма вернула ошибки паспорта и ИНН; дополнительно запросили скан ИНН и фото с заявлением.',
      'После исправления маршрута идентификация в партнёрском офисе заняла около 12 минут.',
      'После визита снова возникла ошибка ИНН; выпуск потребовал повторных обращений в поддержку.',
      'Цена в КП — 3 650 ₽ против 4 000 ₽ на сайте; применяется постоплата.'
    ],
    product: {
      capabilities: ['Корпоративный кабинет', 'КЦР, МЧД и API', 'Мобильная ЭП', 'Интеграции с ЭОС/ЭДО и 1С'],
      differentiators: ['Отдельный кабинет управления сертификатами', 'Широкая отраслевая продуктовая матрица', 'Высокая партнёрская маржа'],
      limitations: ['Создание кабинета заняло около недели.', 'Ошибки выбора процесса и данных требовали поддержки.', 'Дистанционный сквозной выпуск не подтверждён контрольной покупкой.', 'Источники расходятся по онлайн-оплате.']
    },
    support: {
      channels: 'Горячая линия 12/7, Telegram, WhatsApp и чат в корпоративном кабинете.',
      response: 'Чат — 3 минуты; телефон — 1 минута.',
      automation: 'Автоответы в чате и телефонный робот-маршрутизатор.',
      knowledge: 'Help-материалы, инструкции по МЧД и корпоративный кабинет с API.',
      limitation: 'Настройка рабочего места — платная; в контрольном пути были сорваны обещанные звонки.'
    },
    reputation: { rating: '4,3–4,7', note: '2GIS и Яндекс; отдельные площадки нерепрезентативны', topics: 'Задержки, скрытые доплаты за ПО, неудобство точек и медленная обработка оплаты или обращений.' },
    conclusions: [
      { title: 'Агрессивная дистрибуция и упаковка', fact: '2000+ партнёров, вознаграждение до 90%, реферальные скидки и много отраслевых сценариев.', meaning: 'ITCom конкурирует охватом, ценовыми механиками и способностью быстро упаковывать нишевые кейсы.' },
      { title: 'Клиентский путь — явная уязвимость', fact: 'Неделя на кабинет, ошибки данных и повторные обращения в поддержку.', meaning: 'Упрощение и прозрачность выпуска могут быть сильным контраргументом против ITCom.' }
    ]
  },

  astral: {
    slug: 'astral',
    shortName: 'Калуга Астрал',
    eventsName: 'Калуги Астрал',
    brandName: 'УЦ «Калуга Астрал»',
    checkedAt,
    logo: { src: './src/assets/competitors/astral.png', alt: 'Логотип Калуги Астрал', variant: 'full' },
    hero: {
      eyebrow: 'ПРОФИЛЬ КОНКУРЕНТА',
      summary: 'Экосистемный УЦ с широкой партнерской дистрибуцией и корпоративным контуром для массового выпуска и интеграции электронной подписи.'
    },
    profile: [
      { label: 'Юридическое лицо', value: 'АО «КАЛУГА АСТРАЛ»' },
      { label: 'ИНН', value: '4029017981' },
      { label: 'Сайт', value: 'astral.ru', href: 'https://astral.ru/' },
      { label: 'Доверенное лицо УЦ ФНС', value: 'Не является доверенным лицом УЦ ФНС', source: 'https://www.nalog.gov.ru/rn77/related_activities/ucfns/dlucfns/' }
    ],
    marketComparison: {
      mode: 'scale-only',
      scale: [
        {
          label: 'Клиентская база',
          value: '>1,3 млн',
          note: '2026 · все клиенты экосистемы',
          infoEmbedded: {
            before: 'Показатель относится ко всей экосистеме ГК «Астрал» и не равен числу клиентов УЦ «Калуга Астрал». Методика подсчета не раскрыта. Данные с ',
            linkText: 'официального сайта ГК «Астрал»',
            after: '.',
            source: { href: 'https://astral.ru/' }
          }
        },
        {
          label: 'Выручка компании',
          value: '1,176 млрд ₽',
          note: '2025 · АО «Калуга Астрал»',
          infoEmbedded: {
            before: 'Выручка АО «Калуга Астрал» за 2025 год по данным бухгалтерской отчетности. Показатель относится ко всей деятельности юридического лица и не является выручкой направления КЭП. Данные ',
            linkText: 'ГИР БО ФНС России',
            after: '.',
            source: { href: 'https://bo.nalog.gov.ru/organizations-card/5757619' }
          }
        },
        {
          label: 'Сеть выдачи',
          value: '2 300+',
          note: 'точек идентификации по стране',
          info: 'Астрал публикует показатель 2 300+ точек идентификации — мест, где заявитель может пройти очную идентификацию при оформлении электронной подписи. Это показатель инфраструктуры идентификации, а не отдельно подтверждённое количество пунктов непосредственной выдачи сертификатов или носителей.',
          source: astralCertificateSource
        }
      ]
    },
    events: [
      {
        date: 'МАР 2026',
        tags: ['НОВЫЙ СЦЕНАРИЙ'],
        title: 'КЭП для физлиц можно получить без визита в УЦ',
        summary: '«Калуга Астрал» перевела первичный выпуск КЭП для физлиц в дистанционный сценарий: идентификация проходит через Госключ, а сертификат выпускает УЦ без посещения офиса.',
        details: 'В «Астрал Подписи» физлицо проходит удалённую идентификацию через Госключ и получает КЭП без посещения офиса УЦ. В 1С-ЭТП аналогичный механизм используется для подписания заявительных документов КЭП Госключа, поэтому первичный выпуск может проходить дистанционно и через партнёрский канал.',
        caveat: 'Сценарий в «Астрал Подписи» подтверждён для физлиц. Госключ используется для идентификации и подписания заявления, а сертификат выпускает УЦ «Калуга Астрал».',
        whyItMatters: 'Из клиентского пути убирается обязательный визит в точку идентификации. Это расширяет географическую доступность КЭП и снижает зависимость первичного выпуска от физической сети УЦ.',
        sources: [
          { shortLabel: 'CNews', label: 'CNews — дистанционный выпуск КЭП через Госключ', href: 'https://www.cnews.ru/news/line/2026-03-26_kep_bez_vizita_v_uts_kaluga' },
          { shortLabel: '1С', label: '1С-ЭТП — удаленный выпуск КЭП с Госключом', href: 'https://1c.ru/news/info.jsp?id=34183' }
        ]
      },
      {
        date: 'ДЕК 2025',
        tags: ['ПАРТНЕРСТВО'],
        title: 'ATI.SU встроил ЭТрН от Астрала',
        titleInfo: {
          term: 'ATI.SU',
          ariaLabel: 'Что такое ATI.SU',
          text: 'ATI.SU — логистическая платформа для участников рынка грузоперевозок: объединяет грузоотправителей, перевозчиков и экспедиторов и автоматизирует этапы перевозки.',
          source: { label: 'О платформе ATI.SU ↗', href: 'https://about.ati.su/' }
        },
        summary: 'Пользователи ATI.SU могут создавать, отправлять и подписывать УКЭП электронные транспортные накладные внутри логистической платформы без перехода во внешнюю систему.',
        details: 'Сервис ЭТрН реализован на базе Астрал.Платформы и встроен в «АТИ-Доки». Перевозчики, грузоотправители и экспедиторы создают, отправляют и подписывают документы УКЭП непосредственно в интерфейсе ATI.SU; обмен данными и регистрация документов обеспечиваются инфраструктурой Астрала.',
        caveat: 'Кейс подтверждает использование инфраструктуры Астрала для ЭТрН и УКЭП внутри ATI.SU, но не означает, что все используемые пользователями УКЭП выпущены именно УЦ «Калуга Астрал».',
        whyItMatters: 'Астрал становится частью ежедневного отраслевого процесса, а не только точкой получения электронной подписи. Интеграция расширяет партнёрский канал применения ЭП и повышает глубину встраивания инфраструктуры Астрала в процессы перевозчиков.',
        sources: [
          { shortLabel: 'Астрал.Платформа', label: 'Астрал.Платформа — кейс ATI.SU', href: 'https://platform.astral.ru/cases/12-12-2025-ati-su-%D0%B8-%D0%B3%D0%BA--%D0%BA%D0%B0%D0%BB%D1%83%D0%B3%D0%B0-%D0%B0%D1%81%D1%82%D1%80%D0%B0%D0%BB--%D0%BE%D0%B1%D0%B5%D1%81%D0%BF%D0%B5%D1%87%D0%B8%D0%B2%D0%B0%D1%8E%D1%82-%D0%B1%D0%B5%D1%81%D0%BF%D0%B5%D1%80%D0%B5%D0%B1%D0%BE%D0%B9%D0%BD%D1%83%D1%8E-%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D1%83-%D1%81%D0%B8%D1%81%D1%82%D0%B5%D0%BC%D1%8B-%D1%8D%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%BD%D0%BD%D1%8B%D1%85-%D1%82%D1%80%D0%B0%D0%BD%D1%81%D0%BF%D0%BE%D1%80%D1%82%D0%BD%D1%8B%D1%85-%D0%BD%D0%B0%D0%BA%D0%BB%D0%B0%D0%B4%D0%BD%D1%8B%D1%85' }
        ]
      }
    ],
    positioningV2: {
      positioning: {
        text: '«Калуга Астрал» — аккредитованный УЦ с широкой сетью идентификации, онлайн-сценариями оформления и продления КЭП и корпоративными решениями для массового выпуска электронных подписей.',
        sources: [{ href: 'https://astral.ru/products/astral-et/' }, { href: 'https://astral.ru/products/kcr/' }]
      },
      value: {
        text: 'Электронная подпись под задачи клиента — с возможностью оформления и продления без посещения УЦ при наличии действующей КЭП или КЭП Госключа.',
        source: { href: 'https://astral.ru/products/astral-et/' },
        differentiation: 'Астрал объединяет массовую продажу КЭП с корпоративными решениями для выпуска, управления сертификатами и интеграции ЭП в системы компаний.',
        differentiationSources: [{ href: 'https://astral.ru/products/astral-et/' }, { href: 'https://astral.ru/products/kcr/' }, { href: 'https://platform.astral.ru/service/signingDocuments' }]
      },
      segments: [
        { title: 'Физлица и самозанятые', text: 'КЭП для личных юридически значимых задач. Отдельное предложение для самозанятых не выделено.', source: { href: 'https://astral.ru/products/astral-et/' } },
        { title: 'Руководители организаций и ИП', text: 'КЭП ФНС через УЦ «Основание» (доверенное лицо ФНС). Астрал сопровождает оформление и предлагает удалённый перевыпуск.', sourceNote: 'На официальной странице услуги доверенным лицом УЦ ФНС указан АО «Аналитический центр»; выпуск КЭП ФНС не приписывается непосредственно УЦ «Калуга Астрал».', source: { href: 'https://astral.ru/products/kep-v-fns/' } },
        { title: 'Сотрудники организаций', text: 'КЭП физлица для работы от имени организации с использованием МЧД.', source: { href: 'https://astral.ru/products/astral-et/' } },
        { title: 'Организации с массовым выпуском', text: 'КЦР для массового выпуска ЭП сотрудникам и централизованного управления сертификатами.', source: { href: 'https://astral.ru/products/kcr/' } }
      ],
      scenarios: [
        { title: 'Торги и электронные площадки', text: 'КЭП отдельно продвигается для электронных торгов: специализированные тарифы, подбор решения под торговую площадку и линейка 1С-ЭТП.', sources: [{ href: 'https://astral.ru/products/astral-et/' }, { href: 'https://astral.ru/products/1c-etp/' }] },
        { title: 'ЕГАИС', text: 'Отдельный тариф электронной подписи для работы с ЕГАИС и информационными системами алкогольного рынка.', source: { href: 'https://astral.ru/products/astral-et/' } },
        { title: 'Врачи и медработники', text: 'Специализированный тариф «Для врачей» для профессиональных задач медицинских работников.', source: { href: 'https://astral.ru/products/astral-et/' } }
      ],
      advantages: [
        { title: 'Выпуск и продление онлайн', text: 'Заявление можно заполнить в личном кабинете и подписать действующей КЭП или КЭП Госключа без посещения центра идентификации.', source: { href: 'https://astral.ru/products/astral-et/' } },
        { title: 'Автонастройка рабочего места', text: '«Астрал Помощник» автоматически настраивает рабочее место для работы с электронной подписью.', source: { href: 'https://astral.ru/products/astral-et/' } },
        { title: 'Круглосуточная техническая поддержка', text: 'Консультации по работе сервиса, выбору тарифа и установке электронной подписи.', source: { href: 'https://astral.ru/products/astral-et/' } },
        { title: 'Работа с различными СКЗИ', text: 'Поддержка ViPNet CSP, КриптоПро CSP и совместимых решений на базе JaCarta и Рутокен.', source: { href: 'https://astral.ru/products/astral-et/' } }
      ],
      trust: [
        { value: '23 года', label: 'на рынке электронных подписей', source: { href: 'https://astral.ru/products/astral-et/' } },
        { value: '140 тыс.', label: 'КЭП выпущено в 2025 году', source: { href: 'https://astral.ru/products/astral-et/' } },
        { value: '2 300+', label: 'точек идентификации по стране', info: 'Астрал указывает количество точек идентификации по стране. Это не означает такое же количество собственных филиалов или точек фактического выпуска КЭП.', source: { href: 'https://astral.ru/products/astral-et/' } },
        { value: 'ТОП-16', label: 'УЦ России', info: 'Астрал публикует показатель «ТОП-16 УЦ России» без указания рейтинга, периода, базы сравнения и методики. Это заявление конкурента, а не расчёт позиции в Radar.', source: { href: 'https://astral.ru/products/astral-et/' } }
      ]
    },
    productsV2: {
      "baseNote": "Цены сверены по актуальным официальным витринам Астрала.",
      "baseOffers": [
        {
          "role": "Руководитель / ИП",
          "comparisonId": "kep-leader",
          "region": null,
          "regionStatus": "unspecified",
          "priceInfo": {
            "text": "Регион цены не указан.",
            "source": {
              "label": "КЭП ФНС в Астрале ↗",
              "href": "https://astral.ru/products/kep-v-fns/"
            }
          },
          "baseTariffId": "initial",
          "priceSource": {
            "label": "КЭП ФНС в Астрале ↗",
            "href": "https://astral.ru/products/kep-v-fns/"
          },
          "priceCheckedAt": "октябрь 2026",
          "price": "2 400 ₽",
          "meta": "2 варианта",
          "detailLabel": "Вариант",
          "tariffs": [
            {
              "name": "Получение КЭП УЦ ФНС",
              "tariffId": "initial",
              "price": "2 400 ₽",
              "includes": [
                "Сопровождение получения КЭП УЦ ФНС через доверенное лицо",
                "срок 15 месяцев"
              ]
            },
            {
              "name": "Удалённый перевыпуск КЭП УЦ ФНС",
              "price": "от 3 500 ₽",
              "includes": [
                "Дистанционный перевыпуск действующего сертификата"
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
            "text": "2 900 ₽ — цена карточки тарифа «Базис». В общем подборщике на этой странице КЭП физлица указана от 3 600 ₽ в год. Итоговая стоимость зависит от выбранного предложения. Регион цены не указан.",
            "source": {
              "label": "Тарифы Астрала ↗",
              "href": "https://astral.ru/products/astral-et/"
            }
          },
          "price": "2 900 ₽",
          "meta": "базовая цена",
          "priceSource": {
            "label": "Тарифы Астрала ↗",
            "href": "https://astral.ru/products/astral-et/"
          },
          "priceCheckedAt": "01.12.2026"
        },
        {
          "role": "Физлицо",
          "comparisonId": "kep-person",
          "region": null,
          "regionStatus": "unspecified",
          "priceInfo": {
            "text": "2 900 ₽ — цена карточки тарифа «Базис». В общем подборщике на этой странице КЭП физлица указана от 3 600 ₽ в год. Итоговая стоимость зависит от выбранного предложения. Регион цены не указан.",
            "source": {
              "label": "Тарифы Астрала ↗",
              "href": "https://astral.ru/products/astral-et/"
            }
          },
          "baseTariffId": "initial",
          "priceSource": {
            "label": "Тарифы Астрала ↗",
            "href": "https://astral.ru/products/astral-et/"
          },
          "priceCheckedAt": "01.12.2026",
          "price": "2 900 ₽",
          "meta": "Базис · 4 тарифа",
          "detailLabel": "Тариф",
          "tariffs": [
            {
              "name": "Для врачей",
              "price": "1 500 ₽",
              "includes": [
                "Специализированное предложение для медицинских работников"
              ]
            },
            {
              "name": "Базис",
              "tariffId": "initial",
              "price": "2 900 ₽",
              "includes": [
                "Базовая КЭП для электронных документов и цифровых сервисов"
              ]
            },
            {
              "name": "ЕГАИС",
              "price": "2 900 ₽",
              "includes": [
                "Специализированный сценарий работы с ЕГАИС"
              ]
            },
            {
              "name": "Универсальный",
              "price": "6 000 ₽",
              "includes": [
                "Расширенные сценарии применения, включая участие в торгах"
              ]
            }
          ]
        }
      ],
      "otherOffers": [
        {
          "title": "1С-ЭТП",
          "price": "Стоимость: 2 500–6 000 ₽",
          "description": "Отдельная линейка КЭП в контуре 1С для электронных документов, госпорталов, ЕГАИС и участия в торгах.",
          "meta": "3 тарифа",
          "detailLabel": "Тариф",
          "tariffs": [
            {
              "name": "Базис",
              "price": "2 500 ₽",
              "includes": [
                "Базовый сценарий использования КЭП"
              ]
            },
            {
              "name": "ЕГАИС",
              "price": "2 500 ₽",
              "includes": [
                "Работа с ЕГАИС"
              ]
            },
            {
              "name": "Универсальный",
              "price": "6 000 ₽",
              "includes": [
                "Расширенный сценарий, включая участие в торгах"
              ]
            }
          ]
        },
        {
          "title": "Астрал Доверенность",
          "comparisonId": "mchd",
          "region": "Москва",
          "regionStatus": "moscow",
          "priceInfo": {
            "text": "Цена для Москвы.",
            "source": {
              "label": "Тарифы МЧД Астрала ↗",
              "href": "https://astral.ru/products/astral-doverennost/"
            }
          },
          "priceSource": {
            "label": "Тарифы МЧД Астрала ↗",
            "href": "https://astral.ru/products/astral-doverennost/"
          },
          "priceCheckedAt": "30.10.2026",
          "price": "Стоимость: от 1 690 ₽",
          "description": "Самостоятельный сервис для создания, регистрации и управления машиночитаемыми доверенностями — от одной МЧД до годовых и безлимитных пакетов.",
          "meta": "4 пакета",
          "detailLabel": "Пакет",
          "tariffs": [
            {
              "name": "1 МЧД",
              "comparisonId": "mchd-1",
              "price": "1 690 ₽",
              "includes": [
                "Создание и выпуск одной МЧД специалистами сервиса"
              ]
            },
            {
              "name": "Базовый",
              "comparisonId": "mchd-5",
              "price": "4 000 ₽",
              "comparisonTerm": "1 год",
              "includes": [
                "До 5 МЧД от одной организации",
                "1 год"
              ]
            },
            {
              "name": "Расширенный",
              "price": "10 500 ₽",
              "includes": [
                "Расширенный годовой пакет"
              ]
            },
            {
              "name": "Премиальный",
              "comparisonId": "mchd-unlimited",
              "price": "от 44 000 ₽",
              "comparisonTerm": "1 год",
              "includes": [
                "Безлимитный выпуск МЧД от разных организаций",
                "1 год"
              ]
            }
          ]
        },
        {
          "title": "Корпоративный центр регистрации",
          "price": "Стоимость: 35 000 ₽ в год",
          "description": "Самостоятельный массовый выпуск ЭП сотрудникам и централизованное управление сертификатами в одном кабинете. Стоимость сертификатов рассчитывается отдельно."
        }
      ],
      "addonsTitle": "СКЗИ и носители",
      "addonsPriceInfo": {
        "text": "Регион цены не указан."
      },
      "addonsPositionInfo": {
        "before": "Регион цены не указан. CSP — ",
        "linkText": "Тарифы CSP",
        "source": {
          "href": "https://astral.ru/products/cryptopro/"
        },
        "after": ";",
        "extraSources": [
          {
            "text": "Lite и ЭЦП 3.0",
            "href": "https://astral.ru/products/astral-et/",
            "after": ";"
          },
          {
            "text": "NFC",
            "href": "https://astral.ru/products/rutoken-etsp-3-0/",
            "after": "."
          }
        ]
      },
      "addons": [
        {
          "region": null,
          "regionStatus": "unspecified",
          "title": "Рутокен Lite",
          "comparisonId": "rutoken-lite",
          "price": "2 450 ₽",
          "condition": "Базовый защищённый USB-носитель для хранения ключа электронной подписи",
          "source": {
            "label": "Тарифы Астрала ↗",
            "href": "https://astral.ru/products/astral-et/"
          },
          "checkedAt": "02.12.2026"
        },
        {
          "region": null,
          "regionStatus": "unspecified",
          "title": "Рутокен ЭЦП 3.0",
          "comparisonId": "rutoken-ecp3",
          "price": "3 200 ₽",
          "condition": "Криптотокен со встроенной криптографией: ключ создаётся и хранится внутри устройства",
          "source": {
            "label": "Тарифы Астрала ↗",
            "href": "https://astral.ru/products/astral-et/"
          },
          "checkedAt": "октябрь 2026"
        },
        {
          "region": null,
          "regionStatus": "unspecified",
          "title": "Рутокен ЭЦП 3.0 NFC 3100",
          "comparisonId": "rutoken-ecp3-nfc",
          "price": "4 000 ₽",
          "condition": "NFC-носитель, сертификат ФСБ",
          "source": {
            "label": "Страница Рутокен ЭЦП 3.0 ↗",
            "href": "https://astral.ru/products/rutoken-etsp-3-0/"
          },
          "checkedAt": "октябрь 2026"
        },
        {
          "region": null,
          "regionStatus": "unspecified",
          "title": "JaCarta-2 SE",
          "price": "2 350 ₽",
          "condition": "Защищённый носитель со встроенной криптографией; применяется в том числе для специализированных сценариев, включая ЕГАИС"
        },
        {
          "region": null,
          "regionStatus": "unspecified",
          "title": "КриптоПро CSP 5.0, встроенная лицензия",
          "price": "1 000 ₽",
          "condition": "Лицензия связана с сертификатом и позволяет работать с КЭП без отдельной лицензии КриптоПро для конкретного рабочего места"
        },
        {
          "region": null,
          "regionStatus": "unspecified",
          "title": "КриптоПро CSP 5.0, годовая лицензия",
          "comparisonId": "csp-annual",
          "price": "2 500 ₽",
          "condition": "Отдельная лицензия на 12 месяцев, одно рабочее место, любое количество сертификатов",
          "source": {
            "label": "Страница КриптоПро CSP 5.0 ↗",
            "href": "https://astral.ru/products/cryptopro/"
          },
          "checkedAt": "октябрь 2026"
        },
        {
          "region": null,
          "regionStatus": "unspecified",
          "title": "КриптоПро CSP 5.0, бессрочная лицензия",
          "price": "4 700 ₽",
          "condition": "Отдельная бессрочная лицензия, одно рабочее место, любое количество сертификатов",
          "source": {
            "label": "Страница КриптоПро CSP 5.0 ↗",
            "href": "https://astral.ru/products/cryptopro/"
          }
        }
      ],
      "promotionsEmptyNote": "На дату среза публичные акции и специальные предложения по КЭП на официальных ресурсах Астрала не найдены.",
      "analysis": "Астрал сочетает розничную КЭП с отдельными продуктовыми контурами для 1С, МЧД и корпоративного выпуска. Для организаций предложение масштабируется от отдельного сертификата к централизованному управлению выпуском и полномочиями."
    },
    salesV2: {
      purchaseModel: [
        {
          label: 'Первичный выпуск',
          value: 'Гибридный',
          note: 'Заявка начинается онлайн; в стандартном сценарии оформление сопровождает представитель. Для физлиц подтверждён дистанционный первичный выпуск без посещения центра идентификации с использованием Госключа или действующей КЭП.'
        },
        {
          label: 'Продление',
          value: 'Онлайн',
          note: 'Доступно безбумажное продление через личный кабинет. Заявление подписывается действующей КЭП или Госключом; услуга безбумажного продления — 1 250 ₽.'
        },
        {
          label: 'Оплата',
          value: 'По счету',
          note: 'В опубликованном стандартном сценарии счет выставляет представитель. Актуальное публичное подтверждение оплаты картой или через СБП для покупки КЭП не найдено.'
        }
      ],
      channels: ['Прямые продажи', '1С-ЭТП / канал 1С', 'Партнерский канал'],
      partnerModel: {
        label: 'Партнерская модель',
        value: 'Центры продаж · дистрибьюторы 1С',
        note: 'Партнеры могут обрабатывать заявки и проводить идентификацию клиентов через Web-Регистратор. Актуальная публичная ставка вознаграждения не подтверждена.'
      },
      analysis: 'Астрал сочетает сопровождаемую продажу через представителей и партнерскую сеть с дистанционными сценариями для части клиентов. Канал 1С расширяет дистрибуцию, а онлайн-продление снижает зависимость повторной покупки от очного визита.'
    },
    journeyV2: {
      researchContext: {
        scenario: 'Предпокупочная консультация',
        period: 'апрель 2026',
        status: 'Контрольная покупка не проводилась',
        statusLabel: 'Путь не проверен',
        statusTone: 'unverified',
        source: 'Копия КЭП дневник покупки 1 стр(4).xlsx'
      },
      journeyStages: []
    },
    functionalityV2: {
      "user": {
        "personalAccount": {
          "status": "available",
          "description": "Обычный кабинет Астрал Подписи: оформление заявления, получение, установка и проверка сертификата, онлайн-продление при выполнении условий. Для отзыва инструкция предусматривает заявление в обслуживающую организацию или по электронной почте. Функции администратора КЦР сюда не относятся.",
          "sources": [
            {
              "href": "https://astral.ru/help/astral-podpis/",
              "label": "Личный кабинет Астрал Подписи ↗"
            },
            {
              "href": "https://astral.ru/products/astral-et/",
              "label": "Онлайн-выпуск и продление ↗"
            }
          ],
          "comparisonNote": "Заявление, получение и проверка сертификата; онлайн-продление с условиями.",
          "checkedAt": "2026-11-02",
          "scope": "standard-client-without-corporate-solution"
        },
        "remoteScenarios": {
          "status": "conditional",
          "description": "Физлица могут оформить КЭП без визита с действующей КЭП или КЭП Госключа. Для первичного клиента без такой подписи дистанционный выпуск не подтверждён.",
          "sources": [
            {
              "href": "https://astral.ru/products/astral-et/"
            }
          ],
          "comparisonNote": "Физлица: выпуск и продление по действующей КЭП либо КЭП Госключа."
        },
        "mobileSignature": {
          "status": "unconfirmed",
          "description": "Мобильная КЭП собственного УЦ без токена и конкретная NFC-интеграция не подтверждены. Продажа NFC-носителя не доказывает интеграцию приложения. Астрал отдельно описывает мобильную УНЭП, которую нельзя смешивать с КЭП.",
          "sources": [
            {
              "href": "https://astral.ru/products/rutoken-etsp-3-0/",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://platform.astral.ru/news",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Мобильная КЭП собственного УЦ без токена и конкретная NFC-интеграция не подтверждены. Продажа NFC-носителя не доказывает интеграцию приложения. Астрал отдельно описывает мобильную УНЭП, которую нельзя смешивать с КЭП.",
          "checkedAt": "2026-11-02"
        },
        "mobileWithoutToken": {
          "description": "КЭП без токена не установлена; мобильная УНЭП — отдельный сценарий.",
          "comparisonNote": "КЭП без токена не установлена; мобильная УНЭП — отдельный сценарий.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://platform.astral.ru/news",
              "label": "Официальная документация ↗"
            }
          ],
          "status": "unconfirmed",
          "solutionName": ""
        },
        "nfc": {
          "description": "Носитель продаётся; приложение и сценарий мобильного подписания КЭП Астрала не установлены.",
          "comparisonNote": "Носитель продаётся; приложение и сценарий мобильного подписания КЭП Астрала не установлены.",
          "checkedAt": "2026-11-02",
          "sources": [
            {
              "href": "https://astral.ru/products/rutoken-etsp-3-0/",
              "label": "Официальная документация ↗"
            }
          ],
          "status": "unconfirmed",
          "solutionName": "Рутокен ЭЦП 3.0 NFC"
        },
        "remoteIssuance": {
          "status": "conditional",
          "description": "При действующей КЭП либо КЭП Госключа; заявление оформляется в Астрал Подписи.",
          "comparisonNote": "При действующей КЭП либо КЭП Госключа; заявление оформляется в Астрал Подписи.",
          "sources": [
            {
              "href": "https://astral.ru/products/astral-et/",
              "label": "Получение КЭП ↗"
            }
          ],
          "checkedAt": "2026-11-02"
        },
        "remoteRenewal": {
          "status": "conditional",
          "description": "Онлайн с действующей КЭП либо КЭП Госключа.",
          "comparisonNote": "Онлайн с действующей КЭП либо КЭП Госключа.",
          "sources": [
            {
              "href": "https://astral.ru/products/astral-et/",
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
          "description": "Выпуск КЭП и НЭП внутри компании, единый учёт, контроль сроков и отзыв сертификатов через КЦР.",
          "sources": [
            {
              "href": "https://astral.ru/products/kcr/",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Выпуск внутри компании, учёт, сроки и отзыв сертификатов.",
          "checkedAt": "2026-11-02"
        },
        "apiIntegrations": {
          "status": "available",
          "solutionName": "API Астрал.Платформы",
          "description": "API Астрал.Платформы для заявок на УКЭП и интеграции подписания. Подтверждена блокировка сертификата; полный набор методов требует документации. Операции с МЧД доступны через отдельный API.",
          "sources": [
            {
              "href": "https://platform.astral.ru/service/signingDocuments",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://platform.astral.ru/service/dov",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Заявки на УКЭП и интеграция подписания; отдельный API МЧД.",
          "checkedAt": "2026-11-02"
        },
        "mchd": {
          "status": "available",
          "solutionName": "Астрал Доверенность",
          "description": "Создание, подписание, регистрация и отзыв МЧД, контроль сроков и статусов, выбор полномочий. Автоматическая проверка полномочий подписанта отдельно подтверждена для API, но не для этого веб-интерфейса.",
          "sources": [
            {
              "href": "https://astral.ru/products/astral-doverennost/",
              "label": "Официальная документация ↗"
            }
          ],
          "comparisonNote": "Создание, регистрация и отзыв МЧД; сроки, статусы и выбор полномочий.",
          "checkedAt": "2026-11-02"
        }
      },
      "focus": "Корпоративное предложение Астрала включает массовый выпуск ЭП, централизованное управление сертификатами и API-интеграции. Для индивидуальных клиентов предусмотрены дистанционные сценарии с ограничениями по способу идентификации."
    },
    presenceV2: {
      asOf: '2026-10-08',
      events: [
        {
          date: 'мар 2026',
          eventDate: '2026-03',
          status: 'УЧАСТНИК',
          title: 'Вебинар ФНС по электронной подписи',
          description: 'Эксперты Калуги Астрал приняли участие в обсуждении требований к выпуску и использованию ЭП и оформлению электронных доверенностей.',
          source: { label: 'ФНС России', href: 'https://www.nalog.gov.ru/rn40/news/seminar/16610504/' }
        }
      ],
      publicExperts: [
        {
          name: 'Максим Полубояринов',
          position: 'Эксперт оператора «Калуга Астрал» по электронным перевозочным документам, электронной подписи и МЧД в транспортных процессах.',
          order: 1,
          source: { href: 'https://1c-o.ru/blog/1c-meropriyatiya/epd-s-1-sentyabrya-2026-perehod-bez-riskov' }
        },
        {
          name: 'Фёдор Родионов',
          position: 'Руководитель направления ЭДО компании «Калуга-Астрал» · электронный документооборот и электронные перевозочные документы.',
          order: 2,
          source: { href: 'https://rarus-soft.ru/press/events/398930/' }
        }
      ],
      reputation: {
        rating: '≈4,4 / 5',
        ratingsCount: '1 118 оценок · 536 текстовых отзывов',
        ratingTooltip: 'Рейтинг рассчитан по оценкам центров Астрала на Яндекс Картах и 2ГИС (октябрь 2026). Учтены 8 наборов оценок по 6 адресам в 3 городах. Включены отзывы по всем услугам центров.',
        sample: { addresses: 6, datasets: 8, cities: ['Калуга', 'Москва', 'Новосибирск'], platforms: ['Яндекс Карты', '2ГИС'], period: 'октябрь 2026' },
        complaintsTitle: 'ТЕМЫ ЖАЛОБ',
        complaintsState: 'identified',
        complaintThemes: [
          { title: 'Поддержка и решение проблем', text: 'Жалобы на сложности с получением помощи при работе с МЧД и сертификатами ЭП.' },
          { title: 'Сроки выпуска и продления', text: 'Сообщения о задержках оформления, перевыпуска и продления сертификатов.' },
          { title: 'Организация обслуживания', text: 'Отдельные жалобы на ожидание при записи и повторные визиты для оформления документов.' }
        ]
      }
    },
    methodologyV2: {
      "reading": [
        "Факты и заявления Астрала отделены от аналитических выводов Radar.",
        "Публично заявленные возможности не означают их проверки контрольной покупкой.",
        "Показатели АО «Калуга Астрал» и ГК «Астрал» не равны показателям направления КЭП."
      ],
      "sources": [
        {
          "name": "Внутренний документ «Конкурентный анализ КЭП»",
          "links": [
            {
              "label": "Google Sheets ↗",
              "href": "https://docs.google.com/spreadsheets/d/1DH1GR1PkLCfFp8jVYk-sDcFaSCtdHBwrp1JfqmmMwoE/edit?gid=0#gid=0"
            },
            {
              "label": "Wiki ↗",
              "href": "https://wiki.skbkontur.ru/pages/viewpage.action?pageId=1029510909#id-2026.%D0%A1%D0%A1%D0%90%D0%B4%D0%BB%D1%8F%D0%9A%D0%AD%D0%9F-%D0%91%D0%BB%D0%BE%D0%BA-7%D0%9A%D0%BE%D0%BD%D0%BA%D1%83%D1%80%D0%B5%D0%BD%D1%82%D1%8B%D0%BD%D0%B0%D1%80%D1%8B%D0%BD%D0%BA%D0%B5%D0%9A%D0%AD%D0%9F"
            }
          ]
        },
        {
          "name": "Внутренний документ «КЭП дневник покупки»",
          "links": [
            {
              "label": "Google Sheets ↗",
              "href": "https://docs.google.com/spreadsheets/d/1mQyQpnhwI7PVCHVHnA_pJ2r-7yOJ5SZf_2kloaZg1d4/edit?gid=444945529#gid=444945529"
            }
          ]
        },
        {
          "name": "Электронная подпись и КЭП ФНС",
          "links": [
            {
              "label": "Тарифы Астрала ↗",
              "href": "https://astral.ru/products/astral-et/"
            },
            {
              "label": "КЭП ФНС ↗",
              "href": "https://astral.ru/products/kep-v-fns/"
            }
          ]
        },
        {
          "name": "СКЗИ и носители",
          "links": [
            {
              "label": "Рутокен ЭЦП 3.0 ↗",
              "href": "https://astral.ru/products/rutoken-etsp-3-0/"
            },
            {
              "label": "КриптоПро CSP 5.0 ↗",
              "href": "https://astral.ru/products/cryptopro/"
            }
          ]
        },
        {
          "name": "Корпоративные решения",
          "links": [
            {
              "label": "КЦР ↗",
              "href": "https://astral.ru/products/kcr/"
            }
          ]
        },
        {
          "name": "API и МЧД",
          "links": [
            {
              "label": "API УКЭП ↗",
              "href": "https://platform.astral.ru/service/signingDocuments"
            },
            {
              "label": "API МЧД ↗",
              "href": "https://platform.astral.ru/service/dov"
            }
          ]
        },
        {
          "name": "Профессиональное присутствие и представители",
          "links": [
            {
              "label": "ФНС России ↗",
              "href": "https://www.nalog.gov.ru/rn40/news/seminar/16610504/"
            },
            {
              "label": "Программа мероприятия по ЭПД ↗",
              "href": "https://1c-o.ru/blog/1c-meropriyatiya/epd-s-1-sentyabrya-2026-perehod-bez-riskov"
            },
            {
              "label": "1С-Рарус ↗",
              "href": "https://rarus-soft.ru/press/events/398930/"
            }
          ]
        },
        {
          "name": "Функциональность — проверка 02.11.2026",
          "links": [
            {
              "href": "https://platform.astral.ru/news",
              "label": "Официальная документация ↗"
            },
            {
              "href": "https://astral.ru/products/astral-doverennost/",
              "label": "Официальная документация ↗"
            }
          ]
        },
        {
          "name": "Личный кабинет и дистанционные сценарии",
          "links": [
            {
              "href": "https://astral.ru/help/astral-podpis/",
              "label": "Личный кабинет Астрал Подписи ↗"
            }
          ]
        }
      ]
    }
  }
};

export const competitorList = Object.values(competitors);
