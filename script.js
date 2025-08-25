// --- Seleção dos elementos ---
const anotacaoLocal = document.querySelector('#anotacaoLocal');
const anotacaoSessao = document.querySelector('#anotacaoSessao');
const contador = document.querySelector('.contador');

// Botões
const botaoLimparLocal = document.querySelector('#botao-limpar-local');
const botaoLimparSessao = document.querySelector('#botao-limpar-sessao');
const botaoExportar = document.querySelector('#botao-exportar');

anotacaoLocal.addEventListener('input', () => {
    localStorage.setItem('anotacaoLocal', anotacaoLocal.value);
    contador.textContent = `${anotacaoLocal.value.trim().length} caracteres`;
});

anotacaoSessao.addEventListener('input', () => {
    sessionStorage.setItem('anotacaoSessao', anotacaoSessao.value);
});

anotacaoLocal.value = localStorage.getItem('anotacaoLocal') || '';
anotacaoSessao.value = sessionStorage.getItem('anotacaoSessao') || '';

botaoLimparLocal.addEventListener('click', () => {
    localStorage.removeItem('anotacaoLocal');
    anotacaoLocal.value = '';
    contador.textContent = '0 caracteres';
});

botaoLimparSessao.addEventListener('click', () => {
    sessionStorage.removeItem('anotacaoSessao');
    anotacaoSessao.value = '';
});

botaoExportar.addEventListener('click', () => {
    const conteudo = anotacaoLocal.value;
    const blob = new Blob([conteudo], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "anotacao.txt";
    link.click();
});