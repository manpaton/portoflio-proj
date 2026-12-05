// All visible text lives here, separate from layout. Only facts provided by Manas.
export const LANGS = ["kk", "ru", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);

export type PageKey = "home" | "education" | "interests" | "achievements" | "plans" | "contact";
export const PAGES: { key: PageKey; path: string }[] = [
  { key: "home", path: "" },
  { key: "education", path: "education" },
  { key: "interests", path: "interests" },
  { key: "achievements", path: "achievements" },
  { key: "plans", path: "plans" },
  { key: "contact", path: "contact" },
];

type Item = { title: string; text: string };
export type Dict = {
  langName: string;
  siteName: string;
  nav: Record<PageKey, string>;
  ui: { menu: string; close: string; language: string; theme: string; skip: string; tbd: string; footer: string; next: string };
  home: { kicker: string; name: string; lead: string; facts: Item[]; cta: string };
  education: { intro: string; items: Item[] };
  interests: { intro: string; items: Item[] };
  achievements: { intro: string; sections: string[] };
  plans: { intro: string; items: Item[] };
  contact: { intro: string; email: string; emailNote: string; privacyTitle: string; privacy: string[] };
};

export const content: Record<Lang, Dict> = {
  en: {
    langName: "English",
    siteName: "Manas Omirbi",
    nav: { home: "Home", education: "Education", interests: "Interests", achievements: "Achievements", plans: "Future plans", contact: "Contact" },
    ui: { menu: "Open menu", close: "Close menu", language: "Language", theme: "Toggle dark mode", skip: "Skip to content", tbd: "To be added", footer: "Personal portfolio of Manas Omirbi", next: "Next" },
    home: {
      kicker: "Student portfolio",
      name: "Manas Omirbi",
      lead: "3rd-year student at KBTU (Kazakh-British Technical University), majoring in Computer Engineering and Software.",
      facts: [
        { title: "Born in", text: "Shymkent" },
        { title: "Grew up in", text: "Beyneu, western Kazakhstan" },
        { title: "Studying at", text: "KBTU, 3rd year" },
      ],
      cta: "See my education",
    },
    education: {
      intro: "Where I have studied.",
      items: [
        { title: "KBTU — Kazakh-British Technical University", text: "3rd-year student. Major: Computer Engineering and Software." },
        { title: "School No. 47, Shymkent", text: "I was born in Shymkent, grew up in Beyneu in western Kazakhstan, then returned to Shymkent, graduated from School No. 47 and entered KBTU." },
      ],
    },
    interests: {
      intro: "What I enjoy outside of studies.",
      items: [
        { title: "Computer games", text: "Playing computer games." },
        { title: "Anime", text: "Watching anime." },
        { title: "Quiet time", text: "Enjoying quiet personal time." },
        { title: "Winter", text: "I love winter and the cold season." },
      ],
    },
    achievements: { intro: "This section will be filled in later.", sections: ["Achievements", "Completed subjects"] },
    plans: {
      intro: "What I am aiming for.",
      items: [
        { title: "Career", text: "Get a good job as a software professional." },
        { title: "Family", text: "Start a family." },
        { title: "City", text: "Where I will live is still open." },
      ],
    },
    contact: {
      intro: "You can reach me by email.",
      email: "Write an email",
      emailNote: "Email address: to be added",
      privacyTitle: "Privacy",
      privacy: [
        "This site does not publish my phone number, home address or date of birth.",
        "There is no login, no data collection and no tracking on this site.",
      ],
    },
  },
  ru: {
    langName: "Русский",
    siteName: "Манас Омирби",
    nav: { home: "Главная", education: "Образование", interests: "Интересы", achievements: "Достижения", plans: "Планы", contact: "Контакты" },
    ui: { menu: "Открыть меню", close: "Закрыть меню", language: "Язык", theme: "Переключить тёмную тему", skip: "Перейти к содержанию", tbd: "Будет добавлено", footer: "Личное портфолио Манаса Омирби", next: "Далее" },
    home: {
      kicker: "Портфолио студента",
      name: "Манас Омирби",
      lead: "Студент 3 курса КБТУ (Казахстанско-Британский технический университет), специальность «Вычислительная техника и программное обеспечение».",
      facts: [
        { title: "Родился", text: "Шымкент" },
        { title: "Вырос", text: "Бейнеу, Западный Казахстан" },
        { title: "Учусь", text: "КБТУ, 3 курс" },
      ],
      cta: "Моё образование",
    },
    education: {
      intro: "Где я учился и учусь.",
      items: [
        { title: "КБТУ — Казахстанско-Британский технический университет", text: "Студент 3 курса. Специальность: Вычислительная техника и программное обеспечение." },
        { title: "Школа № 47, Шымкент", text: "Я родился в Шымкенте, вырос в Бейнеу на западе Казахстана, затем вернулся в Шымкент, окончил школу № 47 и поступил в КБТУ." },
      ],
    },
    interests: {
      intro: "Чем я люблю заниматься вне учёбы.",
      items: [
        { title: "Компьютерные игры", text: "Играю в компьютерные игры." },
        { title: "Аниме", text: "Смотрю аниме." },
        { title: "Тишина", text: "Люблю спокойное время наедине с собой." },
        { title: "Зима", text: "Люблю зиму и холодное время года." },
      ],
    },
    achievements: { intro: "Этот раздел будет заполнен позже.", sections: ["Достижения", "Пройденные предметы"] },
    plans: {
      intro: "К чему я стремлюсь.",
      items: [
        { title: "Карьера", text: "Получить хорошую работу в сфере разработки программного обеспечения." },
        { title: "Семья", text: "Создать семью." },
        { title: "Город", text: "Город проживания пока открыт." },
      ],
    },
    contact: {
      intro: "Со мной можно связаться по электронной почте.",
      email: "Написать письмо",
      emailNote: "Адрес почты: будет добавлен",
      privacyTitle: "Конфиденциальность",
      privacy: [
        "На сайте не публикуются мой номер телефона, домашний адрес и дата рождения.",
        "На сайте нет входа в аккаунт, сбора данных и отслеживания.",
      ],
    },
  },
  kk: {
    langName: "Қазақша",
    siteName: "Манас Омирби",
    nav: { home: "Басты бет", education: "Білім", interests: "Қызығушылықтар", achievements: "Жетістіктер", plans: "Жоспарлар", contact: "Байланыс" },
    ui: { menu: "Мәзірді ашу", close: "Мәзірді жабу", language: "Тіл", theme: "Қараңғы режимді ауыстыру", skip: "Мазмұнға өту", tbd: "Кейін қосылады", footer: "Манас Омирбидің жеке портфолиосы", next: "Келесі" },
    home: {
      kicker: "Студент портфолиосы",
      name: "Манас Омирби",
      lead: "ҚБТУ (Қазақстан-Британ техникалық университеті) 3-курс студенті, мамандығы — «Есептеуіш техника және бағдарламалық қамтамасыз ету».",
      facts: [
        { title: "Туған жері", text: "Шымкент" },
        { title: "Өскен жері", text: "Бейнеу, Батыс Қазақстан" },
        { title: "Оқу орны", text: "ҚБТУ, 3-курс" },
      ],
      cta: "Білімім туралы",
    },
    education: {
      intro: "Қайда оқыдым және оқып жүрмін.",
      items: [
        { title: "ҚБТУ — Қазақстан-Британ техникалық университеті", text: "3-курс студенті. Мамандығы: Есептеуіш техника және бағдарламалық қамтамасыз ету." },
        { title: "Шымкент қаласындағы № 47 мектеп", text: "Шымкентте туып, Батыс Қазақстандағы Бейнеуде өстім, кейін Шымкентке оралып, № 47 мектепті бітіріп, ҚБТУ-ға түстім." },
      ],
    },
    interests: {
      intro: "Оқудан тыс уақытта немен айналысқанды ұнатамын.",
      items: [
        { title: "Компьютерлік ойындар", text: "Компьютерлік ойындар ойнаймын." },
        { title: "Аниме", text: "Аниме көремін." },
        { title: "Тыныштық", text: "Өзіммен оңаша, тыныш уақыт өткізгенді ұнатамын." },
        { title: "Қыс", text: "Қысты және суық мезгілді жақсы көремін." },
      ],
    },
    achievements: { intro: "Бұл бөлім кейін толтырылады.", sections: ["Жетістіктер", "Өтілген пәндер"] },
    plans: {
      intro: "Неге ұмтыламын.",
      items: [
        { title: "Мансап", text: "Бағдарламалық қамтамасыз ету саласында жақсы жұмысқа орналасу." },
        { title: "Отбасы", text: "Отбасы құру." },
        { title: "Қала", text: "Тұратын қала әзірге белгісіз." },
      ],
    },
    contact: {
      intro: "Менімен электрондық пошта арқылы байланысуға болады.",
      email: "Хат жазу",
      emailNote: "Пошта мекенжайы: кейін қосылады",
      privacyTitle: "Құпиялылық",
      privacy: [
        "Сайтта телефон нөмірім, үй мекенжайым және туған күнім жарияланбайды.",
        "Сайтта тіркелу, деректер жинау және бақылау жоқ.",
      ],
    },
  },
};

export const pageTitle = (lang: Lang, key: PageKey) => `${content[lang].nav[key]} — ${content[lang].siteName}`;
