/* DHAPK — standalone mobile harness client.
 * No runtime dependency on deepseek-ai/deepseek-harness.
 * Native Capacitor plugins are discovered through window.Capacitor, so this file
 * also runs as a plain PWA on GitHub Pages.
 */

const CONFIG = window.DHAPK_CONFIG || {
  appName: 'DHAPK',
  pagesUrl: 'https://alfagideon.github.io/DHAPK/',
  basePath: '/DHAPK/',
  version: '0.1.0',
  buildTime: new Date().toISOString(),
  commit: 'local',
  runNumber: '0',
  ref: 'local',
  apkUrl: './DHAPK.apk',
  apkMetaUrl: './apk-meta.json',
  assetLinksUrl: './.well-known/assetlinks.json',
  repositoryUrl: 'https://github.com/AlfaGideon/DHAPK',
};

const CAP = window.Capacitor || null;
const isNative =
  typeof CAP?.isNativePlatform === 'function'
    ? CAP.isNativePlatform()
    : Boolean(CAP?.isNativePlatform || CAP?.platform === 'android');
const Plugins = CAP?.Plugins || {};

const STORAGE_KEY = 'dhapk.state.v1';
const THEME_KEY = 'dhapk.theme';
const LANG_KEY = 'dhapk.lang';

const I18N = {
  ru: {
    tagline: 'Мобильный хаб агентов',
    newChat: 'Новый чат',
    searchSessions: 'Поиск сессий',
    localDemo: 'Локальное демо',
    connectHost: 'Подключить хост',
    connectHostShort: 'Подключить',
    demoBanner:
      'Сейчас включено автономное демо: сессии и ответы работают прямо на устройстве, без сервера.',
    messagePlaceholder: 'Напишите сообщение…',
    enterToSend: 'Enter — отправить',
    demoNote:
      'Демо не обращается к моделям и не запускает инструменты. Для реального хаба укажите адрес своего хоста.',
    pluginsTitle: 'Плагины',
    pluginsSubtitle: 'Возможности автономного клиента',
    pluginsNotice:
      'Переключатели ниже управляют только локальным интерфейсом. Реальные плагины, файлы и инструменты требуют запущенного хоста dsh.',
    settingsTitle: 'Настройки',
    settingsSubtitle: 'Внешний вид, модель и сборка APK',
    appearance: 'Оформление',
    theme: 'Тема',
    themeSystem: 'Системная',
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    language: 'Язык',
    modelSection: 'Модель',
    model: 'Движок ответов',
    tone: 'Стиль ответа',
    toneBalanced: 'Сбалансированный',
    toneConcise: 'Краткий',
    toneDetailed: 'Подробный',
    modelHint:
      'Все движки здесь локальные и демонстрационные. Они меняют скорость и стиль ответа, но не делают сетевых запросов.',
    androidApp: 'Android APK',
    apkHint:
      'APK содержит локальную копию этой сборки и работает офлайн. Свежая версия публикуется вашим GitHub Action рядом с сайтом на GitHub Pages.',
    apkPending: 'APK появится после первого успешного запуска GitHub Action.',
    downloadApk: 'Скачать APK',
    about: 'О проекте',
    aboutText:
      'DHAPK — независимый мобильный клиент, созданный специально для этого репозитория. Он не является частью DeepSeek Harness, не содержит его кода и не подключается к чужому репозиторию. APK хранит интерфейс локально, а GitHub Pages служит веб-версией и страницей загрузки.',
    localData: 'Локальные данные',
    localDataText:
      'Сессии, настройки и адрес хоста хранятся только в localStorage этого браузера или WebView.',
    clearData: 'Очистить данные',
    connectionTitle: 'Подключение',
    connectionSubtitle: 'Локальное демо или ваш собственный хост',
    standaloneTitle: 'Приложение работает из вашего репозитория',
    standaloneText:
      'Исходники и сборка находятся в AlfaGideon/DHAPK. Веб-версия опубликована на GitHub Pages, а APK содержит локальную копию интерфейса и работает офлайн.',
    hostUrl: 'Адрес хоста',
    hostUrlHint:
      'Необязательно. Вставьте токенизированную ссылку из настроек вашего dsh web, чтобы открыть реальный хост.',
    hostUrlPlaceholder: 'https://192.168.1.10:3080/?token=…',
    openHost: 'Открыть хост',
    paste: 'Вставить',
    clear: 'Очистить',
    currentHost: 'Текущий режим',
    useDemo: 'Использовать локальное демо',
    security: 'Безопасность',
    security1: 'Разрешены только адреса http:// и https://.',
    security2: 'HTTP по локальной сети не шифрует токен — используйте HTTPS или доверенный туннель.',
    security3: 'В APK внешний хост открывается через системный браузер/Custom Tab, а не в iframe.',
    security4: 'Токен и адрес хоста сохраняются только локально и никуда не отправляются этим демо.',
    navChat: 'Чат',
    navSessions: 'Сессии',
    navPlugins: 'Плагины',
    navSettings: 'Настройки',
    untitledSession: 'Новая сессия',
    firstSessionTitle: 'Знакомство',
    welcomeMessage:
      'Привет! Я автономная демо-версия DHAPK.\n\n- Интерфейс оптимизирован под Android.\n- Сессии сохраняются локально.\n- APK и сайт собираются из вашего репозитория.\n\nСпросите меня про **APK**, **GitHub Pages**, **GitHub Actions** или **подключение хоста**.',
    newSessionWelcome: 'Новая сессия готова. Напишите первое сообщение.',
    deleteSession: 'Удалить сессию',
    confirmDelete: 'Удалить эту сессию?',
    confirmClear: 'Удалить все локальные сессии и настройки?',
    sessionDeleted: 'Сессия удалена',
    dataCleared: 'Локальные данные очищены',
    copied: 'Скопировано',
    copyFailed: 'Не удалось скопировать',
    stopped: 'Генерация остановлена',
    voiceUnsupported: 'Голосовой ввод недоступен в этом браузере',
    voiceListening: 'Слушаю…',
    hostInvalid: 'Введите корректный адрес, начинающийся с http:// или https://.',
    httpWarning: 'Предупреждение: HTTP передаёт токен без шифрования. Используйте HTTPS.',
    hostOpened: 'Хост открыт',
    hostStored: 'Адрес хоста сохранён',
    demoMode: 'Локальное демо',
    hostMode: 'Внешний хост',
    hostConfigured: 'хост настроен',
    nativeMode: 'Android APK',
    webMode: 'GitHub Pages',
    pasteFailed: 'Не удалось прочитать буфер обмена',
    pastePrompt: 'Вставьте адрес хоста:',
    apkUnavailable: 'APK пока не опубликован',
    apkReady: 'APK готов к установке',
    version: 'Версия',
    build: 'Сборка',
    builtAt: 'Собрано',
    commit: 'Коммит',
    size: 'Размер',
    sha256: 'SHA-256',
    send: 'Отправить',
    stop: 'Остановить',
    pluginTagCore: 'ядро',
    pluginTagUi: 'интерфейс',
    pluginTagDemo: 'демо',
    pluginTagExperimental: 'эксперимент',
    pluginEnabled: 'Включено',
    pluginDisabled: 'Выключено',
    detailedExtra:
      'Если кратко: веб-часть живёт в `web/`, сборка создаёт `dist/`, Capacitor упаковывает её в `android/`, а workflow публикует сайт и APK. Для реальной работы агента нужен отдельный сервер, который вы запускаете сами.',
  },
  en: {
    tagline: 'Mobile agent hub',
    newChat: 'New chat',
    searchSessions: 'Search sessions',
    localDemo: 'Local demo',
    connectHost: 'Connect host',
    connectHostShort: 'Connect',
    demoBanner:
      'Standalone demo is active: sessions and replies run entirely on this device, without a server.',
    messagePlaceholder: 'Write a message…',
    enterToSend: 'Enter to send',
    demoNote:
      'The demo does not call models or run tools. Enter your own host address to use a real harness.',
    pluginsTitle: 'Plugins',
    pluginsSubtitle: 'Standalone client capabilities',
    pluginsNotice:
      'The switches below only control the local UI. Real plugins, files, and tools require a running dsh host.',
    settingsTitle: 'Settings',
    settingsSubtitle: 'Appearance, model, and APK build',
    appearance: 'Appearance',
    theme: 'Theme',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    language: 'Language',
    modelSection: 'Model',
    model: 'Reply engine',
    tone: 'Response style',
    toneBalanced: 'Balanced',
    toneConcise: 'Concise',
    toneDetailed: 'Detailed',
    modelHint:
      'All engines here are local demos. They change speed and style, but make no network requests.',
    androidApp: 'Android APK',
    apkHint:
      'The APK bundles a local copy of this build and works offline. Your GitHub Action publishes the latest version next to this site on GitHub Pages.',
    apkPending: 'The APK will appear after the first successful GitHub Action run.',
    downloadApk: 'Download APK',
    about: 'About',
    aboutText:
      'DHAPK is an independent mobile client built specifically for this repository. It is not part of DeepSeek Harness, contains none of its code, and never connects to that repository. The APK stores the UI locally, while GitHub Pages serves the web version and download page.',
    localData: 'Local data',
    localDataText:
      'Sessions, settings, and the host address are stored only in this browser/WebView localStorage.',
    clearData: 'Clear data',
    connectionTitle: 'Connection',
    connectionSubtitle: 'Local demo or your own host',
    standaloneTitle: 'This app runs from your repository',
    standaloneText:
      'The source and build live in AlfaGideon/DHAPK. The web version is published on GitHub Pages, while the APK bundles a local copy of the UI and works offline.',
    hostUrl: 'Host address',
    hostUrlHint:
      'Optional. Paste a tokenized URL from your dsh web settings to open a real host.',
    hostUrlPlaceholder: 'https://192.168.1.10:3080/?token=…',
    openHost: 'Open host',
    paste: 'Paste',
    clear: 'Clear',
    currentHost: 'Current mode',
    useDemo: 'Use local demo',
    security: 'Security',
    security1: 'Only http:// and https:// addresses are allowed.',
    security2: 'Plain HTTP on a LAN exposes the token — prefer HTTPS or a trusted tunnel.',
    security3: 'In the APK an external host opens in the system browser/Custom Tab, not an iframe.',
    security4: 'The token and host address stay local; this demo sends them nowhere.',
    navChat: 'Chat',
    navSessions: 'Sessions',
    navPlugins: 'Plugins',
    navSettings: 'Settings',
    untitledSession: 'New session',
    firstSessionTitle: 'Getting started',
    welcomeMessage:
      'Hi! I am the standalone DHAPK demo.\n\n- The UI is optimized for Android.\n- Sessions are stored locally.\n- The site and APK are built from your repository.\n\nAsk me about **APK**, **GitHub Pages**, **GitHub Actions**, or **connecting a host**.',
    newSessionWelcome: 'New session ready. Write your first message.',
    deleteSession: 'Delete session',
    confirmDelete: 'Delete this session?',
    confirmClear: 'Delete all local sessions and settings?',
    sessionDeleted: 'Session deleted',
    dataCleared: 'Local data cleared',
    copied: 'Copied',
    copyFailed: 'Could not copy',
    stopped: 'Generation stopped',
    voiceUnsupported: 'Voice input is not available in this browser',
    voiceListening: 'Listening…',
    hostInvalid: 'Enter a valid address starting with http:// or https://.',
    httpWarning: 'Warning: HTTP sends the token without encryption. Use HTTPS.',
    hostOpened: 'Host opened',
    hostStored: 'Host address saved',
    demoMode: 'Local demo',
    hostMode: 'External host',
    hostConfigured: 'host configured',
    nativeMode: 'Android APK',
    webMode: 'GitHub Pages',
    pasteFailed: 'Could not read the clipboard',
    pastePrompt: 'Paste the host address:',
    apkUnavailable: 'APK is not published yet',
    apkReady: 'APK is ready to install',
    version: 'Version',
    build: 'Build',
    builtAt: 'Built at',
    commit: 'Commit',
    size: 'Size',
    sha256: 'SHA-256',
    send: 'Send',
    stop: 'Stop',
    pluginTagCore: 'core',
    pluginTagUi: 'ui',
    pluginTagDemo: 'demo',
    pluginTagExperimental: 'experimental',
    pluginEnabled: 'Enabled',
    pluginDisabled: 'Disabled',
    detailedExtra:
      'In short: the web app lives in `web/`, the build creates `dist/`, Capacitor wraps it in `android/`, and the workflow publishes the site and APK. A real agent still needs a separate server that you run yourself.',
  },
};

