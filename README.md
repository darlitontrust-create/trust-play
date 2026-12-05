# Trust Play — Aprenda. Jogue. Evolua.

Plataforma de minijogos educativos (web e mobile) com login Google e progresso salvo na nuvem.

- **Front-end:** um único `index.html` (HTML + CSS + JS, sem build).
- **Login:** Firebase Authentication (Google).
- **Banco:** Cloud Firestore — 1 documento por jogador em `users/{uid}`.
- **Hospedagem:** GitHub Pages (ou Firebase Hosting, opcional).
- **App instalável (PWA):** instala no Android, iPhone, Windows e Mac direto pelo navegador e funciona offline.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app completo |
| `firebase-config.js` | Chaves do seu projeto Firebase (você preenche) |
| `firestore.rules` | Regras de segurança: cada jogador só acessa os próprios dados |
| `firebase.json` | Usado só se você publicar pelo Firebase CLI (opcional) |
| `manifest.webmanifest` | Nome, cores e ícones do app instalável |
| `sw.js` | Service worker: instala o app, abre rápido e funciona sem internet |
| `icons/` | Ícones do app (Android, iPhone, computador) |

Enquanto o `firebase-config.js` não for preenchido, o app abre em **modo demonstração** (login simulado e progresso só no navegador).

---

## Passo 1 — Criar o projeto no Firebase

1. Acesse <https://console.firebase.google.com> e clique em **Criar projeto** (ex.: `trust-play`). O Google Analytics é opcional.
2. Na tela do projeto, clique no ícone **Web `</>`** para adicionar um app da Web. Dê um apelido (ex.: `trust-play-web`). **Não** precisa marcar Firebase Hosting.
3. O console mostra um bloco `const firebaseConfig = { ... }`. Copie os valores para o arquivo **`firebase-config.js`**, substituindo os de exemplo.

## Passo 2 — Ativar o login com Google

1. Menu **Criação → Authentication → Vamos começar**.
2. Aba **Método de login → Google → Ativar**, escolha o e-mail de suporte e **Salvar**.
3. Aba **Configurações → Domínios autorizados → Adicionar domínio**:
   - `SEU-USUARIO.github.io` (o domínio do GitHub Pages)
   - `localhost` já vem na lista (para testes locais)

> Se aparecer o erro "domínio não autorizado" ao entrar, é este item que está faltando.

## Passo 3 — Criar o banco Firestore

1. Menu **Criação → Firestore Database → Criar banco de dados**.
2. Escolha o local **`southamerica-east1 (São Paulo)`** (não dá para mudar depois).
3. Comece em **modo de produção**.
4. Abra a aba **Regras**, apague o conteúdo, cole o conteúdo de **`firestore.rules`** e clique em **Publicar**.

Pronto: cada jogador ganha um documento `users/{uid}` com XP, nível, moedas, conquistas, itens, missões e histórico, e um registro público `ranking/{uid}` (nome, avatar e XP) usado no ranking.

## Passo 4 — Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `trust-play`).
2. Envie **todos** os arquivos e a pasta `icons/` (`index.html`, `firebase-config.js`, `manifest.webmanifest`, `sw.js`, `firestore.rules`, `firebase.json`, `README.md`).
   - Pelo site: **Add file → Upload files** → arraste os arquivos → **Commit changes**.
   - Ou pelo terminal:
     ```bash
     git init
     git add .
     git commit -m "Trust Play"
     git branch -M main
     git remote add origin https://github.com/SEU-USUARIO/trust-play.git
     git push -u origin main
     ```
3. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Em 1–2 minutos o app fica em `https://SEU-USUARIO.github.io/trust-play/`.

## Passo 5 — Testar

1. Abra o link no computador e no celular e clique em **Entrar com Google**.
2. Jogue uma partida e confira no console: **Firestore Database → Dados → `users` → (seu uid)**.
3. Saia e entre de novo (ou entre por outro aparelho com o mesmo e-mail): o progresso continua.

---

## Instalar como aplicativo

O Trust Play é um **PWA**: depois de publicado em HTTPS (GitHub Pages já é), dá para instalar como app, com ícone próprio, tela cheia e funcionamento offline.

