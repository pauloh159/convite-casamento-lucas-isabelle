# Convite de Casamento - Lucas & Isabelle

Landing page responsiva (formato mobile) para convite de casamento, desenvolvida com HTML, CSS e JavaScript puros. O design segue uma identidade visual elegante, com fontes script clássicas e tons em azul marinho e texturas suaves.

## Estrutura do Projeto

- `index.html`: Estrutura principal da página (texto convidativo, nomes, data, botões).
- `css/style.css`: Estilização e identidade visual (cores, tipografia, efeito de textura, botões).
- `js/script.js`: Lógica da contagem regressiva funcional.

## Como publicar no GitHub Pages para que fique online

Você pode hospedar este convite gratuitamente usando o GitHub Pages. Siga os passos abaixo:

1. **Crie um repositório no GitHub:**
   - Acesse sua conta no GitHub.
   - Clique no botão `+` no canto superior direito e selecione **New repository**.
   - Dê um nome ao repositório (ex: `convite-lucas-isabelle`).
   - Deixe como **Public** (Público) e clique em **Create repository**.

2. **Faça o upload dos arquivos:**
   - Na página do repositório criado, clique em **uploading an existing file**.
   - Arraste os arquivos `index.html`, a pasta `css` e a pasta `js` para a tela e faça o commit.
   - *Alternativa:* Se estiver usando Git na linha de comando:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
     git push -u origin main
     ```

3. **Ative o GitHub Pages:**
   - No repositório, clique na aba **Settings** (Configurações).
   - No menu lateral esquerdo, desça até encontrar **Pages**.
   - Em **Build and deployment** > **Source**, certifique-se de que "Deploy from a branch" está selecionado.
   - Abaixo, em **Branch**, mude de `none` para `main` (ou `master`) e mantenha a pasta como `/ (root)`.
   - Clique em **Save**.

4. **Acesse seu convite:**
   - Aguarde 1 ou 2 minutos. O GitHub irá gerar um link na própria tela do GitHub Pages.
   - O link terá o formato: `https://seu-usuario.github.io/nome-do-repositorio/`
   - Pronto! Você já pode compartilhar o link com seus convidados.

## Customização

- **Data do Casamento:** Para alterar a data da contagem regressiva, abra o arquivo `js/script.js` e modifique a data na primeira linha `new Date("Oct 25, 2026 16:00:00")`.
- **Links dos Botões:** Abra o arquivo `index.html` e altere os atributos `href="#"` nos botões para os links reais (Google Maps, lista de presentes, WhatsApp para confirmação, etc).
