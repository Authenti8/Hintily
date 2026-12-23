<p align="center">Hintily is based on the open-source <a href="https://github.com/iskandaryv/meetingly-ai">Meetingly project</a> (Apache-2.0).</p>

<div align="center">

<img src="docs/logo.png" width="120" alt="Hintily logo" />

# Hintily: asistente de AI open-source para entrevistas y copiloto de reuniones

**La respuesta, mientras aún están preguntando.**

> Hintily is a rebranded desktop app. The hosted account service, pricing information, downloads and guides linked below belong to the upstream Meetingly project. Hintily’s own account, billing and release infrastructure is pending. AI requests use a Hintily-managed relay configured with OpenAI.

Hintily is a free, open-source AI assistant for job interviews and live meetings on Windows, macOS and Linux. It listens to Zoom, Google Meet, Microsoft Teams or any other call, transcribes it on your own computer and puts the answer on screen the moment a question is asked. The application uses a managed AI relay, configured by the service operator. A free alternative to Cluely, Interview Coder, Final Round AI, LockedIn AI and Parakeet AI.

<p align="center"><!-- languages --><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ru.md">Русский</a> · <b>Español</b> · <a href="README.pt-BR.md">Português</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a></p>

<a href="https://meetinglyai.com/download/Meetingly-Setup.exe"><img src="https://img.shields.io/badge/Windows-1c1a17?style=for-the-badge&logo=windows&logoColor=white" alt="Download for Windows" /></a>
&nbsp;
<a href="https://meetinglyai.com/download/Meetingly-mac-arm64.dmg"><img src="https://img.shields.io/badge/macOS-1c1a17?style=for-the-badge&logo=apple&logoColor=white" alt="Download for macOS (Apple Silicon)" /></a>
&nbsp;
<a href="https://meetinglyai.com/download/Meetingly-linux.AppImage"><img src="https://img.shields.io/badge/Linux-1c1a17?style=for-the-badge&logo=linux&logoColor=white" alt="Download for Linux (AppImage)" /></a>

<sub>También: <a href="https://meetinglyai.com/download/Meetingly-mac-x64.dmg">Intel Mac</a> · <a href="https://meetinglyai.com/download/Meetingly-linux.deb">Debian / Ubuntu (.deb)</a> · <a href="https://meetinglyai.com/download/Meetingly.exe">Windows portable</a> · <a href="https://meetinglyai.com">meetinglyai.com</a></sub>

