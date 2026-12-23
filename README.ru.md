<p align="center">Hintily is based on the open-source <a href="https://github.com/iskandaryv/meetingly-ai">Meetingly project</a> (Apache-2.0).</p>

<div align="center">

<img src="docs/logo.png" width="120" alt="Hintily logo" />

# Hintily: open-source AI-ассистент для собеседований и помощник на встречах

**Ответ — пока вопрос ещё задают.**

> Hintily is a rebranded desktop app. The hosted account service, pricing information, downloads and guides linked below belong to the upstream Meetingly project. Hintily’s own account, billing and release infrastructure is pending. AI requests use a Hintily-managed relay configured with OpenAI.

Hintily is a free, open-source AI assistant for job interviews and live meetings on Windows, macOS and Linux. It listens to Zoom, Google Meet, Microsoft Teams or any other call, transcribes it on your own computer and puts the answer on screen the moment a question is asked. The application uses a managed AI relay, configured by the service operator. A free alternative to Cluely, Interview Coder, Final Round AI, LockedIn AI and Parakeet AI.

<p align="center"><!-- languages --><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <b>Русский</b> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a></p>

<a href="https://meetinglyai.com/download/Meetingly-Setup.exe"><img src="https://img.shields.io/badge/Windows-1c1a17?style=for-the-badge&logo=windows&logoColor=white" alt="Download for Windows" /></a>
&nbsp;
<a href="https://meetinglyai.com/download/Meetingly-mac-arm64.dmg"><img src="https://img.shields.io/badge/macOS-1c1a17?style=for-the-badge&logo=apple&logoColor=white" alt="Download for macOS (Apple Silicon)" /></a>
&nbsp;
<a href="https://meetinglyai.com/download/Meetingly-linux.AppImage"><img src="https://img.shields.io/badge/Linux-1c1a17?style=for-the-badge&logo=linux&logoColor=white" alt="Download for Linux (AppImage)" /></a>

<sub>Также: <a href="https://meetinglyai.com/download/Meetingly-mac-x64.dmg">Intel Mac</a> · <a href="https://meetinglyai.com/download/Meetingly-linux.deb">Debian / Ubuntu (.deb)</a> · <a href="https://meetinglyai.com/download/Meetingly.exe">Windows portable</a> · <a href="https://meetinglyai.com">meetinglyai.com</a></sub>

