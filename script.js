let saldo = parseInt(localStorage.getItem('saldo')) || 100;
let historico = JSON.parse(localStorage.getItem('historico')) || [];
let usuario = localStorage.getItem('usuario') || 'Usuário Anônimo';

function atualizarSaldo() {
    document.getElementById('saldo')?.textContent = saldo;
    document.getElementById('saldo-perfil')?.textContent = saldo;
    localStorage.setItem('saldo', saldo);
}

function apostar(escolha, jogo) {
    if (saldo < 10) {
        alert('Saldo insuficiente!');
        return;
    }
    saldo -= 10;
    let resultado;
    if (jogo === 'cara-coroa') {
        resultado = Math.random() < 0.5 ? 'cara' : 'coroa';
        if (escolha === resultado) saldo += 20;
        document.getElementById('resultado-cara-coroa').textContent = `Saiu ${resultado}. Você ${escolha === resultado ? 'ganhou' : 'perdeu'}!`;
    } else if (jogo === 'dados') {
        const dado1 = Math.floor(Math.random() * 6) + 1;
        const dado2 = Math.floor(Math.random() * 6) + 1;
        const soma = dado1 + dado2;
        resultado = soma % 2 === 0 ? 'par' : 'impar';
        if (escolha === resultado) saldo += 20;
        document.getElementById('resultado-dados').textContent = `Dados: ${dado1} + ${dado2} = ${soma} (${resultado}). Você ${escolha === resultado ? 'ganhou' : 'perdeu'}!`;
    }
    historico.push(`${jogo}: ${escolha} - ${resultado}`);
    localStorage.setItem('historico', JSON.stringify(historico));
    atualizarHistorico();
    atualizarSaldo();
}

function atualizarHistorico() {
    const ul = document.getElementById('historico');
    if (ul) {
        ul.innerHTML = '';
        historico.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
        });
    }
}

function reiniciarSaldo() {
    saldo = 100;
    historico = [];
    localStorage.setItem('saldo', saldo);
    localStorage.setItem('historico', JSON.stringify(historico));
    atualizarSaldo();
    atualizarHistorico();
}

function login() {
    usuario = prompt('Digite seu nome:') || 'Usuário Anônimo';
    localStorage.setItem('usuario', usuario);
    document.getElementById('nome').textContent = usuario;
}

function logout() {
    usuario = 'Usuário Anônimo';
    localStorage.removeItem('usuario');
    document.getElementById('nome').textContent = usuario;
}

window.onload = () => {
    atualizarSaldo();
    atualizarHistorico();
    document.getElementById('nome')?.textContent = usuario;
};