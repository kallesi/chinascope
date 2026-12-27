export const english = document.documentElement.lang === "en";
export const locale = english ? "en-GB" : "fi-FI";
export const t = (fi: string, en: string) => (english ? en : fi);