const PLUGIN_DEFS = [
  {
    id: 'sessions',
    icon: '▤',
    title: { ru: 'Сессии', en: 'Sessions' },
    desc: {
      ru: 'Локальная история диалогов, поиск и переключение.',
      en: 'Local chat history, search, and switching.',
    },
    tag: 'pluginTagCore',
    enabled: true,
  },
  {
    id: 'composer',
    icon: '✎',
    title: { ru: 'Композер', en: 'Composer' },
    desc: {
      ru: 'Мобильная клавиатура, вложения и отправка по Enter.',
      en: 'Mobile keyboard, attachments, and Enter-to-send.',
    },
    tag: 'pluginTagUi',
    enabled: true,
  },
  {
    id: 'theme',
    icon: '◐',
    title: { ru: 'Темы', en: 'Themes' },
    desc: {
      ru: 'Светлая и тёмная тема с учётом системной настройки.',
      en: 'Light and dark themes with system preference support.',
    },
    tag: 'pluginTagUi',
    enabled: true,
  },
  {
    id: 'offline',
    icon: '⇩',
    title: { ru: 'Офлайн-кэш', en: 'Offline cache' },
    desc: {
      ru: 'Service Worker кэширует оболочку приложения после первого открытия.',
      en: 'A Service Worker caches the app shell after the first visit.',
    },
    tag: 'pluginTagCore',
    enabled: true,
  },
  {
    id: 'voice',
    icon: '◉',
    title: { ru: 'Голосовой ввод', en: 'Voice input' },
    desc: {
      ru: 'Использует Web Speech API, если его поддерживает WebView.',
      en: 'Uses the Web Speech API when the WebView supports it.',
    },
    tag: 'pluginTagExperimental',
    enabled: false,
  },
  {
    id: 'remote',
    icon: '↗',
    title: { ru: 'Внешний хост', en: 'External host' },
    desc: {
      ru: 'Открывает ваш собственный dsh web через системный браузер.',
      en: 'Opens your own dsh web through the system browser.',
    },
    tag: 'pluginTagDemo',
    enabled: true,
  },
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const els = {
  sidebar: $('#sidebar'),
  sidebarScrim: $('#sidebarScrim'),
  closeSidebarButton: $('#closeSidebarButton'),
  menuButton: $('#menuButton'),
  newChatButton: $('#newChatButton'),
  sessionSearch: $('#sessionSearch'),
  sessionList: $('#sessionList'),
  sidebarConnectionButton: $('#sidebarConnectionButton'),
  topbarTitle: $('#topbarTitle'),
  topbarSubtitle: $('#topbarSubtitle'),
  themeButton: $('#themeButton'),
  themeIcon: $('#themeIcon'),
  topbarConnectionButton: $('#topbarConnectionButton'),
  demoBanner: $('#demoBanner'),
  bannerConnectButton: $('#bannerConnectButton'),
  dismissDemoBanner: $('#dismissDemoBanner'),
  messages: $('#messages'),
  composerForm: $('#composerForm'),
  composerInput: $('#composerInput'),
  fileInput: $('#fileInput'),
  attachButton: $('#attachButton'),
  voiceButton: $('#voiceButton'),
  attachmentChip: $('#attachmentChip'),
  sendButton: $('#sendButton'),
  sendIcon: $('#sendIcon'),
  pluginGrid: $('#pluginGrid'),
  pluginsConnectButton: $('#pluginsConnectButton'),
  themeSelect: $('#themeSelect'),
  languageSelect: $('#languageSelect'),
  modelSelect: $('#modelSelect'),
  toneSelect: $('#toneSelect'),
  apkMeta: $('#apkMeta'),
  apkDownload: $('#apkDownload'),
  apkSha: $('#apkSha'),
  buildMeta: $('#buildMeta'),
  repoLink: $('#repoLink'),
  clearDataButton: $('#clearDataButton'),
  hostUrlInput: $('#hostUrlInput'),
  hostUrlValidation: $('#hostUrlValidation'),
  openHostButton: $('#openHostButton'),
  pasteHostButton: $('#pasteHostButton'),
  clearHostButton: $('#clearHostButton'),
  currentHost: $('#currentHost'),
  useDemoButton: $('#useDemoButton'),
  bottomSessionsButton: $('#bottomSessionsButton'),
  toast: $('#toast'),
};

let state;
let currentView = 'chat';
let streaming = false;
let streamToken = 0;
let attachments = [];
let toastTimer = 0;
let apkMetaLoaded = false;
let recognition = null;

function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Storage can be unavailable in private WebViews. */
  }
}

