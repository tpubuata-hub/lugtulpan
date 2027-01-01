/** Ассортимент сезона 2026–2027. Количество и наличие подтверждаются отдельно. */
import type { Variety } from './types';
import type { ArtSpec } from '../components/catalog/VarietyArt';
type Row = Omit<Variety, 'no' | 'availability' | 'model3D'> & { art: ArtSpec };
const rows: Row[] = [
  {
    "name": "Bolroyal Pink",
    "slug": "bolroyal-pink",
    "colorFamily": "pink",
    "color": "Розовый с кремово-белым основанием",
    "type": "Триумф",
    "description": "Розовый верх бокаловидного цветка постепенно светлеет к кремово-белому основанию.",
    "factSource": "https://nevada.nl/en/tulip/bolroyal-pink-tulip-haaster-nevada/",
    "photoPage": "https://nevada.nl/en/tulip/bolroyal-pink-tulip-haaster-nevada/",
    "art": {
      "petal": "#cf77aa",
      "accent": "#eee9db",
      "pattern": "flush"
    },
    "aliases": [
      "Bolroyal Pimk",
      "Болроял Пинк",
      "Болройал Пинк"
    ],
    "featured": true,
    "illustration": "/img/season/bolroyal-pink-art.webp"
  },
  {
    "name": "Crème Fraîche",
    "slug": "creme-fraiche",
    "colorFamily": "cream",
    "color": "Светлый кремово-жёлтый",
    "type": "Триумф",
    "description": "Светлый кремово-жёлтый тюльпан классической бокаловидной формы.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/1400/Creme-Fraiche/",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/1400/Creme-Fraiche/",
    "art": {
      "petal": "#ebd87c"
    },
    "aliases": [
      "Crème Frraice",
      "Creme Fraiche",
      "Крем Фреш",
      "Крем Фрэш"
    ],
    "illustration": "/img/season/creme-fraiche-art.webp"
  },
  {
    "name": "Davenport",
    "slug": "davenport",
    "colorFamily": "bicolor",
    "color": "Красный с ярко-жёлтой бахромой",
    "type": "Бахромчатый",
    "description": "Красный чашевидный цветок с контрастной жёлтой бахромой по краю лепестков.",
    "factSource": "https://www.rhs.org.uk/plants/233948/tulipa-davenport-7/details",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulipe_%27Davenport%27.jpg",
    "art": {
      "petal": "#c83326",
      "accent": "#eac431",
      "pattern": "edge"
    },
    "aliases": [
      "Dawenport",
      "Давенпорт",
      "Дэвенпорт"
    ],
    "featured": true,
    "illustration": "/img/season/davenport-art.webp"
  },
  {
    "name": "Deep Purple Rock",
    "slug": "deep-purple-rock",
    "colorFamily": "purple",
    "color": "Насыщенный тёмно-фиолетовый",
    "type": "Триумф",
    "description": "Высокий тюльпан группы Триумф с однотонными фиолетовыми цветками.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/1612/Deep-Purple-Rock/",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/1612/Deep-Purple-Rock/",
    "art": {
      "petal": "#68316f"
    },
    "illustration": "/img/season/deep-purple-rock-art.webp",
    "aliases": [
      "Дип Пёрпл Рок",
      "Дип Перпл Рок"
    ]
  },
  {
    "name": "Delta Storm",
    "slug": "delta-storm",
    "colorFamily": "orange",
    "color": "Оранжевый",
    "type": "Триумф",
    "description": "Высокорослый сорт группы Триумф с оранжевой окраской цветка.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/1489/Delta-Storm/",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/1489/Delta-Storm/",
    "art": {
      "petal": "#e88958",
      "accent": "#d9b056",
      "pattern": "flush"
    },
    "illustration": "/img/season/delta-storm-art.webp",
    "aliases": [
      "Дельта Шторм",
      "Дельта Сторм"
    ]
  },
  {
    "name": "Denmark",
    "slug": "denmark",
    "colorFamily": "bicolor",
    "color": "Красный с жёлтой каймой",
    "type": "Триумф",
    "description": "Бокаловидный цветок красного оттенка с жёлтым краем лепестков.",
    "factSource": "https://www.hort.cornell.edu/bulb/forcing/cut_tulips/denmark.html",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/155/Denmark/",
    "art": {
      "petal": "#d43c2b",
      "accent": "#f4cb41",
      "pattern": "edge"
    },
    "illustration": "/img/season/denmark-art.webp",
    "aliases": [
      "Денмарк",
      "Дэнмарк"
    ]
  },
  {
    "name": "Energy 4 All",
    "slug": "energy-4-all",
    "colorFamily": "bicolor",
    "color": "Красный с белым",
    "type": null,
    "description": "Простой двухцветный цветок с сочетанием красных и белых оттенков.",
    "factSource": "https://www.trianglenursery.co.uk/169759-tulip-energy-4-all",
    "photoPage": "https://www.trianglenursery.co.uk/169759-tulip-energy-4-all",
    "art": {
      "petal": "#bf303a",
      "accent": "#f3d9b6",
      "pattern": "flush"
    },
    "illustration": "/img/season/energy-4-all-art.webp",
    "note": "Подтверждена окраска; класс сорта уточняется.",
    "aliases": [
      "Энерджи Фор Олл",
      "Энерджи 4 Олл"
    ]
  },
  {
    "name": "First Class",
    "slug": "first-class",
    "colorFamily": "pink",
    "color": "Бело-розовый",
    "type": "Триумф",
    "description": "Сорт с белой нижней частью лепестка и розовой верхней частью цветка.",
    "factSource": "https://haakmanflowerbulbs.com/en/varieties/first-class/",
    "photoPage": "https://haakmanflowerbulbs.com/en/varieties/first-class/",
    "art": {
      "petal": "#e580aa",
      "accent": "#f6efe8",
      "pattern": "flush"
    },
    "illustration": "/img/season/first-class-art.webp",
    "aliases": [
      "Фёрст Класс",
      "Ферст Класс",
      "Фирст Класс"
    ]
  },
  {
    "name": "Fortress",
    "slug": "fortress",
    "colorFamily": "purple",
    "color": "Сиренево-фиолетовый",
    "type": "Триумф",
    "description": "Высокий тюльпан группы Триумф с фиолетовой окраской цветка.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/1585/Fortress/",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/1585/Fortress/",
    "art": {
      "petal": "#b36fae"
    },
    "illustration": "/img/season/fortress-art.webp",
    "aliases": [
      "Фортресс",
      "Фортрес"
    ]
  },
  {
    "name": "Gabriella",
    "slug": "gabriella",
    "colorFamily": "pink",
    "color": "Нежно-розовый с краями цвета слоновой кости",
    "type": "Триумф",
    "description": "Заострённые лепестки со светло-розовыми языками пламени переходят в края оттенка слоновой кости.",
    "factSource": "https://www.rhs.org.uk/plants/239104/tulipa-gabriella-3/details",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/223/Gabriella/",
    "art": {
      "petal": "#e9b5d1",
      "accent": "#f7f0e9",
      "pattern": "edge"
    },
    "illustration": "/img/season/gabriella-art.webp",
    "aliases": [
      "Габриэлла",
      "Габриела"
    ]
  },
  {
    "name": "Jumbo Pink",
    "slug": "jumbo-pink",
    "colorFamily": "pink",
    "color": "Нежно-розовый с более светлой каймой",
    "type": "Триумф",
    "description": "Крупный бокаловидный цветок с розовыми лепестками и светлым краем.",
    "factSource": "https://www.dutchgrown.eu/products/tulip-jumbo-pink",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulip_festival_2017_on_Yelagin_Island._Jumbo_Pink.jpg",
    "art": {
      "petal": "#e58ba9",
      "accent": "#f7dde6",
      "pattern": "edge"
    },
    "aliases": [
      "Джамбо Пинк"
    ],
    "illustration": "/img/season/jumbo-pink-art.webp"
  },
  {
    "name": "Lalibela",
    "slug": "lalibela",
    "colorFamily": "red",
    "color": "Яркий оранжево-красный",
    "type": "Дарвинов гибрид",
    "description": "Крупный одиночный цветок с гладкими оранжево-алыми лепестками.",
    "factSource": "https://ruigrokflowerbulbs.com/product/tulipa-darwin-hybrid-lalibela/",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulipa_Lalibela.jpg",
    "art": {
      "petal": "#db432c"
    },
    "aliases": [
      "Лалибела",
      "Лалибелла"
    ],
    "illustration": "/img/season/lalibela-art.webp"
  },
  {
    "name": "Laptop",
    "slug": "laptop",
    "colorFamily": "purple",
    "color": "Насыщенный фиолетовый",
    "type": "Триумф",
    "description": "Классический бокаловидный цветок с фиолетовыми лепестками.",
    "factSource": "https://haakmanflowerbulbs.com/en/varieties/laptop/",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulipa_%27Laptop%27.jpg",
    "art": {
      "petal": "#804486"
    },
    "aliases": [
      "Lap Top",
      "Лап Топ",
      "Лаптоп",
      "Лэптоп"
    ],
    "illustration": "/img/season/laptop-art.webp"
  },
  {
    "name": "Librije",
    "slug": "librije",
    "colorFamily": "bicolor",
    "color": "Сиренево-фиолетовый с белой каймой",
    "type": "Триумф",
    "description": "Одиночный цветок с фиолетовыми лепестками и контрастным белым краем.",
    "factSource": "https://haakmanflowerbulbs.com/en/varieties/librije/",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulip_Librje.jpg",
    "art": {
      "petal": "#854896",
      "accent": "#f8f6f1",
      "pattern": "edge"
    },
    "featured": true,
    "aliases": [
      "Либриже",
      "Либрийе",
      "Либрие"
    ],
    "illustration": "/img/season/librije-art.webp"
  },
  {
    "name": "Lincoln",
    "slug": "lincoln",
    "colorFamily": "pink",
    "color": "Насыщенный розовый",
    "type": "Триумф",
    "description": "Одиночный бокаловидный цветок в розовых тонах.",
    "factSource": "https://haakmanflowerbulbs.com/en/varieties/lincoln/",
    "photoPage": "https://haakmanflowerbulbs.com/en/varieties/lincoln/",
    "art": {
      "petal": "#cc5689"
    },
    "illustration": "/img/season/lincoln-art.webp",
    "aliases": [
      "Линкольн",
      "Линколн"
    ]
  },
  {
    "name": "Lornah",
    "slug": "lornah",
    "colorFamily": "bicolor",
    "color": "Красно-розовый с белой каймой",
    "type": "Триумф",
    "description": "Двухцветный тюльпан с контрастным светлым краем лепестков.",
    "factSource": "https://haakmanflowerbulbs.com/en/varieties/lornah/",
    "photoPage": "https://haakmanflowerbulbs.com/en/varieties/lornah/",
    "art": {
      "petal": "#d84665",
      "accent": "#fff5ef",
      "pattern": "edge"
    },
    "illustration": "/img/season/lornah-art.webp",
    "aliases": [
      "Лорна"
    ]
  },
  {
    "name": "Mango Charm",
    "slug": "mango-charm",
    "colorFamily": "apricot",
    "color": "Персиково-абрикосовый с жёлтой каймой, при раскрытии розовеет",
    "type": "Триумф",
    "description": "Цвет мягко меняется от абрикосового к розовому; край лепестков светлый.",
    "factSource": "https://www.nijssenbulbs.com/tulpen-overig/5902889-tulipa-039mango-charm039-3342.html",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulpe_%27Mango_Charm%27_im_botanischen_Garten_M%C3%BCnchen-Nymphenburg_02.jpg",
    "art": {
      "petal": "#eda578",
      "accent": "#f5e1a3",
      "pattern": "edge"
    },
    "aliases": [
      "Mango Sharm",
      "Манго Шарм",
      "Манго Чарм"
    ],
    "illustration": "/img/season/mango-charm-art.webp"
  },
  {
    "name": "Nord Cup",
    "slug": "nord-cup",
    "colorFamily": "unconfirmed",
    "color": "Предположительно белый",
    "type": null,
    "description": "Название сорта требует сверки с маркировкой луковиц. Возможно, это белый махровый тюльпан Northcap.",
    "factSource": "https://haakmanflowerbulbs.com/en/varieties/northcap/",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulpe_%27Northcap%27_im_botanischen_Garten_in_M%C3%BCnchen_01.jpg",
    "art": {
      "petal": "#f5f2e4"
    },
    "aliases": [
      "Northcap",
      "Норд Кап",
      "Норткап",
      "Нордкап"
    ],
    "illustration": "/img/season/northcap-art.webp",
    "note": "Справочное изображение и источник относятся к Northcap, предполагаемому соответствию."
  },
  {
    "name": "Philly Belle",
    "slug": "philly-belle",
    "colorFamily": "red",
    "color": "Тёмно-красный",
    "type": "Бахромчатый",
    "description": "Одиночный тёмно-красный цветок с мелкой бахромой по краю лепестков.",
    "factSource": "https://haakmanflowerbulbs.com/en/varieties/philly-belle/",
    "photoPage": "https://haakmanflowerbulbs.com/en/varieties/philly-belle/",
    "art": {
      "petal": "#ad182d"
    },
    "illustration": "/img/season/philly-belle-art.webp",
    "aliases": [
      "Филли Белль",
      "Фили Бель"
    ]
  },
  {
    "name": "Polar Bear",
    "slug": "polar-bear",
    "colorFamily": "white",
    "color": "Белый",
    "type": "Триумф",
    "description": "Белый одиночный бокаловидный цветок.",
    "factSource": "https://haakmanflowerbulbs.com/en/varieties/polar-bear/",
    "photoPage": "https://haakmanflowerbulbs.com/en/varieties/polar-bear/",
    "art": {
      "petal": "#fcfcf6"
    },
    "illustration": "/img/season/polar-bear-art.webp",
    "aliases": [
      "Полар Беар",
      "Полар Бир"
    ]
  },
  {
    "name": "Roman Empire",
    "slug": "roman-empire",
    "colorFamily": "bicolor",
    "color": "Красный с широкой кремовой каймой",
    "type": "Триумф",
    "description": "Бокаловидный цветок с красными лепестками и кремовыми краями. Относится к группе Триумф.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/1046/Roman-Empire-R/",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/1046/Roman-Empire-R/",
    "art": {
      "petal": "#a83738",
      "accent": "#f2e8cc",
      "pattern": "edge"
    },
    "illustration": "/img/season/roman-empire-art.webp",
    "aliases": [
      "Роман Эмпайр",
      "Роман Эмпайр"
    ]
  },
  {
    "name": "Royal Virgin",
    "slug": "royal-virgin",
    "colorFamily": "white",
    "color": "Белый",
    "type": "Триумф",
    "description": "Белый тюльпан классической бокаловидной формы из группы Триумф.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/467/Royal-Virgin-R/",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulip_Royal_Virgin.jpg",
    "art": {
      "petal": "#f9f6e8"
    },
    "featured": true,
    "aliases": [
      "Роял Вирджин",
      "Ройал Вёрджин"
    ],
    "illustration": "/img/season/royal-virgin-art.webp"
  },
  {
    "name": "Scarlet Verona",
    "slug": "scarlet-verona",
    "colorFamily": "red",
    "color": "Глубокий тёмно-красный",
    "type": "Махровый ранний",
    "description": "Махровый ранний сорт с чашевидным многолепестковым цветком глубокого красного цвета.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/1196/Scarlet-Verona/",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/1196/Scarlet-Verona/",
    "art": {
      "petal": "#8e1735"
    },
    "illustration": "/img/season/scarlet-verona-art.webp",
    "aliases": [
      "Скарлет Верона"
    ]
  },
  {
    "name": "Spot On",
    "slug": "spot-on",
    "colorFamily": "red",
    "color": "Красный",
    "type": "Дарвинов гибрид",
    "description": "Красный простой тюльпан из группы Дарвиновых гибридов.",
    "factSource": "https://haakmanflowerbulbs.com/en/varieties/spot-on/",
    "photoPage": "https://haakmanflowerbulbs.com/en/varieties/spot-on/",
    "art": {
      "petal": "#b82731"
    },
    "illustration": "/img/season/spot-on-art.webp",
    "aliases": [
      "Спот Он"
    ]
  },
  {
    "name": "Strong Gold",
    "slug": "strong-gold",
    "colorFamily": "yellow",
    "color": "Яркий золотисто-жёлтый",
    "type": "Триумф",
    "description": "Классический тюльпан группы Триумф с ярко-жёлтым округлым цветком.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/499/Strong-Gold/",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulpe_%27Strong_Gold%27_im_botanischen_Garten_in_M%C3%BCnchen_01.jpg",
    "art": {
      "petal": "#f6cf25"
    },
    "aliases": [
      "Стронг Голд"
    ],
    "featured": true,
    "illustration": "/img/season/strong-gold-art.webp"
  },
  {
    "name": "Strong Love",
    "slug": "strong-love",
    "colorFamily": "red",
    "color": "Тёмно-красный",
    "type": "Триумф",
    "description": "Тюльпан группы Триумф с насыщенными тёмно-красными лепестками.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/1051/Strong-Love/",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulip_-_Triumph_Tulip_-_Strong_Love.jpg",
    "art": {
      "petal": "#ad2439"
    },
    "aliases": [
      "Стронг Лав"
    ],
    "illustration": "/img/season/strong-love-art.webp"
  },
  {
    "name": "Tresor",
    "slug": "tresor",
    "colorFamily": "pink",
    "color": "Розовый",
    "type": "Триумф",
    "description": "Розовый тюльпан группы Триумф с классическим простым цветком.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/1496/Tresor/",
    "photoPage": "https://commons.wikimedia.org/wiki/File:Tulip_Tresor.jpg",
    "art": {
      "petal": "#db809a"
    },
    "aliases": [
      "Трезор",
      "Тресор"
    ],
    "illustration": "/img/season/tresor-art.webp"
  },
  {
    "name": "Update",
    "slug": "update",
    "colorFamily": "white",
    "color": "Белый",
    "type": "Триумф",
    "description": "Белый тюльпан группы Триумф с бокаловидной формой цветка.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/1202/Update/",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/1202/Update/",
    "art": {
      "petal": "#f7f5eb"
    },
    "illustration": "/img/season/update-art.webp",
    "aliases": [
      "Апдейт"
    ]
  },
  {
    "name": "Verandi",
    "slug": "verandi",
    "colorFamily": "bicolor",
    "color": "Красный с жёлтыми краями",
    "type": "Триумф",
    "description": "Двухцветный тюльпан группы Триумф: сочетание красного и жёлтого.",
    "factSource": "https://www.jandewitenzonen.com/en/assortment/tulip/535/Verandi/",
    "photoPage": "https://www.jandewitenzonen.com/en/assortment/tulip/535/Verandi/",
    "art": {
      "petal": "#c13632",
      "accent": "#f2c548",
      "pattern": "edge"
    },
    "illustration": "/img/season/verandi-art.webp",
    "aliases": [
      "Веранди"
    ]
  }
];
export const varieties: Variety[] = rows.map(({ art: _art, ...r }, i) => ({...r,no:i+1,availability:'to-confirm',model3D:null}));
const ART = new Map(rows.map(r => [r.slug,r.art]));
export const artFor = (v: Variety): ArtSpec => ART.get(v.slug) ?? {petal:'#e5d7ce'};
