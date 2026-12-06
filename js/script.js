const btnOlho = document.getElementById('btn-olho');
const iconeOlho = document.getElementById('olho-saldo');
const valorSaldo = document.getElementById('valor-saldo');

const saldoReal = '1.234,56';
let visivel = true;

btnOlho.addEventListener('click', () => {
    visivel = !visivel;
    valorSaldo.textContent = visivel ? saldoReal : '••••••';
    iconeOlho.className = visivel ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
});

const btnCopiar = document.getElementById('btn-copiar-conta');
btnCopiar.addEventListener('click', () => {
    navigator.clipboard.writeText('Banco 339 | Ag: 0001 | CC: 123456-7');
    const icone = btnCopiar.querySelector('i');
    icone.className = 'fa-solid fa-check';
    setTimeout(() => {
        icone.className = 'fa-regular fa-copy';
    }, 2000);
});

const btnOlhoCofrinho = document.getElementById('btn-olho-cofrinho');
const valorCofrinho = document.getElementById('valor-cofrinho');
const rendimentoCofrinho = document.getElementById('rendimento-cofrinho');

if (btnOlhoCofrinho && valorCofrinho) {
    const valorOriginal = valorCofrinho.textContent;
    const rendimentoOriginal = rendimentoCofrinho ? rendimentoCofrinho.textContent : '';
    let visivel = true;

    btnOlhoCofrinho.addEventListener('click', () => {
        const icone = btnOlhoCofrinho.querySelector('i');

        if (visivel) {
            valorCofrinho.textContent = '••••••';
            if (rendimentoCofrinho) rendimentoCofrinho.textContent = '••••••';
            icone.className = 'fa-solid fa-eye-slash';
            visivel = false;
        } else {
            valorCofrinho.textContent = valorOriginal;
            if (rendimentoCofrinho) rendimentoCofrinho.textContent = rendimentoOriginal;
            icone.className = 'fa-solid fa-eye';
            visivel = true;
        }
    });
}