function uid() {
  return globalThis.crypto?.randomUUID?.() || `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function t(key, vars = {}) {
  const dict = I18N[state?.lang] || I18N[safeGet(LANG_KEY)] || I18N.ru;
  let value = dict[key] || I18N.ru[key] || key;
  for (const [name, replacement] of Object.entries(vars)) {
    value = value.replaceAll(`{${name}}`, String(replacement));
  }
  return value;
}

function truncate(value, max = 42) {
  const clean = String(value).replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);
}

function renderMarkdown(source) {
  const blocks = [];
  let text = String(source || '').replace(/\r\n/g, '\n');

  text = text.replace(/```([\w-]*)\n?([\s\S]*?)```/g, (_match, _lang, code) => {
    const index = blocks.push(`<pre><code>${escapeHtml(code.replace(/\n$/, ''))}</code></pre>`) - 1;
    return `\u0000BLOCK${index}\u0000`;
  });

  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  html = html.replace(
    /(https?:\/\/[^\s<]+)/g,
    (url) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`,
  );

  const lines = html.split('\n');
  let out = '';
  let listType = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^\u0000BLOCK\d+\u0000$/.test(trimmed)) {
      if (listType) out += `</${listType}>`;
      listType = null;
      out += trimmed;
      continue;
    }

    const bullet = line.match(/^\s*[-*]\s+(.+)$/);
    const numbered = line.match(/^\s*\d+\.\s+(.+)$/);
    if (bullet || numbered) {
      const nextType = bullet ? 'ul' : 'ol';
      if (listType !== nextType) {
        if (listType) out += `</${listType}>`;
        out += `<${nextType}>`;
        listType = nextType;
      }
      out += `<li>${(bullet || numbered)[1]}</li>`;
      continue;
    }

    if (listType) {
      out += `</${listType}>`;
      listType = null;
    }
    if (trimmed) out += `<p>${line}</p>`;
  }

  if (listType) out += `</${listType}>`;
  return out.replace(/\u0000BLOCK(\d+)\u0000/g, (_match, index) => blocks[Number(index)] || '');
}

