function dividir() {
    try {
        let numero1 = Number(prompt("Digite o primeiro número:"));
        let numero2 = Number(prompt("Digite o segundo número:"));

        if (numero2 === 0) {
            throw new Error("Não é possível dividir por zero!");
        }

        let resultado = numero1 / numero2;

        alert("Resultado: " + resultado);

    } catch (erro) {
        alert(erro.message);
    }
}

dividir();