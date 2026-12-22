export const ELFSIGHT_SCRIPT_ID = 'elfsight-platform-script';
export const ELFSIGHT_SCRIPT_SRC = 'https://elfsightcdn.com/platform.js';

export function loadElfsightScript(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(ELFSIGHT_SCRIPT_ID)) return;

  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${ELFSIGHT_SCRIPT_SRC}"]`
  );
  if (existing) return;

  const script = document.createElement('script');
  script.id = ELFSIGHT_SCRIPT_ID;
  script.src = ELFSIGHT_SCRIPT_SRC;
  script.async = true;
  (document.body || document.head).appendChild(script);
}