function formatTime(timestamp) {
  try {
    return new Intl.DateTimeFormat(state.lang === 'ru' ? 'ru-RU' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(timestamp));
  } catch {
    return '';
  }
}

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat(state.lang === 'ru' ? 'ru-RU' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(value));
  } catch {
    return String(value || '—');
  }
}

function formatBytes(value) {
  const bytes = Number(value);
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const units = ['B', 'KB', 'MB', 'GB'];
  let index = 0;
  let size = bytes;
  while (size >= 1024 && index < units.length - 1) {
    size /= 1024;
    index += 1;
  }
  return `${size.toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function makeSession(title, welcome) {
  const now = Date.now();
  return {
    id: uid(),
    title,
    autoTitle: false,
    createdAt: now,
    updatedAt: now,
    messages: welcome
      ? [{ id: uid(), role: 'assistant', content: welcome, createdAt: now }]
      : [],
  };
}

function createDefaultState() {
  const lang = safeGet(LANG_KEY) || 'ru';
  const theme = safeGet(THEME_KEY) || 'system';
  const dict = I18N[lang] || I18N.ru;
  const session = makeSession(dict.firstSessionTitle, dict.welcomeMessage);
  const plugins = Object.fromEntries(PLUGIN_DEFS.map((plugin) => [plugin.id, plugin.enabled]));
  return {
    theme,
    lang,
    model: 'demo-local',
    tone: 'balanced',
    hostUrl: '',
    bannerDismissed: false,
    plugins,
    sessions: [session],
    activeSessionId: session.id,
  };
}

function loadState() {
  const defaults = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const sessions = Array.isArray(parsed.sessions) && parsed.sessions.length
      ? parsed.sessions.map((session) => ({
          ...session,
          autoTitle: Boolean(session.autoTitle),
          messages: Array.isArray(session.messages) ? session.messages : [],
        }))
      : defaults.sessions;
    const activeSessionId = sessions.some((session) => session.id === parsed.activeSessionId)
      ? parsed.activeSessionId
      : sessions[0].id;
    return {
      ...defaults,
      ...parsed,
      lang: I18N[parsed.lang] ? parsed.lang : defaults.lang,
      theme: ['system', 'light', 'dark'].includes(parsed.theme) ? parsed.theme : defaults.theme,
      plugins: { ...defaults.plugins, ...(parsed.plugins || {}) },
      sessions,
      activeSessionId,
    };
  } catch {
    return defaults;
  }
}

function saveState() {
  safeSet(STORAGE_KEY, JSON.stringify(state));
  safeSet(THEME_KEY, state.theme);
  safeSet(LANG_KEY, state.lang);
}

function activeSession() {
  return state.sessions.find((session) => session.id === state.activeSessionId) || state.sessions[0];
}

function resolveTheme(preference) {
  if (preference === 'dark') return 'dark';
  if (preference === 'light') return 'light';
  return globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function pluginCall(name, method, options) {
  const plugin = Plugins[name];
  if (!plugin || typeof plugin[method] !== 'function') return Promise.resolve(null);
  try {
    return Promise.resolve(plugin[method](options)).catch(() => null);
  } catch {
    return Promise.resolve(null);
  }
}

function applyTheme() {
  const resolved = resolveTheme(state.theme);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
  safeSet(THEME_KEY, state.theme);
  els.themeIcon?.setAttribute('href', resolved === 'dark' ? '#i-sun' : '#i-moon');
  $$('meta[name="theme-color"]').forEach((meta) => {
    meta.content = resolved === 'dark' ? '#0B1020' : '#F6F7FB';
  });
  pluginCall('StatusBar', 'setStyle', { style: resolved === 'dark' ? 'DARK' : 'LIGHT' });
  pluginCall('StatusBar', 'setBackgroundColor', {
    color: resolved === 'dark' ? '#0B1020' : '#F6F7FB',
  });
}

function applyI18n() {
  document.documentElement.lang = state.lang;
  document.title = `DHAPK — ${t('tagline')}`;
  $$('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  $$('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  updateTopbar();
}

function updateTopbar() {
  const titles = {
    chat: activeSession()?.title || 'DHAPK',
    plugins: t('pluginsTitle'),
    settings: t('settingsTitle'),
    connection: t('connectionTitle'),
  };
  els.topbarTitle.textContent = titles[currentView] || 'DHAPK';
  els.topbarSubtitle.textContent =
    currentView === 'chat'
      ? `${isNative ? t('nativeMode') : t('webMode')} · ${state.hostUrl ? t('hostConfigured') : t('localDemo')}`
      : t('tagline');
}

function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 2600);
}

function isMobileLayout() {
  return globalThis.matchMedia?.('(max-width: 840px)').matches ?? false;
}

function openSidebar() {
  if (!isMobileLayout()) {
    els.sessionSearch.focus();
    return;
  }
  els.sidebar.classList.add('is-open');
  els.sidebarScrim.hidden = false;
}

function closeSidebar() {
  els.sidebar.classList.remove('is-open');
  els.sidebarScrim.hidden = true;
}

function setView(view) {
  currentView = ['chat', 'plugins', 'settings', 'connection'].includes(view) ? view : 'chat';
  const ids = {
    chat: '#chatView',
    plugins: '#pluginsView',
    settings: '#settingsView',
    connection: '#connectionView',
  };
  Object.entries(ids).forEach(([name, selector]) => {
    $(selector).hidden = name !== currentView;
  });
  $$('.bottom-nav__item[data-view]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.view === currentView);
  });
  closeSidebar();
  updateTopbar();

  if (currentView === 'plugins') renderPlugins();
  if (currentView === 'settings') {
    renderSettings();
    loadApkMeta();
  }
  if (currentView === 'connection') renderConnection();
  if (currentView === 'chat') requestAnimationFrame(() => els.messages.scrollTo({ top: els.messages.scrollHeight }));
}

function renderSessions() {
  const query = els.sessionSearch.value.trim().toLowerCase();
  const sessions = [...state.sessions]
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    .filter((session) => {
      if (!query) return true;
      const haystack = `${session.title}\n${(session.messages || []).map((m) => m.content).join('\n')}`;
      return haystack.toLowerCase().includes(query);
    });

  els.sessionList.replaceChildren();
  if (!sessions.length) {
    const empty = document.createElement('div');
    empty.className = 'session-empty';
    empty.textContent = state.lang === 'ru' ? 'Ничего не найдено' : 'Nothing found';
    els.sessionList.append(empty);
    return;
  }

  for (const session of sessions) {
    const item = document.createElement('div');
    item.className = 'session-item';
    if (session.id === state.activeSessionId) item.classList.add('is-active');
    item.tabIndex = 0;
    item.setAttribute('role', 'button');

    const title = document.createElement('span');
    title.className = 'session-item__title';
    title.textContent = session.title || t('untitledSession');

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'icon-button session-item__delete';
    del.setAttribute('aria-label', t('deleteSession'));
    del.innerHTML = '<svg><use href="#i-trash"></use></svg>';
    del.addEventListener('click', (event) => {
      event.stopPropagation();
      deleteSession(session.id);
    });

    const select = () => selectSession(session.id);
    item.addEventListener('click', select);
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        select();
      }
    });

    item.append(title, del);
    els.sessionList.append(item);
  }
}

function createMessageElement(message) {
  const wrap = document.createElement('div');
  wrap.className = `message message--${message.role === 'user' ? 'user' : 'assistant'}`;

  const avatar = document.createElement('div');
  avatar.className = 'message__avatar';
  avatar.textContent = message.role === 'user' ? 'Я' : 'D';

  const column = document.createElement('div');
  column.className = 'message__column';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  if (message.role === 'user') bubble.textContent = message.content;
  else bubble.innerHTML = renderMarkdown(message.content);

  const meta = document.createElement('div');
  meta.className = 'message__meta';
  const time = document.createElement('span');
  time.textContent = formatTime(message.createdAt);
  meta.append(time);

  if (message.role === 'assistant' && message.content) {
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'icon-button message__copy';
    copy.setAttribute('aria-label', t('copied'));
    copy.innerHTML = '<svg><use href="#i-copy"></use></svg>';
    copy.addEventListener('click', () => copyText(message.content));
    meta.append(copy);
  }

  column.append(bubble, meta);
  wrap.append(avatar, column);
  return { wrap, bubble, column };
}

function renderMessages() {
  const session = activeSession();
  els.messages.replaceChildren();
  for (const message of session?.messages || []) {
    els.messages.append(createMessageElement(message).wrap);
  }
  requestAnimationFrame(() => {
    els.messages.scrollTo({ top: els.messages.scrollHeight });
  });
}

function selectSession(id) {
  if (streaming) stopStreaming();
  state.activeSessionId = id;
  saveState();
  renderSessions();
  renderMessages();
  setView('chat');
}

function createSession() {
  if (streaming) stopStreaming();
  const session = makeSession(t('untitledSession'), t('newSessionWelcome'));
  session.autoTitle = true;
  state.sessions.unshift(session);
  state.activeSessionId = session.id;
  saveState();
  els.sessionSearch.value = '';
  renderSessions();
  renderMessages();
  setView('chat');
  els.composerInput.focus();
}

function deleteSession(id) {
  if (!confirm(t('confirmDelete'))) return;
  if (streaming) stopStreaming();
  if (state.sessions.length === 1) {
    const session = makeSession(t('untitledSession'), t('newSessionWelcome'));
    session.autoTitle = true;
    state.sessions = [session];
    state.activeSessionId = session.id;
  } else {
    state.sessions = state.sessions.filter((session) => session.id !== id);
    if (state.activeSessionId === id) state.activeSessionId = state.sessions[0].id;
  }
  saveState();
  renderSessions();
  renderMessages();
  updateTopbar();
  toast(t('sessionDeleted'));
}

function autoResizeComposer() {
  els.composerInput.style.height = 'auto';
  els.composerInput.style.height = `${Math.min(els.composerInput.scrollHeight, 160)}px`;
}

function updateSendButton() {
  const hasText = els.composerInput.value.trim().length > 0;
  els.sendButton.disabled = !streaming && !hasText;
  els.sendIcon.setAttribute('href', streaming ? '#i-stop' : '#i-send');
  els.sendButton.setAttribute('aria-label', streaming ? t('stop') : t('send'));
}

function renderAttachmentChip() {
  if (!attachments.length) {
    els.attachmentChip.hidden = true;
    els.attachmentChip.textContent = '';
    return;
  }
  const label = attachments.length === 1
    ? attachments[0]
    : state.lang === 'ru'
      ? `Файлов: ${attachments.length}`
      : `Files: ${attachments.length}`;
  els.attachmentChip.textContent = `📎 ${truncate(label, 28)}`;
  els.attachmentChip.hidden = false;
}

function chunkText(text, size) {
  const chunks = [];
  for (let index = 0; index < text.length; index += size) {
    chunks.push(text.slice(index, index + size));
  }
  return chunks;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateReply(input) {
  const q = input.toLowerCase();
  const ru = state.lang === 'ru';
  let reply;

  if (/apk|android|сборк|build|gradle/.test(q)) {
    reply = ru
      ? 'APK собирается в `.github/workflows/build-deploy.yml`.\n\n1. `npm run build:web` создаёт `dist/`.\n2. `cap sync android` копирует сайт в Android-проект.\n3. `./gradlew assembleRelease` подписывает APK.\n4. Workflow кладёт `DHAPK.apk` рядом с сайтом и публикует всё на GitHub Pages.\n\nСсылка на скачивание появляется в **Настройках → Android APK** после первого запуска.'
      : 'The APK is built in `.github/workflows/build-deploy.yml`.\n\n1. `npm run build:web` creates `dist/`.\n2. `cap sync android` copies the site into the Android project.\n3. `./gradlew assembleRelease` signs the APK.\n4. The workflow places `DHAPK.apk` beside the site and publishes everything to GitHub Pages.\n\nThe download link appears in **Settings → Android APK** after the first run.';
  } else if (/pages|github|action|деплой|workflow|публикац/.test(q)) {
    reply = ru
      ? 'Этот сайт и APK живут в `AlfaGideon/DHAPK`.\n\n- Исходный интерфейс: `web/`.\n- Публикуемая папка: `dist/`.\n- Workflow: `.github/workflows/build-deploy.yml`.\n- Хостинг: GitHub Pages с источником **GitHub Actions**.\n\nПосле push workflow собирает сайт, APK и `apk-meta.json`, затем выкладывает их одним артефактом.'
      : 'This site and the APK live in `AlfaGideon/DHAPK`.\n\n- UI source: `web/`.\n- Published folder: `dist/`.\n- Workflow: `.github/workflows/build-deploy.yml`.\n- Hosting: GitHub Pages with the **GitHub Actions** source.\n\nOn every push the workflow builds the site, APK, and `apk-meta.json`, then deploys them as one artifact.';
  } else if (/host|сервер|подключ|dsh|харнес|token|токен/.test(q)) {
    reply = ru
      ? 'Локальное демо не заменяет сервер агента. Чтобы использовать настоящий DeepSeek Harness:\n\n1. Запустите свой `dsh web` на компьютере или сервере.\n2. Скопируйте токенизированную ссылку из его настроек.\n3. Откройте здесь **Подключение** и вставьте ссылку.\n4. В APK хост откроется через системный браузер/Custom Tab.\n\nСам APK при этом остаётся автономным и продолжает работать из вашего репозитория.'
      : 'The local demo does not replace an agent server. To use a real DeepSeek Harness:\n\n1. Run your own `dsh web` on a computer or server.\n2. Copy the tokenized URL from its settings.\n3. Open **Connection** here and paste the URL.\n4. In the APK the host opens through the system browser/Custom Tab.\n\nThe APK itself stays standalone and keeps running from your repository.';
  } else if (/плагин|plugin|инструмент|tool/.test(q)) {
    reply = ru
      ? 'В автономной версии плагины — это локальные возможности интерфейса: сессии, темы, кэш, композер и голосовой ввод.\n\nРеальные инструменты, файлы, модель и MCP требуют запущенного хоста. Так устроено специально: GitHub Pages не может выполнять Node.js, процессы и нативные модули.'
      : 'In the standalone version, plugins are local UI capabilities: sessions, themes, cache, composer, and voice input.\n\nReal tools, files, models, and MCP require a running host. That is intentional: GitHub Pages cannot execute Node.js, processes, or native modules.';
  } else if (/привет|здравств|hello|hi\b|hey/.test(q)) {
    reply = ru
      ? 'Привет! 👋 Я демо-ассистент DHAPK. Могу рассказать, как устроен APK, как работает GitHub Pages и как подключить ваш собственный хост.'
      : 'Hi! 👋 I am the DHAPK demo assistant. I can explain the APK, GitHub Pages, and how to connect your own host.';
  } else if (/кто ты|what are you|что ты уме|возможност/.test(q)) {
    reply = ru
      ? 'Я автономный мобильный клиент, а не облачная модель.\n\n- Работаю из `AlfaGideon/DHAPK`.\n- Храню сессии локально.\n- Не отправляю ваши сообщения наружу.\n- Умею открыть ваш внешний хост по ссылке.'
      : 'I am a standalone mobile client, not a cloud model.\n\n- I run from `AlfaGideon/DHAPK`.\n- I store sessions locally.\n- I never send your messages anywhere.\n- I can open your external host from a link.';
  } else if (/offline|офлайн|автоном|интернет|сеть/.test(q)) {
    reply = ru
      ? 'После первого открытия Service Worker кэширует оболочку приложения, поэтому интерфейс доступен и без сети.\n\nНо сам APK изначально загружает страницу с GitHub Pages, а настоящий хост агента всё равно требует сети.'
      : 'After the first visit, a Service Worker caches the app shell, so the UI remains available offline.\n\nThe APK still initially loads the page from GitHub Pages, and a real agent host naturally requires a network.';
  } else {
    reply = ru
      ? `Вы написали: «${truncate(input, 160)}».\n\nЭто локальное демо, поэтому я отвечаю без обращения к модели. Спросите про **APK**, **GitHub Actions**, **GitHub Pages**, **плагины** или **подключение хоста** — и я покажу, как устроен проект.`
      : `You wrote: “${truncate(input, 160)}”.\n\nThis is a local demo, so I reply without calling a model. Ask about **APK**, **GitHub Actions**, **GitHub Pages**, **plugins**, or **connecting a host** and I will explain the project.`;
  }

  if (state.tone === 'concise') reply = reply.split('\n\n')[0];
  if (state.tone === 'detailed') reply += `\n\n${t('detailedExtra')}`;
  return reply;
}

async function streamReply(fullText, sessionId) {
  streaming = true;
  const myToken = ++streamToken;
  updateSendButton();

  const session = state.sessions.find((item) => item.id === sessionId);
  if (!session) {
    streaming = false;
    updateSendButton();
    return;
  }

  const message = { id: uid(), role: 'assistant', content: '', createdAt: Date.now() };
  session.messages.push(message);
  session.updatedAt = Date.now();
  saveState();
  renderMessages();

  const lastMessage = els.messages.lastElementChild;
  const bubble = lastMessage?.querySelector('.bubble');
  if (bubble) {
    bubble.innerHTML = '<span class="typing"><span></span><span></span><span></span></span>';
  }

  await delay(320);
  if (myToken !== streamToken) return;

  const size = state.model === 'demo-fast' ? 9 : state.model === 'demo-creative' ? 3 : 5;
  const pause = state.model === 'demo-fast' ? 8 : state.model === 'demo-creative' ? 24 : 16;
  for (const chunk of chunkText(fullText, size)) {
    if (myToken !== streamToken) return;
    message.content += chunk;
    if (bubble && state.activeSessionId === sessionId) {
      bubble.innerHTML = `${renderMarkdown(message.content)}<span class="typing"><span></span><span></span><span></span></span>`;
      els.messages.scrollTo({ top: els.messages.scrollHeight });
    }
    await delay(pause);
  }

  if (myToken !== streamToken) return;
  message.content = fullText;
  session.updatedAt = Date.now();
  streaming = false;
  saveState();
  updateSendButton();
  if (state.activeSessionId === sessionId) renderMessages();
}

function stopStreaming() {
  if (!streaming) return;
  streamToken += 1;
  streaming = false;
  saveState();
  updateSendButton();
  renderMessages();
  toast(t('stopped'));
}

async function sendMessage(text) {
  if (streaming) return;
  const session = activeSession();
  if (!session) return;
  const now = Date.now();
  const attachmentNote = attachments.length
    ? `\n\n📎 ${attachments.join(', ')}`
    : '';
  const content = `${text}${attachmentNote}`;

  session.messages.push({ id: uid(), role: 'user', content, createdAt: now });
  if (session.autoTitle) {
    session.title = truncate(text, 42) || t('untitledSession');
    session.autoTitle = false;
  }
  session.updatedAt = now;
  saveState();

  attachments = [];
  els.fileInput.value = '';
  renderAttachmentChip();
  els.composerInput.value = '';
  autoResizeComposer();
  updateSendButton();
  renderSessions();
  renderMessages();
  updateTopbar();

  await streamReply(generateReply(text), session.id);
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    toast(t('copied'));
  } catch {
    const area = document.createElement('textarea');
    area.value = value;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    try {
      document.execCommand('copy');
      toast(t('copied'));
    } catch {
      toast(t('copyFailed'));
    }
    area.remove();
  }
}

function renderPlugins() {
  els.pluginGrid.replaceChildren();
  for (const definition of PLUGIN_DEFS) {
    const enabled = Boolean(state.plugins[definition.id]);
    const card = document.createElement('article');
    card.className = 'plugin-card';

    const icon = document.createElement('div');
    icon.className = 'plugin-card__icon';
    icon.textContent = definition.icon;

    const body = document.createElement('div');
    body.className = 'plugin-card__body';
    const title = document.createElement('h3');
    title.textContent = definition.title[state.lang] || definition.title.en;
    const desc = document.createElement('p');
    desc.textContent = definition.desc[state.lang] || definition.desc.en;
    const tag = document.createElement('span');
    tag.className = 'plugin-card__tag';
    tag.textContent = t(definition.tag);
    body.append(title, desc, tag);

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'switch';
    toggle.setAttribute('role', 'switch');
    toggle.setAttribute('aria-checked', String(enabled));
    toggle.setAttribute('aria-label', title.textContent);
    toggle.addEventListener('click', () => {
      state.plugins[definition.id] = !state.plugins[definition.id];
      saveState();
      renderPlugins();
      toast(state.plugins[definition.id] ? t('pluginEnabled') : t('pluginDisabled'));
    });

    card.append(icon, body, toggle);
    els.pluginGrid.append(card);
  }
}

function renderSettings() {
  els.themeSelect.value = state.theme;
  els.languageSelect.value = state.lang;
  els.modelSelect.value = state.model;
  els.toneSelect.value = state.tone;
  renderBuildMeta();
}

function renderBuildMeta() {
  const rows = [
    [t('version'), CONFIG.version || '0.1.0'],
    [t('build'), `#${CONFIG.runNumber || '0'}`],
    [t('commit'), CONFIG.commit || 'local'],
    [t('builtAt'), formatDate(CONFIG.buildTime)],
    ['Pages', CONFIG.pagesUrl || '—'],
  ];
  els.buildMeta.replaceChildren();
  for (const [label, value] of rows) {
    const row = document.createElement('div');
    const name = document.createElement('span');
    name.textContent = label;
    const strong = document.createElement('strong');
    strong.textContent = value;
    row.append(name, strong);
    els.buildMeta.append(row);
  }
  if (els.repoLink) els.repoLink.href = CONFIG.repositoryUrl || 'https://github.com/AlfaGideon/DHAPK';
}

