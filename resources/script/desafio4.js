
class ValorInvalidoError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValorInvalidoError";
    }
}

class SaldoInsuficienteError extends Error {
    constructor(message) {
        super(message);
        this.name = "SaldoInsuficienteError";
    }
}

let saldo = 1000;

function realizarSaque(valor) {
    if (valor <= 0 || isNaN(valor)) {
        throw new ValorInvalidoError("O valor do saque deve ser positivo!");
    }

    if (valor > saldo) {
        throw new SaldoInsuficienteError("Saldo insuficiente para realizar o saque!");
    }

    saldo -= valor;

    console.log("Saque realizado com sucesso!");
    console.log(`Valor sacado: R$ ${valor}`);
    console.log(`Saldo atual: R$ ${saldo}`);
}

// Pedindo o valor ao usuário
let valorSaque = Number(prompt("Digite o valor que deseja sacar:"));

try {
    realizarSaque(valorSaque);
} catch (erro) {
    console.log(`Erro: ${erro.name} - ${erro.message}`);
}
