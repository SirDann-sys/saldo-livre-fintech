// =====================================================================
// Saldo Livre — interações da tela Visão geral
// A página funciona sem este arquivo; o JavaScript só deixa a
// experiência mais completa (tema escuro, ocultar valores, busca,
// animação dos valores e destaque das categorias).
// =====================================================================

const raiz = document.documentElement;
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lê e grava preferências sem quebrar a página se o navegador bloquear o localStorage
const lerPreferencia = (chave) => {
  try {
    return localStorage.getItem(chave);
  } catch (erro) {
    return null;
  }
};
const salvarPreferencia = (chave, valor) => {
  try {
    localStorage.setItem(chave, valor);
  } catch (erro) {
    // sem localStorage: a escolha vale só enquanto a página estiver aberta
  }
};

// ---------------------------------------------------------------------
// 1. Aviso flutuante (toast)
// ---------------------------------------------------------------------
const toast = document.createElement('div');
toast.setAttribute('role', 'status');
toast.className =
  'pointer-events-none fixed inset-x-4 bottom-24 z-50 mx-auto flex max-w-sm translate-y-4 items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-white opacity-0 shadow-lift transition duration-300 lg:bottom-8 dark:bg-white dark:text-ink';
document.body.appendChild(toast);

let tempoToast;
const mostrarAviso = (mensagem) => {
  toast.innerHTML = `
    <span class="grid size-7 shrink-0 place-items-center rounded-full bg-brand-500 text-white">i</span>
    <span>${mensagem}</span>`;
  toast.classList.remove('opacity-0', 'translate-y-4');
  clearTimeout(tempoToast);
  tempoToast = setTimeout(() => toast.classList.add('opacity-0', 'translate-y-4'), 2800);
};

// Links que levariam a outras telas: esta atividade apresenta apenas a Visão geral
document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener('click', (evento) => {
    evento.preventDefault();
    if (link.getAttribute('aria-current') === 'page') return; // já estamos nesta tela
    const nome = link.getAttribute('aria-label') || link.textContent.trim();
    mostrarAviso(`“${nome}” é outra tela do Saldo Livre. Nesta atividade, apenas a Visão geral foi construída.`);
  });
});

// ---------------------------------------------------------------------
// 2. Tema claro / escuro (variante dark: do Tailwind)
// ---------------------------------------------------------------------
const botaoTema = document.querySelector('#btn-tema');

const atualizarBotaoTema = () => {
  const escuro = raiz.classList.contains('dark');
  botaoTema.setAttribute('aria-pressed', String(escuro));
  botaoTema.setAttribute('aria-label', escuro ? 'Ativar tema claro' : 'Ativar tema escuro');
  document.querySelector('meta[name="theme-color"]').setAttribute('content', escuro ? '#0F0D26' : '#1F1B4D');
};

botaoTema.hidden = false;
atualizarBotaoTema();
botaoTema.addEventListener('click', () => {
  raiz.classList.toggle('dark');
  salvarPreferencia('saldo-livre-tema', raiz.classList.contains('dark') ? 'escuro' : 'claro');
  atualizarBotaoTema();
});

// ---------------------------------------------------------------------
// 3. Ocultar valores (privacidade em lugares públicos)
// ---------------------------------------------------------------------
const botaoOcultar = document.querySelector('#btn-ocultar');
const iconeMostrar = botaoOcultar.querySelector('.icone-mostrar');
const iconeEsconder = botaoOcultar.querySelector('.icone-esconder');

const aplicarOcultar = (ocultar) => {
  raiz.classList.toggle('valores-ocultos', ocultar);
  botaoOcultar.setAttribute('aria-pressed', String(ocultar));
  botaoOcultar.setAttribute('aria-label', ocultar ? 'Mostrar valores' : 'Ocultar valores');
  iconeMostrar.classList.toggle('hidden', ocultar);
  iconeEsconder.classList.toggle('hidden', !ocultar);
};

