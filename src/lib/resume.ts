import type {
  CareerStep,
  ContactChannel,
  ExperienceRole,
  Fact,
  Project,
  SkillGroup,
} from "@/lib/types";

export const profile = {
  name: ["Максим", "Швец"] as const,
  role: "Senior Frontend-разработчик / инженер",
  stack: "Angular, React, TypeScript · дизайн-системы · Node.js",
  title: "Максим Швец — Senior Frontend-разработчик",
  description:
    "Senior Frontend-разработчик, 10 лет в коммерции: финтех, платежи, высоконагруженный беттинг. Angular, React, TypeScript, дизайн-системы, Node.js.",
  location: "Гомель, Беларусь · удалённо или переезд",
  birthDate: "1994-06-22",
  phoneDisplay: "+375 44 732 04 64",
  phoneHref: "+375447320464",
  email: "maximshvec65@gmail.com",
  telegram: "fennyka",
  githubLogin: "MaximShvec",
} as const;

export const about =
  "Senior Frontend-разработчик, 10 лет в коммерции: финтех, платежи, высоконагруженный беттинг. **Angular, React, TypeScript**, дизайн-системы и бэкенд на **Node.js**; перевожу систему с AngularJS на Nuxt.js и React, с 2025 года работаю с AI-агентами.";

export const contacts: ContactChannel[] = [
  {
    kind: "phone",
    label: "M",
    value: profile.phoneDisplay,
    href: `tel:${profile.phoneHref}`,
  },
  {
    kind: "email",
    label: "E",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    kind: "telegram",
    label: "TG",
    value: `@${profile.telegram}`,
    href: `https://t.me/${profile.telegram}`,
  },
];

export const careerSummary = "От фрилансера до Senior за 10 лет";

export const career: CareerStep[] = [
  { year: "2017", level: "Intern", role: "Frontend-разработчик", companies: "SlicePlanet" },
  { year: "2018", level: "Junior", role: "Frontend-разработчик", companies: "SlicePlanet, HiSmith" },
  { year: "2018", level: "Middle", role: "Frontend-разработчик", companies: "CORE IT, SoftCorp" },
  { year: "2023", level: "Senior", role: "Frontend-разработчик", companies: "CORE IT, по н.в." },
];

const coreIt = {
  company: "CORE IT",
  link: { href: "https://core.lv", host: "core.lv" },
};