function renderApkRows(rows) {
  els.apkMeta.replaceChildren();
  for (const [label, value] of rows) {
    const row = document.createElement('div');
    row.className = 'apk-meta__row';
    const name = document.createElement('span');
    name.textContent = label;
    const strong = document.createElement('strong');
    strong.textContent = value;
    row.append(name, strong);
    els.apkMeta.append(row);
  }
}

function renderNativeApkMeta() {
  renderApkRows([
    [t('version'), CONFIG.version || '0.1.0'],
    [t('build'), `#${CONFIG.runNumber || '0'}`],
    [t('commit'), CONFIG.commit || 'local'],
    [t('apkReady'), '✓'],
  ]);
  els.apkDownload.href = CONFIG.apkUrl || './DHAPK.apk';
  els.apkDownload.hidden = false;
  els.apkDownload.onclick = (event) => {
    event.preventDefault();
    openExternal(CONFIG.apkUrl || './DHAPK.apk');
  };
  els.apkSha.hidden = true;
}

async function loadApkMeta() {
  if (apkMetaLoaded) return;
  apkMetaLoaded = true;
  els.apkDownload.hidden = true;
  els.apkSha.hidden = true;
  els.apkDownload.onclick = null;

  /* The APK bundles dist/ locally. Cross-origin fetch of apk-meta.json from
   * https://localhost is unnecessary and may be blocked by CORS. */
  if (isNative) {
    renderNativeApkMeta();
    return;
  }

  try {
    const response = await fetch('./apk-meta.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('not found');
    const meta = await response.json();
    if (!meta.available) throw new Error('not built');

    renderApkRows([
      [t('version'), meta.version || CONFIG.version || '0.1.0'],
      [t('size'), formatBytes(meta.size)],
      [t('builtAt'), formatDate(meta.builtAt || CONFIG.buildTime)],
      [t('apkReady'), '✓'],
    ]);

    els.apkDownload.href = CONFIG.apkUrl || './DHAPK.apk';
    els.apkDownload.hidden = false;
    if (meta.sha256) {
      els.apkSha.textContent = `${t('sha256')}: ${meta.sha256}`;
      els.apkSha.hidden = false;
    }
  } catch {
    els.apkMeta.replaceChildren();
    const pending = document.createElement('span');
    pending.textContent = t('apkPending');
    els.apkMeta.append(pending);
  }
}

function isLoopbackHost(hostname) {
  const host = hostname.replace(/^\[|\]$/g, '').toLowerCase();
  return ['localhost', '127.0.0.1', '::1'].includes(host) || host.endsWith('.localhost');
}

function validateHostUrl(value) {
  try {
    const url = new URL(value.trim());
    if (!['http:', 'https:'].includes(url.protocol)) return { ok: false, message: t('hostInvalid') };
    if (!url.hostname) return { ok: false, message: t('hostInvalid') };
    if (url.protocol === 'http:' && !isLoopbackHost(url.hostname)) {
      return { ok: true, warning: t('httpWarning'), url: url.toString() };
    }
    return { ok: true, url: url.toString() };
  } catch {
    return { ok: false, message: t('hostInvalid') };
  }
}

function showValidation(message, warning = false) {
  if (!message) {
    els.hostUrlValidation.hidden = true;
    els.hostUrlValidation.textContent = '';
    return;
  }
  els.hostUrlValidation.textContent = message;
  els.hostUrlValidation.classList.toggle('is-warning', warning);
  els.hostUrlValidation.hidden = false;
}

function renderConnection() {
  els.hostUrlInput.value = state.hostUrl || '';
  showValidation('');
  els.currentHost.textContent = state.hostUrl
    ? `${t('hostMode')}: ${state.hostUrl}`
    : `${t('demoMode')} · ${t('standaloneText')}`;
  els.useDemoButton.disabled = !state.hostUrl;
}

async function openExternal(url) {
  if (isNative && Plugins.Browser && typeof Plugins.Browser.open === 'function') {
    await pluginCall('Browser', 'open', { url });
    return;
  }
  window.open(url, '_blank', 'noopener,noreferrer');
}

async function openHost() {
  const result = validateHostUrl(els.hostUrlInput.value);
  if (!result.ok) {
    showValidation(result.message);
    return;
  }
  showValidation(result.warning || '', Boolean(result.warning));
  state.hostUrl = result.url;
  saveState();
  renderConnection();
  updateTopbar();
  await openExternal(state.hostUrl);
  toast(result.warning ? t('httpWarning') : t('hostOpened'));
}

function useDemo() {
  state.hostUrl = '';
  saveState();
  renderConnection();
  updateTopbar();
  setView('chat');
  toast(t('demoMode'));
}

async function setupNative() {
  if (!isNative) return;
  await pluginCall('StatusBar', 'setOverlaysWebView', { overlay: true });
  await pluginCall('Keyboard', 'setResizeMode', { mode: 'body' });
  await pluginCall('Keyboard', 'setAccessoryBarVisible', { isVisible: false });
  applyTheme();

  if (Plugins.App && typeof Plugins.App.addListener === 'function') {
    try {
      await Plugins.App.addListener('backButton', (event) => {
        if (isMobileLayout() && !els.sidebarScrim.hidden) {
          closeSidebar();
          return;
        }
        if (currentView !== 'chat') {
          setView('chat');
          return;
        }
        if (event?.canGoBack) {
          history.back();
          return;
        }
        pluginCall('App', 'exitApp');
      });
    } catch {
      /* The listener is optional. */
    }
  }
}

function registerServiceWorker() {
  if (isNative || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* Offline caching is best-effort. */
    });
  });
}

