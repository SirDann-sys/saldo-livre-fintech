// Saldo Livre — aplica o tema salvo antes de a página ser desenhada.
// Fica no <head> para a tela não "piscar" no tema claro quando o usuário escolheu o escuro.
try {
  if (localStorage.getItem('saldo-livre-tema') === 'escuro') {
    document.documentElement.classList.add('dark');
  }
} catch (erro) {
  // Navegador sem acesso ao localStorage: a página abre no tema claro.
}
