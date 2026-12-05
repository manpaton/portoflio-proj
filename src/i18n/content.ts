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
  education: { intro: string; items: Item[]; subjectsTitle: string; subjects: Item[] };
  interests: { intro: string; items: Item[] };
  achievements: { intro: string; items: Item[]; more: string };
  plans: { intro: string; items: Item[] };
  contact: { intro: string; email: string; emailNote: string; privacyTitle: string; privacy: string[] };
};

export const content: Record<Lang, Dict> = {
  "kk": {
    "langName": "Қазақша",
    "siteName": "Өмірби Манас",
    "nav": {
      "home": "Басты бет",
      "education": "Білім",
      "interests": "Қызығушылықтар",
      "achievements": "Жетістіктер",
      "plans": "Болашақ жоспарлар",
      "contact": "Байланыс"
    },
    "ui": {
      "menu": "Мәзірді ашу",
      "close": "Мәзірді жабу",
      "language": "Тіл",
      "theme": "Түнгі режимді қосу не өшіру",
      "skip": "Негізгі мазмұнға өту",
      "tbd": "Кейін қосылады",
      "footer": "Өмірби Манастың жеке портфолиосы",
      "next": "Келесі"
    },
    "home": {
      "kicker": "Студент портфолиосы",
      "name": "Өмірби Манас",
      "lead": "Сәлем! Мен ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығының 3-курс студентімін. Код арқылы жаңа нәрсе жасағанды ұнатамын, ал бос уақытымда ойын ойнап, аниме көріп, суық мезгілдің рахатын көремін.",
      "facts": [
        {
          "title": "Туған жерім",
          "text": "Шымкент"
        },
        {
          "title": "Өскен жерім",
          "text": "Бейнеу, Батыс Қазақстан"
        },
        {
          "title": "Оқу орным",
          "text": "ҚБТУ, 3-курс"
        }
      ],
      "cta": "Білімім туралы"
    },
    "education": {
      "intro": "Шымкенттегі мектептен университетке дейінгі жолым.",
      "subjectsTitle": "Оқып шыққан пәндерім",
      "items": [
        {
          "title": "ҚБТУ — Қазақстан-Британ техникалық университеті",
          "text": "Қазір ҚБТУ-да «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығы бойынша 3-курста оқимын. Мұнда бағдарламалаудың, математиканың және компьютерлік жүйелердің негіздерін меңгеріп жүрмін."
        },
        {
          "title": "Шымкент қаласындағы № 47 мектеп",
          "text": "Шымкентте дүниеге келіп, Батыс Қазақстандағы Бейнеуде өстім. Кейін Шымкентке қайта оралып, № 47 мектепті бітірдім де, ҚБТУ-ға түстім."
        }
      ],
      "subjects": [
        {
          "title": "Бағдарламалау негіздері I және II",
          "text": "Бағдарламалаудың негізгі ұғымдары: айнымалылар, шарттар, циклдер, функциялар."
        },
        {
          "title": "ICPC спорттық бағдарламалау",
          "text": "Алгоритмдік есептерді шектеулі уақытта шешу."
        },
        {
          "title": "Дискретті құрылымдар",
          "text": "Логика, жиындар, комбинаторика және графтар."
        },
        {
          "title": "Алгоритмдер және деректер құрылымдары",
          "text": "Сұрыптау, іздеу, тізімдер, ағаштар және графтар."
        },
        {
          "title": "Деректер қоры",
          "text": "Реляциялық модель, SQL және деректерді жобалау."
        },
        {
          "title": "Объектіге бағытталған бағдарламалау және жобалау",
          "text": "Кластар, мұрагерлік, полиморфизм және жобалау үлгілері."
        },
        {
          "title": "Операциялық жүйелер және жүйелік бағдарламалау",
          "text": "Процестер, жад, файлдық жүйелер және жүйелік шақырулар."
        },
        {
          "title": "Веб-әзірлеу",
          "text": "Веб-беттер мен веб-қосымшаларды жасау негіздері."
        },
        {
          "title": "Статистика",
          "text": "Деректерді талдау және ықтималдық негіздері."
        },
        {
          "title": "Математикалық талдау 1 және 2",
          "text": "Шектер, туындылар, интегралдар және қатарлар."
        },
        {
          "title": "Сызықтық алгебра",
          "text": "Векторлар, матрицалар және сызықтық теңдеулер жүйелері."
        }
      ]
    },
    "interests": {
      "intro": "Оқудан бос уақытымда немен айналысқанды ұнатамын.",
      "items": [
        {
          "title": "Компьютерлік ойындар",
          "text": "Компьютерлік ойындар — бос уақытымды өткізудің сүйікті тәсілдерінің бірі. Сабақтан кейін осылай демаламын."
        },
        {
          "title": "Аниме",
          "text": "Аниме көргенді жақсы көремін. Бұл — үнемі қайта оралатын әуесім."
        },
        {
          "title": "Тыныштық",
          "text": "Оңаша, тыныш уақытты қадірлеймін. Ол маған тынығып, күш жинауға көмектеседі."
        },
        {
          "title": "Қыс",
          "text": "Қыс — менің ең сүйікті мезгілім. Суық маусымды шын жүректен жақсы көремін."
        }
      ]
    },
    "achievements": {
      "intro": "Осы уақытқа дейін қол жеткізгенім.",
      "items": [
        {
          "title": "ҚБТУ-дағы еріктілер курсы",
          "text": "ҚБТУ-да еріктілер курсын аяқтадым."
        }
      ],
      "more": "Өсіп-жетілген сайын жаңа жетістіктер қосыла береді."
    },
    "plans": {
      "intro": "Болашақта неге ұмтыламын.",
      "items": [
        {
          "title": "Мансап",
          "text": "Мақсатым — бағдарламалық қамтамасыз ету саласында жақсы жұмысқа орналасу. Осы салада үнемі дамығым келеді."
        },
        {
          "title": "Отбасы",
          "text": "Отбасын құрғым келеді. Бұл — болашақ жоспарларымның маңызды бөлігі."
        },
        {
          "title": "Қала",
          "text": "Қай қалада тұратынымды әлі шешкен жоқпын. Бұл сұрақ әзірге ашық."
        }
      ]
    },
    "contact": {
      "intro": "Менімен электрондық пошта арқылы хабарласқан ыңғайлы.",
      "email": "Хат жазу",
      "emailNote": "Пошта мекенжайы: кейін қосылады",
      "privacyTitle": "Құпиялылық",
      "privacy": [
        "Сайтта телефон нөмірім, үй мекенжайым және туған күнім жарияланбайды.",
        "Сайтта тіркелу, деректер жинау және бақылау жоқ."
      ]
    }
  },
  "ru": {
    "langName": "Русский",
    "siteName": "Манас Омирби",
    "nav": {
      "home": "Главная",
      "education": "Образование",
      "interests": "Интересы",
      "achievements": "Достижения",
      "plans": "Планы",
      "contact": "Контакты"
    },
    "ui": {
      "menu": "Открыть меню",
      "close": "Закрыть меню",
      "language": "Язык",
      "theme": "Переключить тёмную тему",
      "skip": "Перейти к содержанию",
      "tbd": "Будет добавлено",
      "footer": "Личное портфолио Манаса Омирби",
      "next": "Далее"
    },
    "home": {
      "kicker": "Портфолио студента",
      "name": "Манас Омирби",
      "lead": "Привет! Я студент 3 курса КБТУ по специальности «Вычислительная техника и программное обеспечение». Мне нравится создавать что-то с помощью кода, а в свободное время я играю в игры, смотрю аниме и радуюсь холодному времени года.",
      "facts": [
        {
          "title": "Родился",
          "text": "Шымкент"
        },
        {
          "title": "Вырос",
          "text": "Бейнеу, Западный Казахстан"
        },
        {
          "title": "Учусь",
          "text": "КБТУ, 3 курс"
        }
      ],
      "cta": "Моё образование"
    },
    "education": {
      "intro": "Мой путь от школы в Шымкенте до университета.",
      "subjectsTitle": "Пройденные предметы",
      "items": [
        {
          "title": "КБТУ — Казахстанско-Британский технический университет",
          "text": "Сейчас я учусь на 3 курсе КБТУ по специальности «Вычислительная техника и программное обеспечение». Здесь я изучаю основы программирования, математики и компьютерных систем."
        },
        {
          "title": "Школа № 47, Шымкент",
          "text": "Я родился в Шымкенте, а вырос в Бейнеу на западе Казахстана. Позже мы вернулись в Шымкент, где я окончил школу № 47 и поступил в КБТУ."
        }
      ],
      "subjects": [
        {
          "title": "Основы программирования I и II",
          "text": "Базовые понятия программирования: переменные, условия, циклы, функции."
        },
        {
          "title": "Спортивное программирование ICPC",
          "text": "Решение алгоритмических задач в ограниченное время."
        },
        {
          "title": "Дискретные структуры",
          "text": "Логика, множества, комбинаторика и графы."
        },
        {
          "title": "Алгоритмы и структуры данных",
          "text": "Сортировка, поиск, списки, деревья и графы."
        },
        {
          "title": "Базы данных",
          "text": "Реляционная модель, SQL и проектирование данных."
        },
        {
          "title": "Объектно-ориентированное программирование и проектирование",
          "text": "Классы, наследование, полиморфизм и шаблоны проектирования."
        },
        {
          "title": "Операционные системы и системное программирование",
          "text": "Процессы, память, файловые системы и системные вызовы."
        },
        {
          "title": "Веб-разработка",
          "text": "Основы создания веб-страниц и веб-приложений."
        },
        {
          "title": "Статистика",
          "text": "Анализ данных и основы теории вероятностей."
        },
        {
          "title": "Математический анализ 1 и 2",
          "text": "Пределы, производные, интегралы и ряды."
        },
        {
          "title": "Линейная алгебра",
          "text": "Векторы, матрицы и системы линейных уравнений."
        }
      ]
    },
    "interests": {
      "intro": "Чем я люблю заниматься вне учёбы.",
      "items": [
        {
          "title": "Компьютерные игры",
          "text": "Компьютерные игры — один из моих любимых способов провести свободное время. Так я отдыхаю после учёбы."
        },
        {
          "title": "Аниме",
          "text": "Я люблю смотреть аниме. Это увлечение, к которому я всегда возвращаюсь."
        },
        {
          "title": "Тишина",
          "text": "Я ценю спокойное время наедине с собой. Оно помогает мне отдохнуть и набраться сил."
        },
        {
          "title": "Зима",
          "text": "Зима — моё любимое время года. Я по-настоящему люблю холодный сезон."
        }
      ]
    },
    "achievements": {
      "intro": "То, что я уже успел сделать.",
      "items": [
        {
          "title": "Курс волонтёрства в КБТУ",
          "text": "Прошёл курс волонтёрства в КБТУ."
        }
      ],
      "more": "Новые достижения будут добавляться по мере моего роста."
    },
    "plans": {
      "intro": "К чему я стремлюсь в будущем.",
      "items": [
        {
          "title": "Карьера",
          "text": "Моя цель — получить хорошую работу в сфере разработки программного обеспечения. Я хочу продолжать расти в этой области."
        },
        {
          "title": "Семья",
          "text": "Я хочу создать семью. Это важная часть моих планов на будущее."
        },
        {
          "title": "Город",
          "text": "Где я буду жить, я пока не решил. Город остаётся открытым вопросом."
        }
      ]
    },
    "contact": {
      "intro": "Лучше всего связаться со мной по электронной почте.",
      "email": "Написать письмо",
      "emailNote": "Адрес почты: будет добавлен",
      "privacyTitle": "Конфиденциальность",
      "privacy": [
        "На сайте не публикуются мой номер телефона, домашний адрес и дата рождения.",
        "На сайте нет входа в аккаунт, сбора данных и отслеживания."
      ]
    }
  },
  "en": {
    "langName": "English",
    "siteName": "Manas Omirbi",
    "nav": {
      "home": "Home",
      "education": "Education",
      "interests": "Interests",
      "achievements": "Achievements",
      "plans": "Future plans",
      "contact": "Contact"
    },
    "ui": {
      "menu": "Open menu",
      "close": "Close menu",
      "language": "Language",
      "theme": "Toggle dark mode",
      "skip": "Skip to content",
      "tbd": "To be added",
      "footer": "Personal portfolio of Manas Omirbi",
      "next": "Next"
    },
    "home": {
      "kicker": "Student portfolio",
      "name": "Manas Omirbi",
      "lead": "Hi! I'm a 3rd-year student at KBTU, studying Computer Engineering and Software. I like building things with code, and in my free time I play games, watch anime and enjoy the cold season.",
      "facts": [
        {
          "title": "Born in",
          "text": "Shymkent"
        },
        {
          "title": "Grew up in",
          "text": "Beyneu, western Kazakhstan"
        },
        {
          "title": "Studying at",
          "text": "KBTU, 3rd year"
        }
      ],
      "cta": "See my education"
    },
    "education": {
      "intro": "My path from school in Shymkent to university.",
      "subjectsTitle": "Completed subjects",
      "items": [
        {
          "title": "KBTU — Kazakh-British Technical University",
          "text": "I'm now in my 3rd year at KBTU, majoring in Computer Engineering and Software. This is where I learn the foundations of programming, mathematics and computer systems."
        },
        {
          "title": "School No. 47, Shymkent",
          "text": "I was born in Shymkent and grew up in Beyneu, in western Kazakhstan. Later my family returned to Shymkent, where I graduated from School No. 47 and then entered KBTU."
        }
      ],
      "subjects": [
        {
          "title": "Programming Principles I and II",
          "text": "Core programming concepts: variables, conditions, loops and functions."
        },
        {
          "title": "ICPC Competitive Programming",
          "text": "Solving algorithmic problems under time limits."
        },
        {
          "title": "Discrete Structures",
          "text": "Logic, sets, combinatorics and graphs."
        },
        {
          "title": "Algorithms and Data Structures",
          "text": "Sorting, searching, lists, trees and graphs."
        },
        {
          "title": "Databases",
          "text": "The relational model, SQL and data design."
        },
        {
          "title": "Object-Oriented Programming and Design",
          "text": "Classes, inheritance, polymorphism and design patterns."
        },
        {
          "title": "Operating Systems and System Programming",
          "text": "Processes, memory, file systems and system calls."
        },
        {
          "title": "Web Development",
          "text": "Basics of building web pages and web applications."
        },
        {
          "title": "Statistics",
          "text": "Data analysis and the basics of probability."
        },
        {
          "title": "Calculus 1 and 2",
          "text": "Limits, derivatives, integrals and series."
        },
        {
          "title": "Linear Algebra",
          "text": "Vectors, matrices and systems of linear equations."
        }
      ]
    },
    "interests": {
      "intro": "What I enjoy when I'm not studying.",
      "items": [
        {
          "title": "Computer games",
          "text": "Playing computer games is one of my favourite ways to spend free time. It's how I relax after studying."
        },
        {
          "title": "Anime",
          "text": "I enjoy watching anime. It's a hobby I always come back to."
        },
        {
          "title": "Quiet time",
          "text": "I value quiet time on my own. It helps me rest and recharge."
        },
        {
          "title": "Winter",
          "text": "Winter is my favourite season. I truly love the cold time of year."
        }
      ]
    },
    "achievements": {
      "intro": "Things I have completed so far.",
      "items": [
        {
          "title": "Volunteering course at KBTU",
          "text": "Completed a volunteering course at KBTU."
        }
      ],
      "more": "More achievements will be added as I grow."
    },
    "plans": {
      "intro": "What I'm aiming for in the future.",
      "items": [
        {
          "title": "Career",
          "text": "My goal is to get a good job as a software professional. I want to keep growing in this field."
        },
        {
          "title": "Family",
          "text": "I want to start a family. It's an important part of my plans for the future."
        },
        {
          "title": "City",
          "text": "I haven't decided where I will live yet. The city is still open."
        }
      ]
    },
    "contact": {
      "intro": "The best way to reach me is by email.",
      "email": "Write an email",
      "emailNote": "Email address: to be added",
      "privacyTitle": "Privacy",
      "privacy": [
        "This site does not publish my phone number, home address or date of birth.",
        "There is no login, no data collection and no tracking on this site."
      ]
    }
  }
};

export const pageTitle = (lang: Lang, key: PageKey) => `${content[lang].nav[key]} — ${content[lang].siteName}`;
