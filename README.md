<p align="center">
  <img src="dist/images/logo.svg" alt="Logo do Saldo Livre" width="72">
</p>

<h1 align="center">Saldo Livre · Visão geral</h1>

<p align="center">
  Tela principal da fintech <strong>Saldo Livre</strong>, recriada a partir do protótipo do Figma (Fase 2)<br>
  com <strong>HTML</strong>, <strong>CSS</strong> e <strong>Tailwind CSS</strong>, responsiva do celular ao desktop.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-semântico-E34F26?logo=html5&logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-interações-F7DF1E?logo=javascript&logoColor=black">
  <img alt="Responsivo" src="https://img.shields.io/badge/layout-responsivo-4F46E5">
</p>

<p align="center">
  <a href="https://sirdann-sys.github.io/saldo-livre-fintech/"><strong>Ver a página publicada »</strong></a>
</p>

---

## Como abrir

> **Abra o arquivo `dist/index.html`** com dois cliques (Chrome, Edge, Firefox ou Safari).

Não precisa instalar nada nem ter internet: o CSS do Tailwind já está gerado em `dist/css/styles.css`, e a fonte e as imagens estão dentro do projeto.

## Sobre o projeto

O **Saldo Livre** é uma fintech para quem acabou de sair de casa. Ele organiza aluguel, contas da casa e o dinheiro do lazer em um só lugar e mostra, todos os dias, **quanto ainda dá para gastar sem atrasar nenhuma conta**.

A tela escolhida para esta atividade é a **Visão geral (dashboard)**, com as principais ações e informações do sistema:

| Bloco | O que mostra |
| --- | --- |
| **Saldo Livre do mês** | Renda − contas fixas − reserva = quanto sobra (R$ 737,90) e o limite diário (R$ 40,99/dia), com termômetro de alerta / atenção / seguro |
| **Próximos vencimentos** | Contas vencidas e a vencer, com aviso de lembrete 3 dias antes |
| **Resumo do mês** | Recebimentos, gastos, saldo e total guardado |
| **Último gasto** | Lançamento mais recente com atalho para edição |
| **Reserva de emergência** | Progresso da meta (41%) e próximo depósito automático |
| **Contas fixas por categoria** | Barra empilhada + tabela com percentual e valor |

## Prints

**Desktop — tema claro e tema escuro**

![Tela Visão geral no desktop](docs/prints/desktop.png)

![Tela Visão geral no tema escuro](docs/prints/desktop-escuro.png)

**Tablet e celular**

<p>
  <img src="docs/prints/tablet.png" alt="Tela no tablet" width="300">
  <img src="docs/prints/mobile-1.png" alt="Tela no celular — topo" width="200">
  <img src="docs/prints/mobile-2.png" alt="Tela no celular — vencimentos" width="200">
  <img src="docs/prints/mobile-3.png" alt="Tela no celular — reserva" width="200">
</p>

## Estrutura de pastas

Segue a estrutura do Tailwind CLI apresentada no curso: `src` com o arquivo de entrada e `dist` com a versão final do site.

```
saldo-livre-fintech/
├── src/
│   └── input.css         → arquivo de entrada: @import "tailwindcss", @theme, @custom-variant e @apply
├── dist/                 → versão final do site (é esta pasta que vai para produção)
│   ├── index.html        → a tela Visão geral
│   ├── css/styles.css    → CSS gerado pelo Tailwind a partir do src/input.css
│   ├── js/app.js         → interações da página
│   ├── js/tema.js        → aplica o tema escolhido antes de a página aparecer
│   ├── images/logo.svg   → logo e favicon
│   └── fonts/            → fonte Inter (arquivos locais)
├── docs/prints/          → prints usados neste README
├── .github/workflows/    → publicação automática da pasta dist no GitHub Pages
└── package.json          → dependências e script de build do Tailwind
```

**HTML e CSS separados:** o `index.html` não tem `<style>` nem atributos `style=""`. Toda a aparência vem de `dist/css/styles.css`, e o JavaScript fica em arquivos `.js` separados.

## Tailwind CSS

- Instalado pelo **Tailwind CLI** (`tailwindcss` + `@tailwindcss/cli`, versão 4).
- `src/input.css` começa com `@import "tailwindcss";`.
- A identidade visual fica na diretiva **`@theme`**: cores `--color-brand-*`, `--color-navy-*`, semáforo, categorias, fonte `--font-sans`, sombras e o ponto de quebra extra `--breakpoint-hd`.
- Padrões repetidos viraram componentes com **`@apply`** (`.card`, `.btn-primary`, `.btn-outline`, `.nav-link`, `.chip`, `.money`…), para todos os cartões, botões, textos e tabelas seguirem a mesma regra.
- O tema escuro usa **`@custom-variant dark`** e a variante `dark:` nas classes.

## Identidade visual

| Elemento | Padrão |
| --- | --- |
| Fonte | **Inter** (400 a 800), números tabulares nos valores em R$ |
| Cor principal | Índigo `#4F46E5` — botões, links e item ativo |
| Cartão de destaque | Azul-noite `#1F1B4D` |
| Semáforo | Alerta `#E5484D` · Atenção `#F59E0B` · Seguro `#16A34A` |
| Fundo e bordas | `#F5F6FA` · `slate-200` (tema escuro: `#0F0D26`) |
| Cantos | 16 px a 32 px (`rounded-2xl` → `rounded-4xl`) |
| Ícones | SVG de traço com 2 px, cantos arredondados |

## Responsividade

Feita com os breakpoints do Tailwind (`sm`, `md`, `lg`, `xl`, `hd`, `2xl`):

- **Celular (< 768 px):** o menu lateral vira **barra de navegação inferior** com botão central de nova despesa; a busca ganha linha própria; os cartões ficam em uma coluna; a faixa do cálculo vira grade 2×2.
- **Tablet (768–1023 px):** indicadores e cartões em duas colunas.
- **Notebook (1024–1439 px):** menu lateral fixo; o layout se reorganiza para não espremer os valores.
- **Desktop (≥ 1440 px):** layout igual ao protótipo do Figma.

## Interações (JavaScript)

A página funciona sem JavaScript. O arquivo `dist/js/app.js` acrescenta:

- **Tema claro/escuro** (botão da lua/sol), que fica salvo para a próxima visita.
- **Ocultar valores** (botão do olho), para usar o app em lugares públicos.
- **Busca** que filtra contas e categorias enquanto você digita (atalho **Ctrl + K**, **Esc** limpa).
- **Valores em R$ animados** ao abrir a página.
- **Destaque da categoria** na barra ao passar o mouse na tabela.
- **Avisos** ao clicar em links de outras telas, já que esta atividade apresenta só a Visão geral.

## Gerar o CSS novamente (opcional)

Só é necessário se o HTML ou o `src/input.css` forem alterados:

```bash
npm install
npm run build       # gera dist/css/styles.css e continua observando as alterações (--watch)
npm run build:css   # gera uma única vez
```

## Tecnologias

- HTML5 semântico (`header`, `nav`, `aside`, `main`, `section`, `table`, `time`)
- Tailwind CSS 4 (CLI) e CSS3 (`conic-gradient`, `@keyframes`, `@property`)
- JavaScript (DOM, eventos, `localStorage`)
- Git, GitHub e GitHub Pages

## Autor

**Danilo** — RM574245 · FIAP · 1TDS

Atividade: *Muito estilo sem sofrimento e Rede Social dos Desenvolvedores* — Fase 4.
