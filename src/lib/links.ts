export const contact = process.env.NEXT_PUBLIC_WHATSAPP_URL;
export const login = process.env.NEXT_PUBLIC_LOGIN_URL;

const message = "Olá! Gostaria de conhecer melhor a Juba Pro e saber como a plataforma pode ajudar meu negócio.";

function conversationUrl(value?: string) {
  if (!value || !URL.canParse(value)) return;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.port) return;

  const shortLink = url.hostname === "wa.me" && /^\/[1-9]\d{7,14}\/?$/.test(url.pathname);
  const sendLink = ["api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)
    && /^\/send\/?$/.test(url.pathname)
    && /^[1-9]\d{7,14}$/.test(url.searchParams.get("phone") ?? "");
  if (!shortLink && !sendLink) return;

  url.searchParams.set("text", message);
  return url.href;
}

export const contactConversation = conversationUrl(contact);
