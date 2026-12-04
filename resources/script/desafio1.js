function verificarIdade() {
    try {
        let idade = Number(prompt("Digite sua idade:"));

        if (idade < 18) {
            throw new Error("Menor de idade!");
        }

        alert("Maior de idade");

    } catch (erro) {
        alert(erro.message);
    }
}

verificarIdade();