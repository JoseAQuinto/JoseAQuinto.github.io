/**
 * Datos de contacto y documentos públicos. Fuente: el CV vigente
 * (public/cv/, una versión por idioma con el mismo contenido).
 */
export const CONTACT = {
  email: "kinto.097@gmail.com",
  linkedin: "https://www.linkedin.com/in/joseangelquintoferrandez",
  github: "https://github.com/JoseAQuinto",
  sourceRepo: "https://github.com/JoseAQuinto/JoseAQuinto.github.io",
} as const;

/** Nombre del CV de cada idioma de la web; se sirve desde /cv/. */
export const CV_FILE_NAMES = {
  es: "CV_JoseAngelQuinto_FullStack_ES.pdf",
  en: "CV_JoseAngelQuinto_FullStack.pdf",
} as const;
