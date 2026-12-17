# Site da DUO Personalizados

Site da DUO Personalizados, estamparia de **Yasmin e Gabriel**. Feito em [Astro](https://astro.build) (site estático) e publicado na Vercel.

- Site no ar: https://duo-steel-sigma.vercel.app
- Repositório: https://github.com/GustavoRibasSilestrino/duo

## Como o site é publicado

Todo push na branch `main` publica o site sozinho na Vercel, em 1 ou 2 minutos. Não existe outro passo de deploy.

Por isso, **antes de dar push, rode `npm run build`** e confira que termina sem erro. Um build quebrado na `main` não derruba o site que já está no ar, mas a sua mudança não entra.

## Rodar no seu computador

Precisa do **Node 22.23 ou mais novo** (com npm) e do Git.

```bash
git clone https://github.com/GustavoRibasSilestrino/duo.git
cd duo
npm install
npm run dev
```

Abra http://localhost:4321. A página atualiza sozinha a cada arquivo salvo.

| Comando           | O que faz                                    |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Servidor local com recarga automática        |
| `npm run build`   | Gera o site final em `dist/` (teste antes do push) |
| `npm run preview` | Abre o site gerado em `dist/`                |

## Fluxo para alterar

```bash
git pull                 # pega o que o outro já mudou
# ... edite, rode npm run dev e confira ...
npm run build            # tem que terminar sem erro
git add -A
git commit -m "Descreve a mudança"
git push                 # publica
```

Dois mexendo ao mesmo tempo: sempre `git pull` antes de começar e antes do push. Se o Git avisar de conflito, resolva o arquivo indicado, rode `npm run build` de novo e faça o push.

Para mudanças grandes, dá para trabalhar numa branch (`git switch -c minha-mudanca`) e abrir um pull request; a Vercel gera um link de prévia para a branch sem mexer no site oficial.

## Onde fica cada coisa

| Quero mudar…                               | Arquivo |
| ------------------------------------------ | ------- |
| WhatsApp, Instagram, endereço do site      | `src/config/site.ts` (campos `whatsapp`, `instagram`, `url`) |
| Camisetas da arara (nome, cores, descrição) | `src/config/site.ts` (lista `shirts`) + fotos em `public/pecas/` |
| Produtos do formulário (Camiseta, Ecobag…) e tamanhos | `src/config/site.ts` (`products`, `sizes`) |
| Cores, fontes e espaçamentos do site todo  | `src/styles/global.css` (variáveis no começo) |
| Menu de cima (vidro preto)                 | `src/components/Nav.astro` |
| Primeira tela (Criação · Estamparia · Produção) | `src/components/Hero.astro` |
| "Em detalhe" (estampas de perto)           | `src/components/Estampa.astro` |
| Catálogo "Já estampadas" da home           | `src/components/AraraTeaser.astro` |
| Yasmin & Gabriel                           | `src/components/Casal.astro` |
| Ficha de pedido (formulário retrô)         | `src/components/Pedido.astro` |
| Rodapé                                     | `src/components/Footer.astro` |
| Página da arara 3D                         | `src/pages/arara.astro` + `src/scripts/arara.ts` |
| Mensagens que vão para o WhatsApp          | `src/scripts/site.ts` (formulário) e `src/scripts/arara.ts` (arara) |
| Página de erro 404                         | `src/pages/404.astro` |

### Adicionar uma camiseta na arara

1. Salve a foto em `public/pecas/` como `.webp`, com **fundo transparente** e cortada rente à peça (as atuais têm 1000 px de altura).
2. Acrescente um item na lista `shirts` de `src/config/site.ts`, copiando um existente: `id` (sem espaço nem acento), `name`, `note`, `colors`, `image`, `width` e `height` da foto.
3. Ela aparece sozinha na arara e no catálogo da home.

## Fontes e cores

- Títulos: **Instrument Serif** (maiúsculas, condensada). Toques em letra cursiva: **Great Vibes**. Texto: **Hanken Grotesk**. Ficha de pedido: **Courier Prime** (máquina de escrever). Todas vêm de `@fontsource` e são importadas em `src/layouts/Base.astro`.
- Cores principais em `src/styles/global.css`: `--ink` (preto), `--bone` (creme), `--vinho`, `--roxo` (roxo escuro, sobre fundo claro) e `--lilas` (roxo claro, sobre fundo escuro).

## Regras de conteúdo

- A DUO é uma **estamparia**: faz as estampas, não confecciona as peças. Não escrever "confecção", "costura" etc.
- Não inventar preço, prazo, endereço, depoimento ou avaliação. Valores e prazos são combinados pelo WhatsApp.
- Enquanto `whatsapp` estiver vazio em `src/config/site.ts`, os botões avisam que o número não foi configurado e copiam a mensagem.

## Dica para capturas de tela

Abrir qualquer página com `?review` no final (ex.: `http://localhost:4321/?review`) desliga as animações e mostra tudo parado.
