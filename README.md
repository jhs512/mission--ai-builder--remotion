## RTX Mega Geometry Shorts

Remotion으로 제작한 1080x1920 세로 쇼츠 Composition입니다.

- Composition ID: `RtxMegaGeometryShort`
- 해상도: `1080x1920`
- FPS: `30`
- 길이: `50초`
- 구현 파일: `src/RtxMegaGeometryShort.tsx`

## 실행

```bash
npm install
npm run start
```

PowerShell에서 `npm`이 인식되지 않으면 Node.js LTS 설치 후 새 PowerShell 또는 새 Codex 세션을 열어 `npm --version`을 먼저 확인하세요.

## 한국어 TTS 생성

PowerShell에서 프로젝트 가상환경에 `edge-tts`를 설치한 뒤, 아래 명령으로 `public/voice.mp3`를 생성합니다.

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install edge-tts
New-Item -ItemType Directory -Force public
edge-tts --voice ko-KR-SunHiNeural --rate +10% --pitch -2Hz --file script.txt --write-media public/voice.mp3
```

생성된 `public/voice.mp3`는 `RtxMegaGeometryShort` Composition에서 자동으로 재생됩니다.
영상에는 `public/bgm.wav`도 함께 포함되어 있으며, Remotion에서 내레이션은 `volume={1}`, BGM은 `volume={0.12}`로 재생됩니다.

## 렌더링

```bash
npm run render
```

직접 명령을 실행하려면 아래처럼 렌더링할 수 있습니다.

```bash
npx remotion render src/index.ts RtxMegaGeometryShort out/rtx-mega-geometry-short.mp4
```
