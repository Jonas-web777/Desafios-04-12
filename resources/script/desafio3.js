function fazerLogin() {
    try {
        let usuario = prompt("Digite seu usuário:");
        let senha = prompt("Digite sua senha:");

        if (usuario === null || usuario.trim() === "") {
            throw new Error("O usuário não pode estar vazio!");
        }

        if (senha === null || senha.length < 6) {
            throw new Error("A senha deve ter pelo menos 6 caracteres!");
        }

        alert("Login realizado");

    } catch (erro) {
        alert(erro.message);

    } finally {
        console.log("Verificação de login finalizada.");
    }
}

fazerLogin();