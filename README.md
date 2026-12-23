<p align="center">Hintily is based on the open-source <a href="https://github.com/iskandaryv/meetingly-ai">Meetingly project</a> (Apache-2.0).</p>

<div align="center">

<img src="docs/logo.png" width="120" alt="Hintily logo" />

# Hintily: open-source AI interview assistant and meeting copilot

**The answer, while they're still asking.**

> Hintily is a rebranded desktop app. The hosted account service, pricing information, downloads and guides linked below belong to the upstream Meetingly project. Hintily’s own account, billing and release infrastructure is pending. AI requests use a Hintily-managed relay configured with OpenAI.

Hintily is a free, open-source AI assistant for job interviews and live meetings on Windows, macOS and Linux. It listens to Zoom, Google Meet, Microsoft Teams or any other call, transcribes it on your own computer and puts the answer on screen the moment a question is asked. The application uses a managed AI relay, configured by the service operator. A free alternative to Cluely, Interview Coder, Final Round AI, LockedIn AI and Parakeet AI.

<p align="center"><!-- languages --><b>English</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ru.md">Русский</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a></p>

<a href="https://meetinglyai.com/download/Meetingly-Setup.exe"><img src="https://img.shields.io/badge/Windows-1c1a17?style=for-the-badge&logo=windows&logoColor=white" alt="Download for Windows" /></a>
&nbsp;
<a href="https://meetinglyai.com/download/Meetingly-mac-arm64.dmg"><img src="https://img.shields.io/badge/macOS-1c1a17?style=for-the-badge&logo=apple&logoColor=white" alt="Download for macOS (Apple Silicon)" /></a>
&nbsp;
<a href="https://meetinglyai.com/download/Meetingly-linux.AppImage"><img src="https://img.shields.io/badge/Linux-1c1a17?style=for-the-badge&logo=linux&logoColor=white" alt="Download for Linux (AppImage)" /></a>

<sub>Also: <a href="https://meetinglyai.com/download/Meetingly-mac-x64.dmg">Intel Mac</a> · <a href="https://meetinglyai.com/download/Meetingly-linux.deb">Debian / Ubuntu (.deb)</a> · <a href="https://meetinglyai.com/download/Meetingly.exe">Windows portable</a> · <a href="https://meetinglyai.com">meetinglyai.com</a></sub>