function bindEvents() {
  els.menuButton.addEventListener('click', openSidebar);
  els.bottomSessionsButton.addEventListener('click', openSidebar);
  els.closeSidebarButton.addEventListener('click', closeSidebar);
  els.sidebarScrim.addEventListener('click', closeSidebar);
  els.newChatButton.addEventListener('click', createSession);
  els.sessionSearch.addEventListener('input', renderSessions);

  els.themeButton.addEventListener('click', () => {
    state.theme = resolveTheme(state.theme) === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
    renderSettings();
  });

  els.themeSelect.addEventListener('change', (event) => {
    state.theme = event.target.value;
    saveState();
    applyTheme();
  });

  els.languageSelect.addEventListener('change', (event) => {
    state.lang = event.target.value;
    saveState();
    applyI18n();
    renderSessions();
    renderMessages();
    renderSettings();
    renderPlugins();
    renderConnection();
  });

  els.modelSelect.addEventListener('change', (event) => {
    state.model = event.target.value;
    saveState();
  });

  els.toneSelect.addEventListener('change', (event) => {
    state.tone = event.target.value;
    saveState();
  });

  els.clearDataButton.addEventListener('click', () => {
    if (!confirm(t('confirmClear'))) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(THEME_KEY);
      localStorage.removeItem(LANG_KEY);
    } catch {
      /* Ignore storage failures. */
    }
    location.reload();
  });

  $$('.bottom-nav__item[data-view]').forEach((button) => {
    button.addEventListener('click', () => setView(button.dataset.view));
  });

  [
    els.topbarConnectionButton,
    els.sidebarConnectionButton,
    els.bannerConnectButton,
    els.pluginsConnectButton,
  ].forEach((button) => {
    button.addEventListener('click', () => setView('connection'));
  });

  els.dismissDemoBanner.addEventListener('click', () => {
    state.bannerDismissed = true;
    saveState();
    els.demoBanner.hidden = true;
  });

  els.composerInput.addEventListener('input', () => {
    autoResizeComposer();
    updateSendButton();
  });

  els.composerInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      els.composerForm.requestSubmit();
    }
  });

  els.composerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (streaming) {
      stopStreaming();
      return;
    }
    const text = els.composerInput.value.trim();
    if (text) sendMessage(text);
  });

  els.attachButton.addEventListener('click', () => els.fileInput.click());
  els.fileInput.addEventListener('change', () => {
    attachments = Array.from(els.fileInput.files || []).map((file) => file.name);
    renderAttachmentChip();
  });

  els.voiceButton.addEventListener('click', () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast(t('voiceUnsupported'));
      return;
    }
    recognition = new SpeechRecognition();
    recognition.lang = state.lang === 'ru' ? 'ru-RU' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      els.composerInput.value = `${els.composerInput.value}${transcript}`;
      els.composerInput.dispatchEvent(new Event('input'));
      els.composerInput.focus();
    };
    recognition.onerror = () => toast(t('voiceUnsupported'));
    recognition.start();
    toast(t('voiceListening'));
  });

  els.openHostButton.addEventListener('click', openHost);
  els.clearHostButton.addEventListener('click', () => {
    els.hostUrlInput.value = '';
    state.hostUrl = '';
    saveState();
    renderConnection();
    updateTopbar();
    showValidation('');
  });
  els.useDemoButton.addEventListener('click', useDemo);
  els.hostUrlInput.addEventListener('input', () => {
    const value = els.hostUrlInput.value.trim();
    if (!value) {
      showValidation('');
      return;
    }
    const result = validateHostUrl(value);
    showValidation(result.ok ? result.warning || '' : result.message, Boolean(result.ok && result.warning));
  });

  els.pasteHostButton.addEventListener('click', async () => {
    try {
      const text = await navigator.clipboard.readText();
      els.hostUrlInput.value = text.trim();
      els.hostUrlInput.dispatchEvent(new Event('input'));
    } catch {
      const text = prompt(t('pastePrompt'));
      if (text) {
        els.hostUrlInput.value = text.trim();
        els.hostUrlInput.dispatchEvent(new Event('input'));
      } else {
        toast(t('pasteFailed'));
      }
    }
  });

  window.addEventListener('resize', () => {
    if (!isMobileLayout()) closeSidebar();
  });

  window.addEventListener('beforeunload', saveState);
  globalThis.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
    if (state.theme === 'system') applyTheme();
  });
}

function init() {
  state = loadState();
  applyI18n();
  applyTheme();
  els.demoBanner.hidden = Boolean(state.bannerDismissed);
  renderSessions();
  renderMessages();
  renderSettings();
  renderPlugins();
  renderConnection();
  els.apkDownload.hidden = true;
  els.apkSha.hidden = true;
  autoResizeComposer();
  updateSendButton();
  setView('chat');
  bindEvents();
  setupNative();
  registerServiceWorker();
}

init();
