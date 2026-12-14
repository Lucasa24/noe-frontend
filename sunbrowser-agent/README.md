# SunBrowser CDP Agent — piloto DOUG / Skool

Agente nativo para conectar diretamente aos perfis AdsPower SunBrowser pela Local API e pelo Chrome DevTools Protocol (CDP), sem instalar extensões no perfil.

## Escopo desta primeira etapa

- Piloto restrito ao perfil AdsPower **skool - dg (2)**, ID **k1a6mcfc**.
- Um perfil por vez; outros perfis só entram na allowlist depois da validação do piloto.
- Conexão direta ao SunBrowser via AdsPower Local API e endpoint CDP retornado pelo próprio AdsPower.
- Diagnóstico somente leitura das abas em **www.skool.com** e **files.skool.com**.
- Não navega, não clica, não preenche formulários e não altera o DOM nesta etapa.
- Não instala, atualiza nem depende de extensão.
- Preserva o ID lógico existente do backend DOUG - SKOOL (**jncbkkimmoapjemleedmklnlgiioiffj**) para futura integração com o MAP de destinatários. Esse ID identifica a política no backend, não uma extensão instalada.

## Arquitetura

    Vercel / backend existente
            |
            | (integração de controle remoto será adicionada na próxima etapa)
            v
    Windows VPS 24/7
      - AdsPower Headless
      - SunBrowser do perfil autorizado
      - Node.js + Playwright Core
      - SunBrowser CDP Agent
            |
            +-- AdsPower Local API: 127.0.0.1:50325
            +-- CDP WebSocket: endpoint retornado por AdsPower

A Vercel continua como backend de políticas e autorizações. O processo que controla o navegador precisa estar na mesma máquina que o AdsPower, por isso o agente roda no Windows VPS — não em uma função serverless da Vercel.

## Pré-requisitos no Windows VPS

1. Windows Server/Windows VPS ligado continuamente.
2. AdsPower instalado e autenticado na conta/equipe que contém o perfil **k1a6mcfc**.
3. Perfil sincronizado e autorizado para ser executado nesse servidor.
4. Versão do AdsPower com suporte à Local API V2 e headless.
5. Node.js 22 ou superior.
6. Permissão Local API habilitada na equipe AdsPower.

**Importante:** não abra o mesmo perfil simultaneamente no Windows local e no VPS. Antes do primeiro teste remoto, encerre o perfil local e confirme que a sincronização do AdsPower terminou.

## Configurar a Local API do AdsPower

1. No AdsPower, abra **Automation → API** e habilite a Local API.
2. Gere uma API Key para a conta/equipe.
3. Inicie o AdsPower no VPS em modo headless, conforme a documentação oficial. Exemplo no Windows (ajuste o caminho real do executável):

        $env:ADSPOWER_API_KEY = "COLE_A_CHAVE_NO_AMBIENTE_SEGURO"
        & "C:\Program Files (x86)\AdsPower\AdsPower Global.exe" --headless=true --api-key="$env:ADSPOWER_API_KEY" --api-port=50325

4. Confirme que a API local responde em **http://127.0.0.1:50325**.

A API Key deve ser guardada no ambiente seguro do VPS. Não a envie no chat, não a coloque no GitHub e não exponha a porta 50325 à internet. Use uma conta Windows dedicada e limite quem pode acessar o servidor, pois a inicialização headless recebe a chave como argumento do processo.

## Instalar o agente

Na pasta **sunbrowser-agent**:

        Copy-Item .env.example .env
        notepad .env
        npm install
        npm test
        npm start

Preencha no arquivo local **.env**:

- **ADSPOWER_API_KEY**: API Key do AdsPower.
- **AGENT_TOKEN**: segredo aleatório com pelo menos 32 caracteres.
- **ALLOWED_PROFILE_IDS=k1a6mcfc**.
- **AUTO_ATTACH_PROFILE_ID=k1a6mcfc**.

Para gerar um segredo aleatório no PowerShell:

        [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))

O arquivo **.env** não deve ser enviado ao GitHub.

## Manter ativo 24/7

No Windows VPS, use o **Agendador de Tarefas** para iniciar o processo no boot:

- Gatilho: Ao iniciar o Windows.
- Ação: iniciar **npm start** na pasta **sunbrowser-agent**.
- Opção: executar mesmo sem usuário conectado.
- Recuperação: reiniciar a tarefa se o processo falhar.
- Executar com uma conta Windows dedicada que tenha acesso aos dados locais do AdsPower.

O agente fica ativo enquanto o VPS estiver ligado. Desligar o computador pessoal não interrompe o VPS. O próprio perfil SunBrowser também precisa permanecer hospedado e ativo no VPS para receber automações.

## Endpoints locais

O servidor escuta somente em **127.0.0.1**; não abra a porta publicamente.

- **GET /health**: estado básico do serviço.
- **GET /v1/status**: perfis conectados (Bearer token obrigatório).
- **POST /v1/profiles/k1a6mcfc/attach**: conectar ao perfil autorizado.
- **POST /v1/profiles/k1a6mcfc/inspect**: coletar diagnóstico somente leitura.

Exemplo:

        $headers = @{ Authorization = "Bearer $env:AGENT_TOKEN" }
        Invoke-RestMethod -Uri "http://127.0.0.1:8787/v1/profiles/k1a6mcfc/inspect" -Method Post -Headers $headers

## Segurança e limites

- A API AdsPower fica restrita a loopback.
- O agente também escuta apenas em loopback; não há CORS nem endpoint de execução arbitrária.
- Só IDs em **ALLOWED_PROFILE_IDS** podem ser conectados.
- O diagnóstico só inspeciona páginas de **www.skool.com** e **files.skool.com**.
- URLs retornadas não incluem query strings nem fragmentos.
- Valores de campos de formulário não são lidos.
- A etapa atual não aplica CSS/JavaScript nem remove elementos. Primeiro coletamos o DOM de forma controlada; depois mapeamos as regras do Skool Clean e migramos o Browser Read Core para injeção CDP.

## Próxima etapa

1. Provisionar o Windows VPS e habilitar a Local API/Headless do AdsPower.
2. Conectar o perfil piloto **k1a6mcfc**.
3. Executar o diagnóstico e validar a lista de abas/elementos.
4. Mapear as regras existentes do Skool Clean.
5. Migrar o Browser Read Core e o bloqueio por código para um módulo nativo injetado via CDP, mantendo a identidade lógica DOUG - SKOOL no backend.
6. Adicionar o canal seguro de comandos entre Vercel e o agente remoto.
7. Só depois testar alterações de DOM em tempo real e habilitar outros perfis, um de cada vez.