- **Android (Chrome):** aparece o aviso **Instale o Trust Play** na tela inicial do app (ou **Perfil → Instalar o app**). Também funciona pelo menu **⋮ → Instalar app**.
- **iPhone/iPad (Safari):** **Compartilhar** (quadrado com seta) → **Adicionar à Tela de Início**. O app mostra essas instruções ao tocar em Instalar.
- **Windows/Mac (Chrome ou Edge):** ícone de instalar na barra de endereço, ou o botão **Instalar o app** no Perfil.

Atalhos: com o app instalado, segurar o ícone (Android) mostra **Quiz** e **Palavra Oculta**.

### Publicar uma atualização

Ao enviar uma versão nova do `index.html`, abra o `sw.js` e aumente a versão (`trustplay-v1` → `trustplay-v2`). Na próxima vez que o jogador abrir, o app baixa a atualização e recarrega sozinho.

### Colocar na Google Play Store (opcional)

1. Publique o site (GitHub Pages ou Firebase Hosting).
2. Acesse <https://www.pwabuilder.com>, cole o link do app e clique em **Package For Stores → Android**. Ele gera o pacote `.aab` (Trusted Web Activity) e um arquivo `assetlinks.json`.
3. O `assetlinks.json` precisa ficar em `https://SEU-DOMINIO/.well-known/assetlinks.json`, na **raiz do domínio**. No GitHub Pages isso só funciona com um repositório de site de usuário (`SEU-USUARIO.github.io`) ou um domínio próprio; no **Firebase Hosting** basta criar a pasta `.well-known` no projeto (e remover `"**/.*"` da lista `ignore` do `firebase.json`).
4. Crie uma conta de desenvolvedor no Google Play Console (taxa única) e envie o `.aab`.

> Na App Store da Apple o caminho é mais restrito; no iPhone, a instalação pelo Safari já entrega a experiência de app.

## Vários aparelhos ao mesmo tempo

O progresso fica sincronizado em tempo real entre celular, computador e tablet. Cada aparelho salva com uma **transação** no Firestore: lê o que está na nuvem, junta com o que mudou naquele aparelho (XP, moedas, partidas, conquistas, itens, missões e histórico) e só então grava. Assim, um aparelho aberto com dados antigos nunca apaga o progresso feito em outro. **Limpar progresso** e **Apagar conta** valem para todos os aparelhos na hora.

## Limpar progresso e apagar conta

No **Perfil → Conta e dados**:

- **Limpar progresso** — zera XP, nível, moedas, conquistas, itens e histórico e tira o jogador do ranking. A conta continua ativa. (Pede para digitar `LIMPAR`.)
- **Apagar conta** — apaga os documentos `users/{uid}` e `ranking/{uid}` do Firestore **e** remove o usuário do Firebase Authentication. (Pede para digitar `APAGAR`.)
  - Se o login for antigo, o Google pede para entrar de novo antes de apagar — é uma proteção do Firebase.

## Testar no seu computador

Os módulos do Firebase não carregam abrindo o arquivo direto (`file://`). Rode um servidor local na pasta:

```bash
python -m http.server 8000
```

e abra <http://localhost:8000>.

## Publicar pelo Firebase Hosting (opcional, em vez do GitHub Pages)

```bash
npm install -g firebase-tools
firebase login
firebase use --add            # escolha o projeto criado no Passo 1
firebase deploy               # publica o site e as regras do Firestore
```

O site fica em `https://SEU-PROJETO.web.app` (esse domínio já vem autorizado no login).

## Perguntas comuns

- **O botão de login não abre no app instalado do iPhone.** O app tenta uma janela pop-up e, se o sistema bloquear, usa redirecionamento. Se ainda assim falhar, entre uma vez pelo Safari e depois abra o app instalado.

- **Posso deixar as chaves do `firebase-config.js` públicas no GitHub?** Sim. Elas só identificam o projeto; quem protege os dados são as regras do Firestore, que só deixam cada pessoa acessar o próprio documento.
- **Quanto custa?** O plano gratuito (Spark) cobre login com Google e uma cota diária de leituras e gravações no Firestore, suficiente para validação e para começar com usuários reais. Confira os limites atuais na página de preços do Firebase.
- **Como funciona o ranking?** Só com jogadores reais. Cada jogador tem um registro público em `ranking/{uid}` com nome, avatar e XP (total, do dia, da semana e do mês) — nunca o e-mail. Quem **limpa o progresso** sai do ranking até pontuar de novo; quem **apaga a conta** sai de vez. Ao atualizar o app, lembre de **publicar de novo as regras** (`firestore.rules`), que agora incluem a coleção `ranking`.