export const experience: ExperienceRole[] = [
  {
    title: "Senior Frontend-разработчик / инженер",
    employments: [
      {
        ...coreIt,
        details: ["IT-компания", "Рига, Латвия, удалённо", "2023 – н.в.", "Senior"],
      },
      {
        ...coreIt,
        details: ["IT-компания", "Рига, Латвия, удалённо", "апр 2021 – 2023", "Middle / Middle+"],
      },
    ],
    tasks: [
      "Фронтенд **BalancePay**: лендинг и личный кабинет международной платёжной платформы.",
      "Переиспользуемые производительные компоненты и **UI-kit (дизайн-система)** на Angular и React; WCAG, ARIA.",
      "Поддержка старой системы на **AngularJS** и параллельная миграция на **Nuxt.js и React с TypeScript**.",
      "REST API, парсеры и серверная логика на **Node.js и Express**; MySQL, PostgreSQL, Python.",
      "**CI/CD** на GitHub Actions и GitLab CI; Docker, Nginx, Linux; код-ревью, Jest, Cypress, Scrum.",
    ],
    achievements: [
      "**Awwwards Site of the Day** 2023 за The Beyond: ведущий фронтенд, архитектура с нуля.",
      "Миграция с AngularJS: задачи в Jira закрываются на **23,7% быстрее** оценок PM.",
      "Дизайн-система: **120+ компонентов, 500+ требований, 200 токенов** (цвет, типографика, иконки, фоны).",
      "Переход на Next.js с SSR: время браузерной сессии выросло **более чем в 2,5 раза**.",
      "BalancePay: **1 000 активных пользователей** и **$100K+** платежей в месяц; кабинет за 32 недели.",
      "AI-агенты с 2025 года (Claude Code, Codex): время разработки **−30%**, с 1 до **3+ задач в неделю**.",
    ],
  },
  {
    title: "Middle Frontend-разработчик",
    employments: [
      {
        company: "SoftCorp",
        link: { href: "https://softcorp.by", host: "softcorp.by" },
        details: ["разработка ПО", "Гомель, Беларусь", "дек 2020 – мар 2021"],
      },
    ],
    tasks: [
      "Фронтенд на **React** для **1xBet**, высоконагруженной беттинг-платформы.",
      "Вёрстка по макетам в виде переиспользуемых React-компонентов; адаптив и кроссбраузерность.",
    ],
    achievements: [
      "Продукт на **60 языках** с **5M+ посетителей в месяц**.",
      "React-компоненты для **100+ страниц** высоконагруженного продукта.",
    ],
  },
  {
    title: "Middle Frontend-разработчик",
    employments: [
      {
        ...coreIt,
        details: ["IT-компания", "Рига, Латвия, удалённо", "дек 2018 – ноя 2020"],
      },
    ],
    tasks: [
      "Разработка, запуск и поддержка сайтов и веб-приложений для зарубежных клиентов.",
      "Компоненты на **Vue.js**, формы, калькуляторы и каталоги с интеграцией API.",
    ],
    achievements: [
      "Запустил **15+ сайтов и веб-приложений** для клиентов из **7 стран**.",
      "Перевёл **47 экранов** на компоненты Vue.js.",
    ],
  },
  {
    title: "Junior Frontend-разработчик",
    employments: [
      {
        company: "HiSmith",
        link: { href: "https://hismith.ru", host: "hismith.ru" },
        details: ["Москва, Россия", "июн 2018 – ноя 2018"],
      },
      {
        company: "SlicePlanet",
        link: {
          href: "https://www.linkedin.com/company/sliceplanet",
          host: "linkedin.com/company/sliceplanet",
        },
        details: ["Запорожье, Украина", "сен 2017 – май 2018", "стажёр, затем Junior"],
      },
      {
        company: "Фриланс-проекты",
        details: ["Гомель, Беларусь", "июн 2016 – сен 2017", "фрилансер"],
      },
    ],
    tasks: [
      "Адаптивная pixel-perfect вёрстка по Figma, PSD и AI: HTML5, CSS3, SCSS, Less, Pug, BEM, jQuery.",
      "Код под WordPress, Bitrix и OpenCart; сборка Gulp и Webpack.",
    ],
    achievements: [
      "Сдал **4 проекта**; за 2 года вырос от фрилансера до стажёра и Junior.",
      "Спецпроект Sports.ru: промо-страница для медиа с **~15M посетителей в месяц**.",
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items:
      "TypeScript, JavaScript (ES5, ES6+), Angular, AngularJS, React, React Native, Redux, Next.js, Nuxt.js, SSR, Vue.js, TanStack Query, HTML5, CSS3, SCSS, Less, BEM, jQuery",
  },
  {
    title: "Дизайн-системы",
    items:
      "Компонентный подход, переиспользуемые UI-компоненты, UI-kit, доступность (WCAG, ARIA), работа с UX-дизайнерами",
  },
  {
    title: "Backend",
    items: "Node.js, Express, REST API, интеграция API, Python, PHP, SQL, MySQL, PostgreSQL",
  },
  {
    title: "DevOps",
    items:
      "CI/CD (GitHub Actions, GitLab CI), автоматизация деплоя, Docker, Nginx, Linux, SSH, DNS, SSL",
  },
  {
    title: "Качество",
    items:
      "Чистый код, best practices, код-ревью, тесты на Jest и Cypress, ESLint, Prettier, производительность, Core Web Vitals, безопасность (XSS, CSRF)",
  },
  {
    title: "Инструменты",
    items:
      "Git, GitHub, GitLab, Webpack, Vite, Gulp, Figma, JetBrains IDEs, AI-агенты (Claude Code, Codex), Agile, Scrum",
  },
];

export const projects: Project[] = [
  {
    name: "The Beyond",
    description: "Awwwards Site of the Day · ведущий фронтенд, с нуля",
    href: "https://www.awwwards.com/sites/the-beyond",
    host: "awwwards.com/sites/the-beyond",
  },
  {
    name: "BalancePay",
    description: "международная платёжная платформа · лендинг и кабинет",
    href: "https://balancepay.org",
    host: "balancepay.org",
  },
  {
    name: "AnyDayCharter",
    description: "аренда яхт · каталог с фильтрами, интеграция с бэкендом",
    href: "https://anydaycharter.com",
    host: "anydaycharter.com",
  },
];

export const education: Fact = {
  title: "ГГТУ им. П. О. Сухого",
  text: "Гуманитарно-экономический факультет, неоконченное высшее",
};

export const languages: Fact[] = [
  { title: "Русский", text: "родной" },
  { title: "Белорусский", text: "родной" },
  { title: "Английский", text: "B2 (upper-intermediate)" },
];
