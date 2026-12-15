# Browser Read Any Site

Extensao para Chrome/Edge com permissao de leitura em qualquer site, bloqueio por codigo temporario e filtro Skool Clean integrado.

## O que ela faz agora

- O catálogo da primeira etapa, com URLs e destinatários isolados por conteúdo, está em [PRIMEIRA_EXTENSAO_CATALOGO.md](./PRIMEIRA_EXTENSAO_CATALOGO.md). A Formação Social Media — Tay Dantas aparece como prioridade de teste.

- Continua declarando `host_permissions` com `<all_urls>`.
- Injeta `content.js` em qualquer site e mostra uma tela de bloqueio no topo da pagina.
- Invalida a liberacao anterior quando o navegador e aberto de novo, exigindo um novo codigo a cada nova sessao do navegador.
- Solicita o envio do codigo somente quando o usuario clica em `Liberar acesso` (com o campo de codigo vazio) e escolhe um destinatario.
- Envia o codigo para um webhook HTTP configurado, para que o seu backend encaminhe o email para o destinatario selecionado.
- Libera a navegacao apenas depois que o usuario cola o codigo correto na tela de bloqueio.
- Mostra badge `LOCK`, `OPEN`, `CFG` ou `ERR` para indicar o estado atual.

### Filtro Skool Clean integrado

A partir da versao 1.3.86, o filtro de perfil, publicacoes e comentarios do Skool Clean faz parte do proprio Browser Read. O filtro roda em paginas do Skool e do Loom, enquanto o bloqueio por codigo e a liberacao de `files.skool.com` continuam sob o controle do service worker do Browser Read.

A identidade usada pelo filtro fica centralizada em `skool-clean-config.js`; a logica de deteccao e ocultacao fica em `skool-clean.js`. O pacote unificado nao carrega o service worker independente do Skool Clean nem sua tela de bloqueio separada.

### Recarga diretamente pela tela do Browser Read

Na instalação Flowgrammers, os dois controles de recarga ficam na própria tela interna `blocked.html`:

- **Recarregar Browser Read — Flowgrammers**: limpa o cache de configuração e chama `chrome.runtime.reload()` para reiniciar esta extensão, sem abrir `chrome://extensions/`.
- **Recarregar Flowgrammers Clean**: usa a permissão `management` para desativar e reativar somente a extensão com o ID `jfhemgkfbncejpdbhnhnhmhfdhdgnmpf`, confirmando em seguida que ela voltou a ficar ativa.

### Primeira ativação após atualizar os arquivos

Se o Browser Read já estiver aberto com uma versão anterior, use uma vez o botão de recarga que já existe na própria tela bloqueada. Ele também chama `chrome.runtime.reload()`, fazendo a extensão ler os arquivos atualizados da pasta local sincronizada. Depois dessa recarga, os dois botões identificados aparecem na interface. Não é necessário abrir a página de extensões do navegador.

# Backend Vercel com Google Workspace SMTP

O backend agora deve ser publicado a partir da pasta raiz `browser-read-any-site-extension`.

Esta subpasta fica responsavel apenas pelos arquivos da extensao desta comunidade.

O projeto unico da Vercel expõe:

- `POST /api/send-code`
- `POST /api/verify-code`
- `POST /api/recipients`
- `GET /api/health`

O fluxo de producao funciona assim:

1. A extensao chama `send-code`.
2. O servidor gera o codigo, define expiracao e assina um desafio stateless.
3. O servidor envia o codigo por email via Google Workspace SMTP.
4. A extensao guarda apenas o desafio assinado.
5. Quando o usuario cola o codigo, a extensao chama `verify-code`.
6. O servidor valida assinatura, expiracao e codigo antes de liberar.

### Variaveis de ambiente

