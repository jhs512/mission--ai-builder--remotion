import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { CONTENT } from "../../../../src/videos/java/concurrency/001-threadlocal/content";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../../../..");

const env = fs.readFileSync(path.join(ROOT, ".env"), "utf-8");
const API_KEY = env.match(/API_KEY="?([^"\n]+)"?/)?.[1]?.trim();
if (!API_KEY) throw new Error(".env에 API_KEY가 없습니다");

const VOICE_ID = "tc_62f223abb9d09c5b3131c7f2"; // Taesub
const OUT_DIR = path.join(ROOT, "public", "audio", "java", "concurrency", "001-threadlocal");
fs.mkdirSync(OUT_DIR, { recursive: true });

const SCENES = CONTENT.sceneOrder.map((id) => ({
  file: `${id}.wav`,
  text: CONTENT.narration[id],
}));

async function generate(scene: { file: string; text: string }) {
  const outPath = path.join(OUT_DIR, scene.file);

  if (fs.existsSync(outPath)) {
    console.log(`⏭  skip: ${scene.file} (already exists)`);
    return;
  }

  console.log(`🎙  generating: ${scene.file}`);
  const res = await fetch("https://api.typecast.ai/v1/text-to-speech", {
    method: "POST",
    headers: {
      "x-api-key": API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      voice_id: VOICE_ID,
      model: "ssfm-v21",
      text: scene.text,
      lang: "ko",
      speed_x: 1.0,
      tempo: 1.0,
      volume: 100,
      pitch: 0,
      xapi_hd: true,
      xapi_audio_format: "wav",
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`TTS 오류 [${scene.file}]: ${res.status} ${body}`);
  }

  const buf = await res.arrayBuffer();
  fs.writeFileSync(outPath, Buffer.from(buf));
  console.log(`✅  saved: ${scene.file}`);
}

async function main() {
  for (const scene of SCENES) {
    await generate(scene);
  }
}

main().catch(console.error);
