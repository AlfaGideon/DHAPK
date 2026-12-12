# DHAPK

**DHAPK** — самостоятельный мобильный клиент, который живёт только в этом репозитории
[`AlfaGideon/DHAPK`](https://github.com/AlfaGideon/DHAPK), собирается вашим GitHub Action,
публикуется на вашем GitHub Pages и упаковывается в Android APK.

Репозиторий [`deepseek-ai/deepseek-harness`](https://github.com/deepseek-ai/deepseek-harness)
использовался только как источник идей о том, как может выглядеть интерфейс агентного хаба.
**Ни один файл, ни одна зависимость и ни один сетевой вызов оттуда не используются.**
Проект не подключается к чужому репозиторию, к чужему серверу и не требует установленного DeepSeek Harness.

---

## Что получилось

| Артефакт | Где живёт | Как работает |
|---|---|---|
| Веб/PWA-версия | `https://alfagideon.github.io/DHAPK/` | Статический мобильный интерфейс, кэшируется Service Worker |
| Android APK | `https://alfagideon.github.io/DHAPK/DHAPK.apk` | Capacitor WebView с **локально встроенной** копией `dist/`, работает офлайн с первого запуска |
| Метаданные APK | `apk-meta.json`, `DHAPK.apk.sha256` | Версия, размер, SHA-256, ссылка на скачивание |
| Сборка | `.github/workflows/build-deploy.yml` | Один workflow собирает сайт, подписывает APK и публикует всё на Pages |

Интерфейс сохраняет привычную структуру: сессии, чат, композер, настройки, плагины, темы,
экран подключения внешнего хоста. Всё оптимизировано под Android: safe-area, нижняя навигация,
крупные тач-цели, `100dvh`, корректная работа клавиатуры, системная кнопка «Назад», тёмная тема,
маскируемая иконка и адаптивный layout.

---

## Важно: один раз включите GitHub Pages

Сейчас Pages в репозитории ещё не включён. Sandbox-токен не имеет права включать Pages через API,
поэтому сделайте это один раз вручную:

1. Откройте **Settings → Pages** репозитория `AlfaGideon/DHAPK`.
2. В **Build and deployment → Source** выберите **GitHub Actions**.
3. Запустите workflow **Build site and Android APK** ещё раз
   (`Actions → Build site and Android APK → Run workflow`) или сделайте новый `push`.

Workflow сам проверяет, что Pages настроен именно на источник **GitHub Actions**.
Если это не так, он всё равно соберёт APK и выложит его артефактом Actions, но Pages-деплой пропустит
с понятным предупреждением.

---

## Быстрый старт

После первого успешного запуска Action:

- Сайт: <https://alfagideon.github.io/DHAPK/>
- APK: <https://alfagideon.github.io/DHAPK/DHAPK.apk>
- Метаданные: <https://alfagideon.github.io/DHAPK/apk-meta.json>
- Control sum: <https://alfagideon.github.io/DHAPK/DHAPK.apk.sha256>

Workflow срабатывает на `push` в любую ветку, на теги `v*` и вручную через `workflow_dispatch`.
На теге `v*` APK дополнительно прикрепляется к GitHub Release.

---

## Локальная разработка

Требуется Node.js 22+.

```bash
npm ci
npm run build:web
npm run verify:web
```

`npm run build:web` копирует `web/` в `dist/`, генерирует `config.js`, подставляет версию кэша
в `sw.js` и адрес Pages в `offline.html`.

Для локального превью можно использовать любой статический сервер, например:

```bash
python3 -m http.server 4173 --directory dist
```

Затем откройте `http://localhost:4173/`.

> Для Service Worker и PWA-установки нужен HTTPS или `localhost`.
> На GitHub Pages всё работает по HTTPS автоматически.

---

## Локальная сборка APK

Требуются:

- JDK 21;
- Android SDK с `platforms;android-36` и `build-tools;36.0.0`;
- Node.js 22+.

Debug-сборка:

```bash
npm ci
npm run cap:sync
cd android
./gradlew assembleDebug
```

APK будет в `android/app/build/outputs/apk/debug/app-debug.apk`.

Release-сборка с постоянным ключом:

```bash
cd android
cp keystore.properties.example keystore.properties
keytool -genkeypair -v \
  -keystore app/dhapk-release.jks \
  -alias dhapk \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass changeit -keypass changeit \
  -dname "CN=DHAPK, O=AlfaGideon, C=RU"
cd ..
npm run cap:sync
cd android
./gradlew assembleRelease
```

Не коммитьте `keystore.properties` и `*.jks` — они уже добавлены в `.gitignore`.

---

## Постоянный ключ подписи в GitHub Actions

По умолчанию workflow создаёт ** ephemeral self-signed key** на каждый запуск. Такой APK ставится,
но следующая сборка будет подписана другим ключом, и обновление «поверх» может не пройти.

Для стабильных обновлений добавьте в **Settings → Secrets and variables → Actions** четыре секрета:

| Секрет | Значение |
|---|---|
| `DHAPK_KEYSTORE_BASE64` | `base64 -w0 dhapk-release.jks` |
| `DHAPK_KEYSTORE_PASSWORD` | пароль хранилища |
| `DHAPK_KEY_ALIAS` | алиас ключа, например `dhapk` |
| `DHAPK_KEY_PASSWORD` | пароль ключа |

Если секретов нет, workflow предупреждает об ephemeral-ключе в логе и в step summary.

---

## Структура репозитория

```text
.github/workflows/build-deploy.yml  # сайт + подписанный APK + Pages + Release
android/                           # сгенерированный и доработанный Capacitor-проект
assets/icon.svg                    # исходная иконка
capacitor.config.template.json     # источник конфигурации Capacitor
capacitor.config.json              # сгенерированная конфигурация
dist/                              # игнорируется; создаётся сборкой
docs/ARCHITECTURE.md               # архитектура и ограничения
scripts/                           # сборка, проверка, иконки, метаданные APK
web/                               # исходный автономный PWA-интерфейс
  index.html
  styles.css
  app.js
  config.js
  manifest.webmanifest
  sw.js
  offline.html
  icons/
  .well-known/assetlinks.json
```

---

## Архитектура и честные ограничения

```mermaid
flowchart LR
  A[web/] --> B[scripts/build-web.mjs]
  B --> C[dist/]
  C --> D[GitHub Pages / PWA]
  C --> E[cap sync android]
  E --> F[android/app/src/main/assets/public]
  F --> G[gradlew assembleRelease]
  G --> H[dist/DHAPK.apk]
  H --> D
  D --> I[Страница загрузки APK]
```

APK не «просто пересобрать интерфейс» оригинального десктоп-приложения.
У DeepSeek Harness desktop — это Electron-обёртка вокруг полноценного Node.js 24 хоста
с профилями, плагинами, нативными модулями, файловой системой, процессами и отдельными
Windows/macOS helper-ами. GitHub Pages умеет только статику, а Android WebView не запускает
Node.js/Electron и не имеет доступа к тем же системным API.

Поэтому здесь реализован **честный самостоятельный клиент**:

- локальные сессии, сообщения, настройки и темы;
- локальный демонстрационный «движок ответов» без сетевых вызовов;
- Service Worker для офлайн-кэша веб-версии;
- опциональный экран **Подключение**, куда можно вставить токенизированную ссылку
  на **ваш собственный** `dsh web` хост;
- в APK внешний хост открывается через системный браузер/Custom Tab, а не через iframe.

Реальные модели, инструменты, файлы, MCP и плагины DeepSeek Harness в Pages-приложении
не исполняются — для них нужен отдельный запущенный сервер. Это осознанная граница,
а не скрытый запрос к чужому репозиторию.

Подробнее: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Безопасность

- APK загружает только локальные ресурсы по схеме `https://localhost`.
- `usesCleartextTraffic=false`, `allowMixedContent=false`, отдельный `network_security_config.xml`.
- Резервное копирование данных приложения отключено.
- Внешний хост открывается через `@capacitor/browser`, а не встраивается в WebView.
- Разрешены только `http://` и `https://`; для HTTP показывается предупреждение.
- Токен и адрес хоста хранятся только в `localStorage`.
- `.well-known/assetlinks.json` генерируется с отпечатком ключа подписи.
  Для TWA/Digital Asset Links на поддомене `github.io` файл должен быть в корне домена,
  поэтому для production с собственным доменом его нужно продублировать на корень.

---

## Лицензия

MIT. См. [LICENSE](LICENSE). Сторонние зависимости перечислены в
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Проект не аффилирован с DeepSeek и не является частью DeepSeek Harness.