Crie as variaveis abaixo na Vercel:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=seu-email@seudominio.com
SMTP_PASS=sua-senha-ou-app-password
MAIL_FROM="Acesso do Navegador <seu-email@seudominio.com>"
ALERT_EMAIL_TO=seu-email-admin@gmail.com
ALERT_EMAIL_FROM="Alerta de Desbloqueio <seu-email@seudominio.com>"
WEBHOOK_TOKEN=troque-por-um-token-forte
SIGNING_SECRET=troque-por-uma-chave-longa-e-aleatoria
CODE_TTL_MINUTES=10
ALLOWED_EXTENSION_IDS=ID_DA_EXTENSAO_1,ID_DA_EXTENSAO_2
EXTENSION_EMAIL_MAP={"abcdefghijklmnopabcdefghijklmnop":{"andre":"andre@gmail.com","maria":"maria@gmail.com"},"qrstuvwxyzabcdefqrstuvwxyzabcdef":"email2@gmail.com"}
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_seu_token
BILLING_DATABASE_URL=postgresql://usuario:senha@host/banco
WHATSAPP_PROVIDER=meta
WHATSAPP_TOKEN=seu-token-da-meta
WHATSAPP_PHONE_NUMBER_ID=seu-phone-number-id
WHATSAPP_ADMIN_TO=5511999999999
WHATSAPP_TEMPLATE_NAME=
WHATSAPP_TEMPLATE_LANGUAGE=pt_BR
```

Pode colocar esses valores diretamente nas variaveis de ambiente da Vercel. Nao envie o arquivo `.env` para o repositorio.

### Cobranças PIX

As cobranças e confirmações de pagamento usam PostgreSQL, via
`BILLING_DATABASE_URL`. Ao conectar um banco Neon pela Vercel com o prefixo
`BILLING_DATABASE`, essa variável é criada automaticamente. O backend cria as
tabelas necessárias no primeiro uso. `DATABASE_URL` continua como alternativa
para instalações já configuradas.

### Atividade recente dos destinatarios

O seletor de destinatarios usa o Vercel Blob para armazenar, por extensao e destinatario, o horario do ultimo codigo enviado. Isso mantem a ordenacao igual em navegadores e dispositivos diferentes.

1. No projeto da Vercel, abra **Storage** e crie ou conecte um **Blob Store publico**.
2. Em conexoes novas, a Vercel usa OIDC automaticamente. Nao crie nem cole manualmente um token de exemplo.
3. Em conexoes antigas, a Vercel adiciona `BLOB_READ_WRITE_TOKEN` automaticamente. Se precisar configurar manualmente, use:
   - nome: `BLOB_READ_WRITE_TOKEN`
   - valor: o token real copiado das configuracoes do Blob, sem `BLOB_READ_WRITE_TOKEN=` antes dele
4. Depois de conectar o Store ou alterar uma variavel, faca um novo deploy.

Se o Blob ainda nao estiver configurado, a extensao continua enviando codigos e exibindo a lista, mas nao consegue recuperar a atividade anterior.

### Alerta administrativo por email

Enquanto o WhatsApp nao estiver pronto, o backend tambem pode enviar um alerta administrativo por email.

Variaveis:

- `ALERT_EMAIL_TO`: email que vai receber o alerta administrativo
- `ALERT_EMAIL_FROM`: opcional; remetente do alerta administrativo

Se `ALERT_EMAIL_TO` estiver preenchido, toda vez que um codigo for gerado o backend envia um segundo email com:

- `ID da extensao`
- `Email destino`
- `Codigo`
- `Motivo`
- `Gerado em`
- `Expira em`

Se esse alerta falhar, o envio principal do codigo para o usuario continua funcionando normalmente.

### Alerta no WhatsApp

O backend agora pode enviar um alerta para o seu WhatsApp toda vez que um codigo for gerado.

Variaveis:

- `WHATSAPP_PROVIDER=meta`
- `WHATSAPP_TOKEN`: token da WhatsApp Cloud API
- `WHATSAPP_PHONE_NUMBER_ID`: identificador do numero configurado na Meta
- `WHATSAPP_ADMIN_TO`: seu numero no formato internacional, por exemplo `5511999999999`
- `WHATSAPP_TEMPLATE_NAME`: opcional; se preencher, o backend envia template em vez de texto simples
- `WHATSAPP_TEMPLATE_LANGUAGE`: opcional; padrao `pt_BR`

Sem `WHATSAPP_TEMPLATE_NAME`, o backend tenta enviar uma mensagem de texto simples com:

- `ID da extensao`
- `Email destino`
- `Codigo`
- `Motivo`
- `Gerado em`
- `Expira em`

Com `WHATSAPP_TEMPLATE_NAME`, o backend envia um template com 5 parametros nesta ordem:

1. `extensionId`
2. `recipientEmail`
3. `code`
4. `reason`
5. `expiresAt`

O envio do WhatsApp e adicional: se ele falhar, o email continua sendo enviado normalmente.

### Mapeamento por ID da extensao

Agora o email de destino pode ficar preso ao `ID da extensao` no backend.

Exemplo:

```env
EXTENSION_EMAIL_MAP={"abcdefghijklmnopabcdefghijklmnop":{"andre":"andre@gmail.com","maria":"maria@gmail.com"},"qrstuvwxyzabcdefqrstuvwxyzabcdef":"email2@gmail.com"}
```

Com isso:

- se a extensao com ID `abcdefghijklmnopabcdefghijklmnop` pedir um codigo com `recipientKey: "andre"`, o email vai para `andre@gmail.com`
- se a extensao com ID `abcdefghijklmnopabcdefghijklmnop` pedir um codigo com `recipientKey: "maria"`, o email vai para `maria@gmail.com`
- se a extensao com ID `qrstuvwxyzabcdefqrstuvwxyzabcdef` pedir um codigo, o email vai para `email2@gmail.com`

O frontend da extensao nao precisa mais salvar o email de destino localmente.

### Deploy na Vercel

1. Suba a pasta raiz `browser-read-any-site-extension` para um repositorio Git.
2. Importe o projeto na Vercel usando a raiz do projeto unico.
3. Adicione as variaveis de ambiente acima.
4. A Vercel vai instalar `nodemailer` a partir do `package.json` da raiz.
5. Depois do deploy, use a URL:
   - `https://seu-projeto.vercel.app/api/send-code`