![License](https://img.shields.io/badge/license-Apache_2.0-blue)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-555)
![Speech recognition](https://img.shields.io/badge/speech_recognition-on--device-8a5cf6)
![Languages](https://img.shields.io/badge/languages-28-0a7ea4)

<img src="docs/demo.gif" width="880" alt="Hintily answering interview questions as they are asked, with suggested questions on the left" />

</div>

## Практические руководства

[Get started](https://meetinglyai.com/blog/ai-meeting-assistant-without-bot/) · [Local and cloud data flows](https://meetinglyai.com/blog/local-vs-cloud-transcription/) · [Meeting notes template](https://meetinglyai.com/blog/meeting-notes-template/)

## Возможности

- **Настоящие ответы — мгновенно.** Когда собеседник что-то спрашивает, нажмите *Answer* (или позвольте автоответчику Pro сделать это): одна жирная фраза, которую можно произнести, а затем несколько ключевых пунктов для развития ответа. Никаких советов и «можно упомянуть…».
- **Подсказки с вопросами.** Боковая колонка следит за разговором и предлагает вопросы в один клик: только что заданный вопрос, всплывшие термины, вероятный следующий вопрос.
- **Распознавание речи на вашем компьютере.** NVIDIA Nemotron локально расшифровывает речь на 28 языках. Когда предложение заканчивается, вторая модель повторно расшифровывает его точнее: Parakeet Ultra — для 20 европейских языков, Qwen3-ASR — для китайского, японского, корейского и вьетнамского. При выборе облачной расшифровки аудио вместо этого отправляется в Deepgram.
- **Вы и собеседники — отдельно.** Ваш микрофон и звук звонка расшифровываются раздельно, поэтому расшифровка читается как чат.
- **Анализ экрана.** Один клик считывает то, что на экране (задачу по коду, слайд, вопрос), и отвечает.
- **Защита контента при демонстрации экрана.** Использует защиту ОС на Windows и macOS. Некоторые способы захвата всё равно могут включить окно; Linux не предлагает такой же защиты.
- **Отчёты по встречам.** Каждая встреча заканчивается кратким итогом, решениями, задачами и последующими шагами.
- **Транскрипты сохраняются как текстовые файлы.** Каждый сеанс сохраняется в *Documents/Hintily* как обычный файл .txt с репликами You и Them, поэтому Hintily также работает как бесплатное приложение для транскрибации — без AI и аккаунта.
- **Managed OpenAI answers.** The relay handles provider credentials, models and usage limits.
- **Automatic updates** are supported when a Hintily release feed is configured. Updates are deferred during active calls.

**Работает с** Zoom, Google Meet, Microsoft Teams, Slack huddles, Discord, Webex и любым другим приложением, которое воспроизводит звонок на вашем компьютере. Бот не подключается к встрече: Hintily слушает аудио вашего компьютера.

## Для чего его используют

- **Собеседования.** Ответы на поведенческие, технические и HR-вопросы на основе вашего CV и описания вакансии, которые вы один раз вставляете в *Instructions*.
- **Технические собеседования с кодом.** Анализ экрана считывает задачу на экране (LeetCode, HackerRank, CoderPad, Codility или общий редактор) и отвечает подходом и кодом.
- **Продажи и звонки с клиентами.** Ответ на вопрос клиента, пока он ещё говорит, и отчёт со следующими шагами после звонка.
- **Встречи и лекции.** Живая расшифровка на 28 языках, предлагаемые вопросы и резюме с решениями и задачами.

## Upstream plan reference

The original upstream project offers the following plans. Hintily’s account and billing service will define its own customer access.

| | Бесплатно | Lite | Pro |
|---|---|---|---|
| Цена | $0 | $9.99 / месяц | $19.99 / месяц |
| Ответы | 50 в неделю | 150 в день | 300 в день |
| Автоответ (отвечает на вопросы по мере их поступления) | — (нажмите «Ответить») | Включено | Включено |
| Анализ экрана | 3 в день | 15 в день | 50 в день |
| Подсказки в реальном времени | Около 30 минут в день | Около 2 часов в день | Около 4 часов в день |
| Отчёты о встречах | 1 в день | 5 в день | 20 в день |
| Компьютеры | 1 | 1 | 2 |

Upstream account billing and creator rewards are available through [Meetingly’s plan page](https://account.meetinglyai.com/dashboard/plan) and [creator program](https://meetinglyai.com/creators/).

## Run the managed AI relay locally

Copy `relay/relay.env.example` to `relay/.env` and configure `OPENAI_API_KEY`. For local development, set `HINTILY_LOCAL_DEV=1`, `HOST=127.0.0.1` and `TRUST_PROXY=0`. The local development plan supports automatic answers without a connected customer account.

```bash
cd relay
npm ci
npm start
```

The default desktop relay is `http://127.0.0.1:8090`. The operator can configure `DEFAULT_MODEL` in the relay environment. The OpenAI provider credential is stored only in the relay environment.

## Upstream comparison with Cluely, Pluely, Interview Coder, Final Round AI, LockedIn AI and Parakeet AI

| | **Meetingly (upstream)** | Cluely | Pluely | Interview Coder | Final Round AI | LockedIn AI | Parakeet AI |
|---|---|---|---|---|---|---|---|
| Цена | **Бесплатно**, Lite $9.99, Pro $19.99 / месяц | Бесплатный тариф, Pro $19.99 / месяц | Бесплатно со своими ключами, Pro от $15 / месяц, $120 навсегда | $299 / месяц или $799 навсегда | Pro от $25 / месяц | $54.99 / месяц или $39.99 / месяц при оплате каждые 3 месяца | €129.90 / месяц или кредиты |
| Бесплатные AI-ответы без собственного ключа | **50 в неделю** | "Ограниченные AI-ответы" | — | Нет: для AI нужна подписка | Нет: для онлайн-сессий нужен Pro | — | Одна 10-минутная сессия |
| Скрытие при демонстрации экрана | **На каждом плане; действуют ограничения ОС и способа захвата** | Только Pro + Undetectability, $149.99 / месяц | На каждом плане | На каждом плане | Pro | — | Платные планы |
| Linux | **AppImage и .deb** | — | .deb | — | — | — | Только в Chrome |
| Open source | **Apache-2.0** | — | GPL-3.0 | — | — | — | — |
| Распознавание речи на вашем компьютере | **Да, 28 языков** | — | — | — | — | — | — |

<sub>С собственных сайтов продуктов (<a href="https://cluely.com/pricing">cluely.com/pricing</a>, <a href="https://pluely.com/pricing">pluely.com/pricing</a>, <a href="https://www.interviewcoder.co">interviewcoder.co</a>, <a href="https://www.finalroundai.com/pricing">finalroundai.com/pricing</a>, <a href="https://www.lockedinai.com/pricing">lockedinai.com/pricing</a>, <a href="https://www.parakeet-ai.com/pricing">parakeet-ai.com/pricing</a>), 5–11 октября 2026. — означает, что там не упомянуто.</sub>

<div align="center">
<img src="docs/transcript.jpg" width="720" alt="Live transcript with You and Them separated, and suggested questions" />
</div>

## Как это работает

```mermaid
flowchart LR
  A["Microphone + call audio"] -->|"Local transcription (default)"| B["On-device speech model"]
  A -->|"Cloud transcription selected"| H["Hintily relay → Deepgram"]
  B --> C["Live transcript"]
  H --> C
  C -->|"AI request"| F["Hintily relay + OpenAI"]
  F --> D["Answers, suggestions and reports"]
  C -.->|"When account is connected"| S["Account sync"]
```

Audio is processed on your computer when local transcription is selected. Choosing cloud transcription sends audio through the relay to Deepgram. AI answers send relevant transcript text, questions and requested screenshots through the managed relay to OpenAI. Connected-account synchronization is a separate data path.

## Примечания по установке

Установщики пока не подписаны кодовой подписью, поэтому при первом запуске появится один запрос:

- **Windows:** SmartScreen сообщит, что приложение не распознано. Нажмите *More info*, затем *Run anyway*.
- **macOS:** откройте System Settings → Privacy & Security и нажмите *Open Anyway*. Держите приложение в Applications, чтобы оно могло обновляться самостоятельно.
- **Linux:** `chmod +x Meetingly-linux.AppImage` and run it, or install the .deb.

## Разработка

Начиная с версии 1.3.5 десктопное приложение написано на Rust ([Tauri 2](https://tauri.app)): захват аудио, распознавание речи на устройстве, AI-запросы, синхронизация аккаунта, окна и обновления. Интерфейс использует тот же код React, отображаемый в системном веб-представлении.

```bash
cd app
npm install
npm run fetch:asr                               # speech engine for your platform
npx vite build --config vite.tauri.config.mts   # the interface
cd src-tauri
cargo run                                       # Hintily
```

| Команда | Что делает |
|---|---|
| `cargo test --lib` (в `app/src-tauri`) | Модульные тесты Rust, включая тесты автоответов |
| `IGPT_SMOKE=1 HINTILY_USER_DATA=<temp folder> cargo run` | Запустить приложение с временным профилем, проверить окна, транскрипцию, AI и снимки экрана, затем выйти |
| `npx @tauri-apps/cli build` | Собрать установщик для этого компьютера (сборки для всех платформ выполняются в GitHub Actions) |
| `npm test` | Тесты интерфейса и общего кода |

```
app/src-tauri/  desktop app: Rust, Tauri 2, transcribe.cpp for on-device speech
app/src/        its interface: React 19, Vite 8, TypeScript, Tailwind
app/electron/   the previous Electron app (Linux 1.3.4, and the 1.3.5 update that moves Windows installs to Rust)
relay/          the small Node service behind the hosted plans (holds the API keys, picks the model per task)
docs/           images for this page
```

## Local configuration

Hintily uses its own `Hintily` application-data folder and `Documents/Hintily` for transcripts. Use `HINTILY_USER_DATA` or `HINTILY_MODEL_DIR` to select a different location. Use `HINTILY_RELAY_URL` and `HINTILY_ACCOUNT_URL` to configure the managed relay and account service; their development defaults are localhost ports 8090 and 8091. Automatic updates require a configured `HINTILY_UPDATE_URL`; Tauri updates also require the new signing public key (`HINTILY_UPDATE_PUBKEY` or a release-specific Tauri config). The Windows Electron-to-Tauri installer bridge requires `HINTILY_RUST_BRIDGE_URL`.

## FAQ

### Hintily бесплатный?

The code is open source under Apache-2.0. The managed relay applies plan limits; Hintily’s commercial pricing is pending.

### Hintily — альтернатива Cluely?

Yes. It does the same job (live answers in an overlay during a call), and it is open source, runs on Linux too, hides from screen sharing on the free plan and uses a managed AI relay.

### Он работает с Zoom, Google Meet и Microsoft Teams?

Да, как и с любым другим приложением для звонков. Hintily захватывает звук компьютера (loopback на Windows, перехват аудио на macOS 14.6 и новее, устройства мониторинга PulseAudio на Linux), поэтому к встрече ничего не подключается и собеседники не видят бота.

### Он скрыт при демонстрации экрана? Его невозможно обнаружить?

На Windows и macOS окна используют защиту ОС от захвата экрана, поэтому при демонстрации экрана и в записях они обычно не видны. Некоторые способы захвата всё равно могут их включить, в Linux такой защиты нет, а Hintily не создан для обхода прокторингового ПО. Ни один инструмент не может честно обещать, что его невозможно обнаружить.

### Может ли он помочь на coding interviews?

Yes. Screen analysis takes a screenshot only when you press it, reads the task (LeetCode, HackerRank, CoderPad, Codility or any editor) and answers with an approach and code. The relay uses a model that accepts images.

### Можно ли использовать его только для транскрибации, без AI?

Да. Нажмите Listen, и Hintily транскрибирует звонок на вашем компьютере на 28 языках без ограничения по времени, сохраняя каждый сеанс как файл .txt в *Documents/Hintily*. Живые подсказки и автоответ отключены; единственный автоматически выполняемый этап с AI — отчёт в конце встречи.

### Может ли он работать полностью офлайн?

Speech recognition already runs on your computer: NVIDIA Nemotron (about 560 MB) plus the model that rewrites each sentence in your meeting language (550 to 650 MB), each downloaded once. AI answers require the managed relay and its OpenAI connection.

### Какие языки он поддерживает?

28, как для расшифровки, так и для ответов: английский, арабский, болгарский, китайский, хорватский, чешский, датский, нидерландский, эстонский, финский, французский, немецкий, хинди, венгерский, итальянский, японский, корейский, норвежский, польский, португальский, румынский, русский, словацкий, испанский, шведский, турецкий, украинский и вьетнамский.

### Где хранятся мои данные?

Расшифровки и отчёты сохраняются на вашем компьютере. В бесплатном аккаунте ваши инструкции, настройки и отчёты о встречах также синхронизируются с другими вашими компьютерами. Аудио не хранится. Подробности: [политика конфиденциальности](https://meetinglyai.com/privacy).

Чтобы встречи не попадали на наши серверы, включите *Хранить встречи на этом компьютере* на вкладке настроек приложения: транскрибация выполняется на вашем компьютере, отчёт о встрече не создаётся, а встречи не синхронизируются с вашей учётной записью. В ИИ отправляются только используемые вами ответы и предложенные вопросы.

## Благодарности

Распознавание речи на устройстве работает через [transcribe.cpp](https://github.com/handy-computer/transcribe.cpp) с использованием [NVIDIA Nemotron 3.5 ASR Streaming](https://huggingface.co/handy-computer/nemotron-3.5-asr-streaming-0.6b-gguf) (OpenMDW-1.1), [Parakeet Ultra](https://huggingface.co/moondream/parakeet-ultra) от Moondream (CC-BY-4.0) и [Qwen3-ASR](https://huggingface.co/Qwen/Qwen3-ASR-0.6B) от команды Qwen, Alibaba (Apache-2.0).

## Участие в разработке

Вклады приветствуются, см. [CONTRIBUTING](.github/CONTRIBUTING.md). Вопросы безопасности: [SECURITY](.github/SECURITY.md).

Если Hintily вам помогает, ⭐ поможет другим людям найти его.

## Upstream service

The original Meetingly hosted plan uses [AI Prime Tech](https://aiprimetech.io). Hintily now defaults to a local managed OpenAI relay while its own business layer is developed.

<div align="center">
<sub>Лицензия Apache-2.0.</sub>
</div>