botaoOcultar.hidden = false;
aplicarOcultar(lerPreferencia('saldo-livre-ocultar') === 'sim');
botaoOcultar.addEventListener('click', () => {
  const ocultar = !raiz.classList.contains('valores-ocultos');
  aplicarOcultar(ocultar);
  salvarPreferencia('saldo-livre-ocultar', ocultar ? 'sim' : 'nao');
});

// ---------------------------------------------------------------------
// 4. Valores em R$ sobem de zero até o valor final ao abrir a página
// ---------------------------------------------------------------------
const formatoReal = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const padraoReal = /^R\$\s?[\d.]+,\d{2}$/;

// "R$ 2.800,00" -> 2800
const textoParaNumero = (texto) => Number(texto.replace('R$', '').replace(/\./g, '').replace(',', '.').trim());

const animarValor = (elemento) => {
  const textoFinal = elemento.textContent.trim();
  const valorFinal = textoParaNumero(textoFinal);
  const duracao = 1200;
  const inicio = performance.now();

  const passo = (agora) => {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const suavizado = 1 - Math.pow(1 - progresso, 3); // desacelera no final
    elemento.textContent = formatoReal.format(valorFinal * suavizado).replace(/ /g, ' ');
    if (progresso < 1) {
      requestAnimationFrame(passo);
    } else {
      elemento.textContent = textoFinal; // garante o texto original no fim
    }
  };
  requestAnimationFrame(passo);
};

if (!reduzirMovimento) {
  const valores = Array.from(document.querySelectorAll('.money')).filter((el) => padraoReal.test(el.textContent.trim()));
  valores.forEach(animarValor);
}

// ---------------------------------------------------------------------
// 5. Busca: filtra contas a vencer e categorias enquanto digita
// ---------------------------------------------------------------------
const formBusca = document.querySelector('form[role="search"]');
const campoBusca = document.querySelector('#busca');
const itensBusca = document.querySelectorAll('.item-busca');
const listaVencimentos = document.querySelector('#lista-vencimentos');
const semResultado = document.querySelector('#sem-resultado');

// remove acentos e deixa minúsculo: "Água" -> "agua"
const normalizar = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

const filtrar = () => {
  const termo = normalizar(campoBusca.value);
  itensBusca.forEach((item) => {
    item.hidden = termo !== '' && !normalizar(item.textContent).includes(termo);
  });
  const vencimentosVisiveis = Array.from(listaVencimentos.children).filter((item) => !item.hidden);
  semResultado.hidden = vencimentosVisiveis.length > 0;
};

campoBusca.addEventListener('input', filtrar);
formBusca.addEventListener('submit', (evento) => evento.preventDefault());

// Atalho Ctrl + K (ou ⌘ + K) foca a busca; Esc limpa
document.addEventListener('keydown', (evento) => {
  if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'k') {
    evento.preventDefault();
    campoBusca.focus();
  }
  if (evento.key === 'Escape' && document.activeElement === campoBusca) {
    campoBusca.value = '';
    filtrar();
    campoBusca.blur();
  }
});

// ---------------------------------------------------------------------
// 6. Categorias: passar o mouse na tabela destaca a parte da barra
// ---------------------------------------------------------------------
const barraCategorias = document.querySelector('#barra-categorias');
const segmentos = barraCategorias.querySelectorAll('.segmento');

document.querySelectorAll('.linha-categoria').forEach((linha) => {
  linha.addEventListener('mouseenter', () => {
    barraCategorias.classList.add('destacando');
    segmentos.forEach((segmento) => {
      segmento.classList.toggle('ativo', segmento.dataset.cat === linha.dataset.cat);
    });
  });
  linha.addEventListener('mouseleave', () => {
    barraCategorias.classList.remove('destacando');
  });
});

// ---------------------------------------------------------------------
// 7. Troca de mês: os dados de exemplo são de outubro de 2026
// ---------------------------------------------------------------------
const seletorMes = document.querySelector('#mes');
seletorMes.addEventListener('change', () => {
  mostrarAviso(`Dados de exemplo disponíveis apenas para Outubro 2026.`);
  seletorMes.value = 'Outubro 2026';
});
