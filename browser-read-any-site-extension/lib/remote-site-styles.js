'use strict';

const BROWSER_READ_ANY_SITE_RUNTIME_ID = "ndicahlhcldlopbcpgddleghnanhfcnc";
const FORMACAO_SOCIAL_MEDIA_HOST = "vincisociety.curseduca.pro";

const FORMACAO_SOCIAL_MEDIA_CSS = `
/* Perfil da lateral: rótulo da conta e avatar */
aside.vertical-menu.a-menu-glow > footer.border-t.mt-auto > div > div > h3.flex.items-center > div:nth-of-type(2) > div.flex.flex-row > p.font-bold.text-2xs,
aside.vertical-menu.a-menu-glow > footer.border-t.mt-auto > div > div > h3.flex.items-center > div.relative:nth-of-type(1),
/* Cabeçalho da aula: saudação e avatar do usuário (contêiner imediato do avatar) */
main.font-app.flex [class~="items-center"]:has(> [class~="rounded-full"][class~="w-10"][class~="h-10"]),
main.font-app.flex [class~="items-center"]:has(> [class~="rounded-full"][class~="w-9"][class~="h-9"]),
main.font-app.flex [class~="items-center"]:has(> button[class~="rounded-full"][class~="w-10"][class~="h-10"]),
main.font-app.flex [class~="items-center"]:has(> button[class~="rounded-full"][class~="w-9"][class~="h-9"]),
/* Avaliação da aula: botão Avaliar */
main.font-app.flex .interactions-container button:has(svg.lucide-star),
/* Comentários: campo de escrita, anexo e avatar de identificação */
[role="tabpanel"] div.comment.relative:has(.editor-container.w-full),
[role="tabpanel"] div.flex.items-start > div.flex.items-center:has(> span.text-gray-800.border) {
  display: none !important;
}
`;

const REMOTE_SITE_STYLES = Object.freeze([
  Object.freeze({
    host: FORMACAO_SOCIAL_MEDIA_HOST,
    revision: "3",
    enabled: true,
    css: FORMACAO_SOCIAL_MEDIA_CSS
  })
]);

function getRemoteSiteStyles(extensionId) {
  if (String(extensionId || "").trim() !== BROWSER_READ_ANY_SITE_RUNTIME_ID) {
    return [];
  }

  return REMOTE_SITE_STYLES.map((style) => ({ ...style }));
}

module.exports = {
  BROWSER_READ_ANY_SITE_RUNTIME_ID,
  FORMACAO_SOCIAL_MEDIA_HOST,
  getRemoteSiteStyles
};