![License](https://img.shields.io/badge/license-Apache_2.0-blue)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-555)
![Speech recognition](https://img.shields.io/badge/speech_recognition-on--device-8a5cf6)
![Languages](https://img.shields.io/badge/languages-28-0a7ea4)

<img src="docs/demo.gif" width="880" alt="Hintily answering interview questions as they are asked, with suggested questions on the left" />

</div>

## Practical guides

[Get started](https://meetinglyai.com/blog/ai-meeting-assistant-without-bot/) · [Local and cloud data flows](https://meetinglyai.com/blog/local-vs-cloud-transcription/) · [Meeting notes template](https://meetinglyai.com/blog/meeting-notes-template/)

## Features

- **Real answers, instantly.** When the other side asks something, press *Answer* (or let Pro's auto-answer do it): one bold line you can say, then a few catch points to expand on. No coaching, no "you could mention…".
- **Suggested questions.** A side column follows the conversation and offers one-click questions: the question you were just asked, terms that came up, the likely next question.
- **Speech recognition on your computer.** NVIDIA Nemotron transcribes locally in 28 languages as people speak. When a sentence ends, a second model writes it again more accurately: Parakeet Ultra for 20 European languages, Qwen3-ASR for Chinese, Japanese, Korean and Vietnamese. Optional cloud transcription sends audio to Deepgram instead.
- **You and Them, separated.** Your microphone and the call audio are transcribed apart, so the transcript reads like a chat.
- **Screen analysis.** One click reads what is on your screen (a coding task, a slide, a question) and answers it.
- **Screen-share content protection.** Uses OS protection on Windows and macOS. Some capture methods can still include the window; Linux does not offer the same protection.
- **Meeting reports.** Every meeting ends with a summary, decisions, action items and follow-ups.
- **Transcripts saved as text files.** Every session is saved to *Documents/Hintily* as a plain .txt with You and Them on each turn, so Hintily also works as a free transcription app, with no AI and no account.
- **Managed OpenAI answers.** The relay handles provider credentials, models and usage limits.
- **Automatic updates** are supported when a Hintily release feed is configured. Updates are deferred during active calls.

**Works with** Zoom, Google Meet, Microsoft Teams, Slack huddles, Discord, Webex and any other app that plays the call on your computer. No bot joins the meeting: Hintily listens to your computer's audio.

## What people use it for

- **Job interviews.** Behavioral, technical and HR questions answered from your CV and the job description, which you paste once into *Instructions*.
- **Coding interviews.** Screen analysis reads the task on screen (LeetCode, HackerRank, CoderPad, Codility or a shared editor) and answers with an approach and code.
- **Sales and client calls.** The answer to a customer's question while they are still talking, and a report with next steps afterwards.
- **Meetings and lectures.** A live transcript in 28 languages, suggested questions, and a summary with decisions and action items.

## Upstream plan reference

The original upstream project offers the following plans. Hintily’s account and billing service will define its own customer access.

| | Free | Lite | Pro |
|---|---|---|---|
| Price | $0 | $9.99 / month | $19.99 / month |
| Answers | 50 a week | 150 a day | 300 a day |
| Auto-answer (answers questions as they're asked) | — (press Answer) | Included | Included |
| Screen analysis | 3 a day | 15 a day | 50 a day |
| Live suggestions | About 30 minutes a day | About 2 hours a day | About 4 hours a day |
| Meeting reports | 1 a day | 5 a day | 20 a day |
| Computers | 1 | 1 | 2 |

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
| Price | **Free**, Lite $9.99, Pro $19.99 / month | Free plan, Pro $19.99 / month | Free with your own keys, Pro from $15 / month, $120 lifetime | $299 / month or $799 lifetime | Pro from $25 / month | $54.99 / month, or $39.99 / month billed every 3 months | €129.90 / month, or credits |
| Free AI answers without your own key | **50 a week** | "Limited AI responses" | — | None: AI needs a subscription | None: live sessions need Pro | — | One 10-minute session |
| Hidden from screen sharing | **Every plan; OS and capture-method limitations apply** | Only Pro + Undetectability, $149.99 / month | Every plan | Every plan | Pro | — | Paid plans |
| Linux | **AppImage and .deb** | — | .deb | — | — | — | In Chrome only |
| Open source | **Apache-2.0** | — | GPL-3.0 | — | — | — | — |
| Speech recognition on your computer | **Yes, 28 languages** | — | — | — | — | — | — |

<sub>From each product's own site (<a href="https://cluely.com/pricing">cluely.com/pricing</a>, <a href="https://pluely.com/pricing">pluely.com/pricing</a>, <a href="https://www.interviewcoder.co">interviewcoder.co</a>, <a href="https://www.finalroundai.com/pricing">finalroundai.com/pricing</a>, <a href="https://www.lockedinai.com/pricing">lockedinai.com/pricing</a>, <a href="https://www.parakeet-ai.com/pricing">parakeet-ai.com/pricing</a>), 5–11 October 2026. — means not mentioned there.</sub>

<div align="center">
<img src="docs/transcript.jpg" width="720" alt="Live transcript with You and Them separated, and suggested questions" />
</div>

## How it works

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

## Install notes

The installers aren't code-signed yet, so the first launch asks once:

- **Windows:** SmartScreen says the app is unrecognized. Click *More info*, then *Run anyway*.
- **macOS:** open System Settings → Privacy & Security and click *Open Anyway*. Keep the app in Applications so it can update itself.
- **Linux:** `chmod +x Meetingly-linux.AppImage` and run it, or install the .deb.

## Development

Since 1.3.5 the desktop app is written in Rust ([Tauri 2](https://tauri.app)): audio capture, on-device speech recognition, AI requests, account sync, windows and updates. The interface is the same React code drawn in the system's web view.

```bash
cd app
npm install
npm run fetch:asr                               # speech engine for your platform
npx vite build --config vite.tauri.config.mts   # the interface
cd src-tauri
cargo run                                       # Hintily
```

| Command | What it does |
|---|---|
| `cargo test --lib` (in `app/src-tauri`) | Rust unit tests, including the auto-answer tests |
| `IGPT_SMOKE=1 HINTILY_USER_DATA=<temp folder> cargo run` | Start the app on a throwaway profile, check windows, transcription, AI and screenshots, quit |
| `npx @tauri-apps/cli build` | Build the installer for this computer (all platforms build in GitHub Actions) |
| `npm test` | Interface and shared code tests |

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

### Is Hintily free?

The code is open source under Apache-2.0. The managed relay applies plan limits; Hintily’s commercial pricing is pending.

### Is Hintily a Cluely alternative?

Yes. It does the same job (live answers in an overlay during a call), and it is open source, runs on Linux too, hides from screen sharing on the free plan and uses a managed AI relay.

### Does it work with Zoom, Google Meet and Microsoft Teams?

Yes, and with any other call app. Hintily captures your computer's audio (loopback on Windows, an audio tap on macOS 14.6 and later, PulseAudio monitor devices on Linux), so nothing joins the meeting and the other side sees no bot.

### Is it hidden from screen sharing? Is it undetectable?

On Windows and macOS the windows use the operating system's screen-capture protection, so screen shares and recordings normally leave them out. Some capture methods can still include them, Linux has no such protection, and Hintily is not built to get around proctoring software. No tool can honestly promise to be undetectable.

### Can it help in coding interviews?

Yes. Screen analysis takes a screenshot only when you press it, reads the task (LeetCode, HackerRank, CoderPad, Codility or any editor) and answers with an approach and code. The relay uses a model that accepts images.

### Can I use it only for transcription, without AI?

Yes. Press Listen and Hintily transcribes the call on your computer in 28 languages, with no time limit, and saves each session as a .txt file in *Documents/Hintily*. Live suggestions and auto-answer start off; the only AI step that runs on its own is the report at the end of a meeting.

### Can it run fully offline?

Speech recognition already runs on your computer: NVIDIA Nemotron (about 560 MB) plus the model that rewrites each sentence in your meeting language (550 to 650 MB), each downloaded once. AI answers require the managed relay and its OpenAI connection.

### Which languages does it support?

28, for both transcription and answers: English, Arabic, Bulgarian, Chinese, Croatian, Czech, Danish, Dutch, Estonian, Finnish, French, German, Hindi, Hungarian, Italian, Japanese, Korean, Norwegian, Polish, Portuguese, Romanian, Russian, Slovak, Spanish, Swedish, Turkish, Ukrainian and Vietnamese.

### Where is my data stored?

Transcripts and reports are saved on your computer. With a free account, your instructions, settings and meeting reports also sync to your other computers. Audio is not stored. Details: [privacy policy](https://meetinglyai.com/privacy).

To keep meetings off our servers, turn on *Keep meetings on this computer* in the app's Settings tab: transcription runs on your computer, no meeting report is made and meetings don't sync to your account. Only the answers and suggested questions you use go to the AI.

## Credits

On-device speech recognition runs through [transcribe.cpp](https://github.com/handy-computer/transcribe.cpp) with [NVIDIA Nemotron 3.5 ASR Streaming](https://huggingface.co/handy-computer/nemotron-3.5-asr-streaming-0.6b-gguf) (OpenMDW-1.1), [Parakeet Ultra](https://huggingface.co/moondream/parakeet-ultra) by Moondream (CC-BY-4.0) and [Qwen3-ASR](https://huggingface.co/Qwen/Qwen3-ASR-0.6B) by the Qwen team, Alibaba (Apache-2.0).

## Contributing

Contributions are welcome, see [CONTRIBUTING](.github/CONTRIBUTING.md). Security issues: [SECURITY](.github/SECURITY.md).

If Hintily helps you, a ⭐ helps other people find it.

## Upstream service

The original Meetingly hosted plan uses [AI Prime Tech](https://aiprimetech.io). Hintily now defaults to a local managed OpenAI relay while its own business layer is developed.

<div align="center">
<sub>Apache-2.0 licensed.</sub>
</div>
