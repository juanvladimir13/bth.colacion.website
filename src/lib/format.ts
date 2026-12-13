import type { IDocente } from "@datatypes/datatypes";

const LOWERCASE_WORDS = new Set([
  "y",
  "e",
  "de",
  "del",
  "en",
  "la",
  "las",
  "el",
  "los",
]);

export function formatEspecialidadNombre(raw: string): string {
  return raw
    .trim()
    .split(/\s+/)
    .map((word, idx) => {
      const lower = word.toLocaleLowerCase("es");
      if (idx > 0 && LOWERCASE_WORDS.has(lower)) {
        return lower;
      }
      return lower.charAt(0).toLocaleUpperCase("es") + lower.slice(1);
    })
    .join(" ");
}

function isConsecutiveLetters(labels: string[]): boolean {
  if (labels.length < 3) return false;
  if (!labels.every((label) => /^[A-Z]$/.test(label))) return false;
  for (let i = 1; i < labels.length; i += 1) {
    if (labels[i].charCodeAt(0) !== labels[i - 1].charCodeAt(0) + 1) {
      return false;
    }
  }
  return true;
}

export function formatParalelosResumen(docentes: IDocente[]): string {
  const paralelos = docentes
    .map((docente) => docente.paralelo.trim().toUpperCase())
    .filter(Boolean);

  if (paralelos.length === 0) return "";
  if (paralelos.length === 1) return `1 paralelo (${paralelos[0]})`;
  if (paralelos.length === 2) {
    return `2 paralelos (${paralelos[0]} y ${paralelos[1]})`;
  }
  if (isConsecutiveLetters(paralelos)) {
    return `${paralelos.length} paralelos (${paralelos[0]}–${paralelos[paralelos.length - 1]})`;
  }
  const last = paralelos[paralelos.length - 1];
  const rest = paralelos.slice(0, -1).join(", ");
  return `${paralelos.length} paralelos (${rest} y ${last})`;
}