![License](https://img.shields.io/badge/license-Apache_2.0-blue)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-555)
![Speech recognition](https://img.shields.io/badge/speech_recognition-on--device-8a5cf6)
![Languages](https://img.shields.io/badge/languages-28-0a7ea4)

<img src="docs/demo.gif" width="880" alt="Hintily answering interview questions as they are asked, with suggested questions on the left" />

</div>

## Guías prácticas

[Get started](https://meetinglyai.com/blog/ai-meeting-assistant-without-bot/) · [Local and cloud data flows](https://meetinglyai.com/blog/local-vs-cloud-transcription/) · [Meeting notes template](https://meetinglyai.com/blog/meeting-notes-template/)

## Funciones

- **Respuestas reales, al instante.** Cuando la otra persona pregunte algo, pulsa *Answer* (o deja que la respuesta automática de Pro lo haga): una línea en negrita que puedas decir y, después, algunos puntos clave para ampliar. Sin consejos ni «podrías mencionar…».
- **Preguntas sugeridas.** Una columna lateral sigue la conversación y ofrece preguntas con un clic: la pregunta que te acaban de hacer, términos que surgieron, la probable siguiente pregunta.
- **Reconocimiento de voz en tu ordenador.** NVIDIA Nemotron transcribe localmente en 28 idiomas mientras las personas hablan. Cuando termina una frase, un segundo modelo vuelve a escribirla con mayor precisión: Parakeet Ultra para 20 idiomas europeos y Qwen3-ASR para chino, japonés, coreano y vietnamita. La transcripción opcional en la nube envía el audio a Deepgram.
- **Tú y ellos, separados.** Tu micrófono y el audio de la llamada se transcriben por separado, así que la transcripción se lee como un chat.
- **Análisis de pantalla.** Un clic lee lo que hay en tu pantalla (una tarea de programación, una diapositiva, una pregunta) y lo responde.
- **Protección del contenido al compartir pantalla.** Usa la protección del sistema operativo en Windows y macOS. Algunos métodos de captura aún pueden incluir la ventana; Linux no ofrece la misma protección.
- **Informes de reunión.** Cada reunión termina con un resumen, decisiones, tareas y seguimientos.
- **Transcripciones guardadas como archivos de texto.** Cada sesión se guarda en *Documents/Hintily* como un archivo .txt sencillo, con Tú y Ellos en cada turno, así que Hintily también funciona como una aplicación gratuita de transcripción, sin AI ni cuenta.
- **Managed OpenAI answers.** The relay handles provider credentials, models and usage limits.
- **Automatic updates** are supported when a Hintily release feed is configured. Updates are deferred during active calls.

**Funciona con** Zoom, Google Meet, Microsoft Teams, reuniones de Slack, Discord, Webex y cualquier otra app que reproduzca la llamada en tu ordenador. Ningún bot se une a la reunión: Hintily escucha el audio de tu ordenador.

## Para qué lo usa la gente

- **Entrevistas de trabajo.** Responde preguntas conductuales, técnicas y de RR. HH. a partir de tu CV y la descripción del puesto, que pegas una vez en *Instructions*.
- **Entrevistas de programación.** El análisis de pantalla lee la tarea en pantalla (LeetCode, HackerRank, CoderPad, Codility o un editor compartido) y responde con un enfoque y código.
- **Ventas y llamadas con clientes.** La respuesta a la pregunta de un cliente mientras aún está hablando, y después un informe con los siguientes pasos.
- **Reuniones y clases.** Una transcripción en directo en 28 idiomas, preguntas sugeridas y un resumen con decisiones y tareas.

## Upstream plan reference

The original upstream project offers the following plans. Hintily’s account and billing service will define its own customer access.

| | Gratis | Lite | Pro |
|---|---|---|---|
| Precio | $0 | $9.99 / mes | $19.99 / mes |
| Respuestas | 50 a la semana | 150 al día | 300 al día |
| Respuesta automática (responde las preguntas a medida que se hacen) | — (pulsa Responder) | Incluida | Incluida |
| Análisis de pantalla | 3 al día | 15 al día | 50 al día |
| Sugerencias en directo | Unos 30 minutos al día | Unas 2 horas al día | Unas 4 horas al día |
| Informes de reuniones | 1 al día | 5 al día | 20 al día |
| Ordenadores | 1 | 1 | 2 |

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
| Precio | **Gratis**, Lite $9.99, Pro $19.99 / mes | Plan gratuito, Pro $19.99 / mes | Gratis con tus propias claves, Pro desde $15 / mes, $120 de por vida | $299 / mes o $799 de por vida | Pro desde $25 / mes | $54.99 / mes, o $39.99 / mes facturados cada 3 meses | €129.90 / mes, o créditos |
| Respuestas gratuitas de IA sin clave propia | **50 a la semana** | "Respuestas de IA limitadas" | — | Ninguna: la IA requiere una suscripción | Ninguna: las sesiones en directo requieren Pro | — | Una sesión de 10 minutos |
| Oculto al compartir pantalla | **Todos los planes; se aplican limitaciones del sistema operativo y del método de captura** | Solo Pro + Undetectability, $149.99 / mes | Todos los planes | Todos los planes | Pro | — | Planes de pago |
| Linux | **AppImage y .deb** | — | .deb | — | — | — | Solo en Chrome |
| Open source | **Apache-2.0** | — | GPL-3.0 | — | — | — | — |
| Reconocimiento de voz en tu ordenador | **Sí, 28 idiomas** | — | — | — | — | — | — |

<sub>De la web de cada producto (<a href="https://cluely.com/pricing">cluely.com/pricing</a>, <a href="https://pluely.com/pricing">pluely.com/pricing</a>, <a href="https://www.interviewcoder.co">interviewcoder.co</a>, <a href="https://www.finalroundai.com/pricing">finalroundai.com/pricing</a>, <a href="https://www.lockedinai.com/pricing">lockedinai.com/pricing</a>, <a href="https://www.parakeet-ai.com/pricing">parakeet-ai.com/pricing</a>), 5–11 de octubre de 2026. — significa que no se menciona allí.</sub>

<div align="center">
<img src="docs/transcript.jpg" width="720" alt="Live transcript with You and Them separated, and suggested questions" />
</div>

## Cómo funciona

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

## Notas de instalación

Los instaladores aún no están firmados con código, así que el primer inicio lo pedirá una vez:

- **Windows:** SmartScreen dice que la app no se reconoce. Haz clic en *Más información* y luego en *Ejecutar de todos modos*.
- **macOS:** abre Ajustes del Sistema → Privacidad y seguridad y haz clic en *Abrir de todos modos*. Mantén la app en Aplicaciones para que pueda actualizarse sola.
- **Linux:** `chmod +x Meetingly-linux.AppImage` and run it, or install the .deb.

## Desarrollo

Desde la versión 1.3.5, la aplicación de escritorio está escrita en Rust ([Tauri 2](https://tauri.app)): captura de audio, reconocimiento de voz en el dispositivo, solicitudes de IA, sincronización de cuentas, ventanas y actualizaciones. La interfaz usa el mismo código React, renderizado en la vista web del sistema.

```bash
cd app
npm install
npm run fetch:asr                               # speech engine for your platform
npx vite build --config vite.tauri.config.mts   # the interface
cd src-tauri
cargo run                                       # Hintily
```

| Comando | Qué hace |
|---|---|
| `cargo test --lib` (en `app/src-tauri`) | Pruebas unitarias de Rust, incluidas las pruebas de respuesta automática |
| `IGPT_SMOKE=1 HINTILY_USER_DATA=<temp folder> cargo run` | Inicia la aplicación con un perfil temporal, comprueba las ventanas, la transcripción, la IA y las capturas de pantalla, y ciérrala |
| `npx @tauri-apps/cli build` | Compila el instalador para este equipo (todas las plataformas se compilan en GitHub Actions) |
| `npm test` | Pruebas de la interfaz y del código compartido |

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

### ¿Hintily es gratis?

The code is open source under Apache-2.0. The managed relay applies plan limits; Hintily’s commercial pricing is pending.

### ¿Hintily es una alternativa a Cluely?

Yes. It does the same job (live answers in an overlay during a call), and it is open source, runs on Linux too, hides from screen sharing on the free plan and uses a managed AI relay.

### ¿Funciona con Zoom, Google Meet y Microsoft Teams?

Sí, y con cualquier otra aplicación de llamadas. Hintily captura el audio de tu equipo (loopback en Windows, una captura de audio en macOS 14.6 y versiones posteriores, dispositivos de monitorización PulseAudio en Linux), por lo que nada se une a la reunión y la otra parte no ve ningún bot.

### ¿Se oculta al compartir pantalla? ¿Es indetectable?

En Windows y macOS, las ventanas usan la protección de captura de pantalla del sistema operativo, por lo que las pantallas compartidas y las grabaciones normalmente las excluyen. Algunos métodos de captura aún pueden incluirlas, Linux no tiene esa protección y Hintily no está creado para eludir software de supervisión. Ninguna herramienta puede prometer honestamente ser indetectable.

### ¿Puede ayudar en entrevistas de programación?

Yes. Screen analysis takes a screenshot only when you press it, reads the task (LeetCode, HackerRank, CoderPad, Codility or any editor) and answers with an approach and code. The relay uses a model that accepts images.

### ¿Puedo usarlo solo para transcribir, sin AI?

Sí. Pulsa Listen y Hintily transcribe la llamada en tu ordenador en 28 idiomas, sin límite de tiempo, y guarda cada sesión como un archivo .txt en *Documents/Hintily*. Las sugerencias en directo y el auto-answer están desactivados al principio; el único paso de AI que se ejecuta por sí solo es el informe al final de una reunión.

### ¿Puede funcionar totalmente sin conexión?

Speech recognition already runs on your computer: NVIDIA Nemotron (about 560 MB) plus the model that rewrites each sentence in your meeting language (550 to 650 MB), each downloaded once. AI answers require the managed relay and its OpenAI connection.

### ¿Qué idiomas admite?

28, tanto para transcripción como para respuestas: inglés, árabe, búlgaro, chino, croata, checo, danés, neerlandés, estonio, finés, francés, alemán, hindi, húngaro, italiano, japonés, coreano, noruego, polaco, portugués, rumano, ruso, eslovaco, español, sueco, turco, ucraniano y vietnamita.

### ¿Dónde se almacenan mis datos?

Las transcripciones y los informes se guardan en tu ordenador. Con una cuenta gratuita, tus Instructions, ajustes e informes de reuniones también se sincronizan con tus otros ordenadores. El audio no se almacena. Detalles: [política de privacidad](https://meetinglyai.com/privacy).

Para mantener las reuniones fuera de nuestros servidores, activa *Keep meetings on this computer* en la pestaña Settings de la aplicación: la transcripción se ejecuta en tu ordenador, no se genera ningún informe de la reunión y las reuniones no se sincronizan con tu cuenta. Solo se envían a la AI las respuestas y preguntas sugeridas que utilices.

## Créditos

El reconocimiento de voz en el dispositivo funciona mediante [transcribe.cpp](https://github.com/handy-computer/transcribe.cpp) con [NVIDIA Nemotron 3.5 ASR Streaming](https://huggingface.co/handy-computer/nemotron-3.5-asr-streaming-0.6b-gguf) (OpenMDW-1.1), [Parakeet Ultra](https://huggingface.co/moondream/parakeet-ultra) de Moondream (CC-BY-4.0) y [Qwen3-ASR](https://huggingface.co/Qwen/Qwen3-ASR-0.6B) del equipo de Qwen, Alibaba (Apache-2.0).

## Contribuir

Las contribuciones son bienvenidas; consulta [CONTRIBUTING](.github/CONTRIBUTING.md). Problemas de seguridad: [SECURITY](.github/SECURITY.md).

Si Hintily te ayuda, una ⭐ ayuda a que otras personas lo encuentren.

## Upstream service

The original Meetingly hosted plan uses [AI Prime Tech](https://aiprimetech.io). Hintily now defaults to a local managed OpenAI relay while its own business layer is developed.

<div align="center">
<sub>Licencia Apache-2.0.</sub>
</div>