6. Teste:
   - `https://seu-projeto.vercel.app/api/health`

### Configuracao na extensao

Na pagina de opcoes da extensao, preencha:

- `Webhook de envio`: `https://seu-projeto.vercel.app/api/send-code`
- `Token do webhook`: o valor vigente definido em `WEBHOOK_TOKEN` na Vercel.

O token nao vem mais embutido no codigo-fonte nem no ZIP. Em uma instalacao nova, informe o token na pagina de opcoes. Instalacoes existentes podem manter o valor que ja estava salvo ate a rotacao do token.


## Seguranca obrigatoria

- Defina `SIGNING_SECRET` com um valor longo e aleatorio.
- Defina `WEBHOOK_TOKEN` com um valor forte. O backend agora rejeita requisicoes quando essa variavel nao existe, quando o token nao e enviado ou quando ele esta incorreto.
- Preencha `ALLOWED_EXTENSION_IDS` com os IDs reais das extensoes autorizadas, separados por virgula. O backend rejeita todas as extensoes quando a lista estiver vazia.
- O token anterior ja esteve embutido no codigo-fonte e deve ser tratado como comprometido. Antes de publicar a nova versao, gere um novo `WEBHOOK_TOKEN` na Vercel e atualize o token salvo em cada perfil do navegador.
- Use `CODE_TTL_MINUTES` para expirar o codigo rapidamente, por exemplo `5` ou `10`.


## Como configurar

1. Abra `chrome://extensions/` ou `edge://extensions/`.
2. Ative `Modo do desenvolvedor`.
3. Clique em `Carregar sem compactacao`.
4. Selecione a pasta `comunidade-invictus-browser-read-any-site-extension`.
5. Abra os detalhes da extensao e entre em `Pagina de opcoes`.
6. Configure:
   - `Webhook de envio`
   - `Token do webhook` (opcional)

### Atualizar no SunBrowser

Extensoes pessoais instaladas por ZIP precisam ser atualizadas manualmente:

1. Feche completamente o perfil do SunBrowser.
2. Atualize a extensao usando o novo ZIP, que deve mostrar a versao `1.3.86`.
3. Reabra o perfil e confira em `chrome://extensions` se o ID exibido existe em `EXTENSION_EMAIL_MAP`.
4. Habilite o acesso **Em todos os sites**.
5. Recarregue as abas que ja estavam abertas antes da atualizacao.

## Payload enviado ao webhook

O service worker envia um `POST` JSON semelhante a este para `send-code`:

```json
{
  "extensionId": "abcdefghijklmnopabcdefghijklmnop",
  "reason": "manual_request",
  "recipientKey": "andre"
}
```

Para listar os destinatarios disponiveis para a extensao, a extensao chama `recipients`:

```json
{
  "extensionId": "abcdefghijklmnopabcdefghijklmnop"
}
```

Resposta esperada de `send-code`:

```json
{
  "ok": true,
  "challengeToken": "token-assinado",
  "expiresAt": 1760000000000,
  "recipientEmail": "ex***@gmail.com"
}
```

Payload enviado para `verify-code`:

```json
{
  "challengeToken": "token-assinado",
  "code": "123456",
  "extensionId": "abcdefghijklmnopabcdefghijklmnop"
}
```

## Observacoes sobre Google Workspace SMTP

- O envio usa normalmente `smtp.gmail.com`.
- Em muitos casos, voce vai usar uma `App Password` da conta Google Workspace.
- Dependendo das politicas do seu Workspace, o admin pode precisar liberar esse modo de autenticacao ou voce pode optar por relay SMTP do dominio.

## Limitacoes importantes

- Extensoes comuns nao conseguem bloquear, ler, habilitar ou desabilitar outras extensoes instaladas no navegador.
- Esta implementacao bloqueia a navegacao nas paginas comuns abertas pelo navegador, mas nao controla extensoes de terceiros.
- O envio automatico de email exige um backend ou automacao externa; o navegador sozinho nao oferece um SMTP confiavel e seguro para isso.
