# Архитектура DHAPK

## Цель

Сделать **независимый** Android/PWA-клиент в репозитории `AlfaGideon/DHAPK`, который:

1. не использует код, зависимости или рантайм `deepseek-ai/deepseek-harness`;
2. собирается GitHub Action этого же репозитория;
3. публикуется на GitHub Pages этого же репозитория;
4. поставляется как устанавливаемый APK;
5. сохраняет привычную структуру интерфейса, но оптимизирован под мобильный экран.

---

## Поток сборки

```mermaid
flowchart TD
    SRC[web/ + assets/] --> BUILD[scripts/build-web.mjs]
    BUILD --> DIST[dist/]
    DIST --> VERIFY[scripts/verify-web.mjs]
    DIST --> PAGES[actions/upload-pages-artifact]
    DIST --> SYNC[npm run cap:sync]
    SYNC --> ASSETS[android/app/src/main/assets/public]
    ASSETS --> GRADLE[./gradlew assembleRelease]
    GRADLE --> APK[dist/DHAPK.apk]
    APK --> META[scripts/write-apk-meta.mjs]
    META --> DIST
    PAGES --> DEPLOY[actions/deploy-pages]
    DEPLOY --> SITE[GitHub Pages]
    APK --> ARTIFACT[actions/upload-artifact]
    APK --> RELEASE[GitHub Release на теге v*]
```

Один workflow `.github/workflows/build-deploy.yml` последовательно:

1. проверяет, что Pages включён с источником **GitHub Actions**;
2. вычисляет публичный URL;
3. собирает `dist/`;
4. синхронизирует Capacitor;
5. создаёт или берёт ключ подписи;
6. собирает `app-release.apk`;
7. копирует APK в `dist/`, пишет `apk-meta.json`, `DHAPK.apk.sha256`
   и `.well-known/assetlinks.json`;
8. загружает APK артефактом Actions;
9. публикует весь `dist/` на GitHub Pages;
10. на теге `v*` прикрепляет APK к Release.

---

## Runtime-архитектура

### Веб/PWA

- Статический SPA без сборщика и без внешних CDN.
- `index.html` + `styles.css` + `app.js` + `config.js`.
- `manifest.webmanifest` и PNG-иконки для установки на Android.
- `sw.js` кэширует app shell; навигация использует `networkFirst`,
  статические ресурсы — `cacheFirst`.
- Все данные: `localStorage` (`dhapk.state.v1`).
- Ни одного запроса к моделям, плагинам или сторонним API.

### Android APK

- Capacitor 8 с `androidScheme: "https"`.
- `server.url` **намеренно не задан**: WebView грузит локальную копию `dist/`
  из `android/app/src/main/assets/public`. Поэтому APK работает офлайн
  с первого запуска и не зависит от доступности Pages.
- Нативные плагины обнаруживаются через `window.Capacitor.Plugins`,
  поэтому тот же `app.js` работает и в обычном браузере.
- `@capacitor/app` обрабатывает системную кнопку «Назад».
- `@capacitor/status-bar` и `@capacitor/keyboard` адаптируют системные панели.
- `@capacitor/browser` открывает внешний хост в Custom Tab, а не в iframe.

> Если нужно, чтобы APK всегда загружал живую версию с Pages,
> добавьте `server.url` в `capacitor.config.template.json` и подставьте
> туда `DSH_PAGES_URL` в `scripts/prepare-capacitor.mjs`.

---

## Что сохранено от концепции интерфейса

| Область | Реализация |
|---|---|
| Сессии | Создание, поиск, переключение, удаление, авто-заголовок по первому сообщению |
| Чат | Пузыри сообщений, Markdown-лайт, копирование, потоковый вывод, остановка генерации |
| Композер | Enter/Shift+Enter, авто-высота, вложения, голосовой ввод через Web Speech API |
| Настройки | Тема, язык RU/EN, демонстрационный движок, стиль ответа, сборка, очистка данных |
| Плагины | Локальные переключатели возможностей интерфейса |
| Подключение | Ввод адреса хоста, валидация, предупреждение для HTTP, открытие через системный браузер |
| Android UX | Safe-area, bottom nav, drawer, `100dvh`, тач-цели, тёмная тема, маскируемая иконка |

---

## Что сознательно не переносилось

Оригинальный desktop-продукт — это Electron-приложение вокруг Node.js хоста.
Его [архитектура](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/architecture.md)
описывает профили Cordis, отдельный Desktop Host, Node IPC, нативные ресурсы и точную
production-среду dsh. [Подсистема HTTP-сервера](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/web-server.md)
требует Node.js listener, маршрутов, WebSocket upgrade, проверки Host/Origin и credential providers.
Desktop README отдельно описывает Electron RunAsNode, приватный IPC и платформенные helper-ы.

На GitHub Pages невозможно исполнять:

- Node.js 24 и npm/pnpm runtime;
- Electron main process и Node IPC;
- нативные addon-ы и platform-specific helper-ы;
- произвольные процессы, PTY, файловую систему хоста;
- CUA/оконную автоматизацию Windows и macOS;
- серверные WebSocket upgrade и token exchange.

Android WebView тоже не предоставляет эти API в том же виде. Поэтому «просто пересобрать
интерфейс под Android» технически означало бы портировать весь хост, а не только UI.
Вместо этого DHAPK честно разделяет два слоя:

1. **автономный клиент** — интерфейс, сессии, настройки, офлайн-кэш;
2. **опциональный внешний хост** — ваш собственный `dsh web`, если вам нужны
   настоящие модели, инструменты и плагины.

---

## Безопасность

| Мера | Где |
|---|---|
| Только локальные ресурсы в APK | `capacitor.config.template.json` |
| Запрет cleartext и mixed content | `AndroidManifest.xml`, `network_security_config.xml` |
| Отключение backup/transfer данных | `AndroidManifest.xml`, `data_extraction_rules.xml` |
| Валидация внешнего URL | `web/app.js` |
| Внешний хост через Custom Tab | `@capacitor/browser` |
| Локальное хранение токена | `localStorage` |
| Подпись release APK | `android/app/build.gradle`, workflow |
| Отпечаток ключа в assetlinks | `scripts/write-apk-meta.mjs` |

### Ephemeral key

Если секреты `DHAPK_KEYSTORE_*` не заданы, Action генерирует новый self-signed ключ
на каждый запуск. APK устанавливается, но обновление поверх предыдущей сборки потребует
удаления старой версии. Для продакшена задайте постоянный keystore в Secrets.

---

## Проверки

```bash
npm run build:web     # сборка + scripts/verify-web.mjs
npm run verify:web    # только проверка dist/
npm run cap:sync      # подготовить Android-проект
npm run assets        # перегенерировать иконки Android и PWA
npm run apk:meta      # пересчитать метаданные dist/DHAPK.apk
```

`verify-web.mjs` проверяет наличие всех файлов, синтаксис JS/SW, отсутствие
незаменённых плейсхолдеров и существование иконок из манифеста.
