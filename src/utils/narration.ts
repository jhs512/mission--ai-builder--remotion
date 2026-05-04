// Parses inline pronunciation syntax: [표시텍스트(pron:TTS텍스트)]
// e.g. [double(pron:더블)] → display: "double", TTS: "더블"

export function toDisplayText(text: string): string {
  return text.replace(/\[([^(]+)\(pron:[^)]*\)\]/g, '$1');
}

export function toTTSText(text: string): string {
  return text.replace(/\[([^(]+)\(pron:([^)]*)\)\]/g, (_match, display, pron) => {
    if (pron === '') return '';
    return pron || display;
  });
}
