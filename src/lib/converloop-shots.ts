import enConversation from "../../public/converloop/shots/en/iphone-01-conversation.webp";
import zhConversation from "../../public/converloop/shots/zh/iphone-01-conversation.webp";
import enHome from "../../public/converloop/shots/en/iphone-00-home.webp";
import zhHome from "../../public/converloop/shots/zh/iphone-00-home.webp";

// Content-hashed URLs change whenever the canonical v1.2.0 product captures change.
export const converloopShots = {
  en: { conversation: enConversation.src, home: enHome.src },
  zh: { conversation: zhConversation.src, home: zhHome.src },
} as const;
