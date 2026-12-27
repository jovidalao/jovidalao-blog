import enHome from "../../public/converloop/shots/en/iphone-00-home.webp";
import zhHome from "../../public/converloop/shots/zh/iphone-00-home.webp";

// Copies of converloopai's home captures (v1.2.0). Static imports give them content-hashed URLs.
export const converloopShots = { en: enHome.src, zh: zhHome.src } as const;
