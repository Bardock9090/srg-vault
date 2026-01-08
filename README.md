# Sweet Rice Gang Vault

Esta pasta contém o **Vault** (`vault.sweetricegang.com`), uma área privada com um mini‑quiz e um mini‑jogo desenvolvidos em JavaScript puro.  O acesso ao Vault deve ser restrito via Cloudflare Zero Trust.

## Estrutura

- `index.html` – página inicial do Vault com botões para o quiz e o mini‑game.
- `quiz.html` – implementa um quiz simples com cinco perguntas e resultado final.
- `game.html` – mini‑jogo clicker com contador de tempo e pontuação.
- `styles.css` – tema escuro com linhas de grade sutis, inspirado em uma estética cyber.
- `app.js` – contém a lógica do quiz e do jogo.
- `logo.svg` – logotipo local utilizado como favicon e na interface.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub chamado `srg-vault` e envie o conteúdo desta pasta para o branch `main`.
2. Acesse **Settings → Pages**, escolha o branch `main` e o diretório `/` como origem e salve.  O site ficará disponível em `https://<seu-usuario>.github.io/srg-vault`.
3. Em **Custom domain**, informe `vault.sweetricegang.com` e salve para gerar o arquivo `CNAME`.

## Configurar DNS

1. Mantenha no Cloudflare os registros `A` do domínio raiz (`sweetricegang.com`) apontando para os IPs do GitHub Pages (ver README do Hub).
2. Crie um registro **CNAME** para `vault` apontando para `<seu-usuario>.github.io` (substitua pelo seu usuário no GitHub).  Ative o proxy (nuvem laranja).

## Proteger com Cloudflare Access

Como o Vault é privado, recomenda-se configurá-lo com Cloudflare Access:

1. No painel Cloudflare, vá em **Access → Applications** e clique em **Add application → Self‑hosted**.
2. Defina **Domain** como `vault.sweetricegang.com` e forneça um nome para a aplicação (por exemplo, “Vault”).
3. Em **Policies**, crie uma regra **Allow**.  Na condição **Include**, selecione **Email** e digite o endereço de e‑mail autorizado.  A documentação da Cloudflare mostra como permitir acesso apenas a endereços específicos【697542564801190†L801-L808】.
4. Salve.  Quando alguém acessar `vault.sweetricegang.com`, será solicitado um código enviado ao e‑mail autorizado para concluir o login.

Seguindo estes passos, o Vault permanecerá 100 % estático, porém protegido por autenticação.