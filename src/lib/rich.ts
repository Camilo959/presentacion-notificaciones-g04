/** Partes de un texto con `código` y **negrita**. */
export type RichPart = { kind: 'text' | 'code' | 'strong'; value: string };

export function parseRich(text: string): RichPart[] {
  return text
    .split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
    .filter((part) => part.length > 0)
    .map((part) => {
      if (part.startsWith('`') && part.endsWith('`')) return { kind: 'code', value: part.slice(1, -1) };
      if (part.startsWith('**') && part.endsWith('**')) return { kind: 'strong', value: part.slice(2, -2) };
      return { kind: 'text', value: part };
    });
}

/** El mismo texto sin marcas, para atributos como alt o title. */
export function plain(text: string): string {
  return parseRich(text)
    .map((part) => part.value)
    .join('');
}
