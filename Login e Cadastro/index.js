// Seleciona o formulário de login
var formSignIn = document.querySelector('#signIn')

// Seleciona o formulário de cadastro
var formSignUp = document.querySelector('#signUp')

// Seleciona o botão colorido que indica qual formulário está ativo
var btnCor = document.querySelector('.btnCor')

// Evento ao clicar no botão "Sign In"
document.querySelector('#btnSignIn').addEventListener('click', () => {
    formSignIn.style.left = "25px"    // Mostra o formulário de login
    formSignUp.style.left = "450px"   // Esconde o formulário de cadastro
    btnCor.style.left = "0px"         // Move o botão colorido para a esquerda
})

// Evento ao clicar no botão "Sign Up"
document.querySelector('#btnSignUp').addEventListener('click', () => {
    formSignIn.style.left = "-450px"  // Esconde o formulário de login
    formSignUp.style.left = "25px"    // Mostra o formulário de cadastro
    btnCor.style.left = "110px"       // Move o botão colorido para a direita
})

// Confirmação de senha
// Aguarda o carregamento completo do conteúdo HTML antes de executar o código
document.addEventListener("DOMContentLoaded", () => {
    const senha = document.getElementById("senha");        // Campo de entrada da senha
    const confirmar = document.getElementById("confirmar"); // Campo de confirmação da senha
    const msg = document.getElementById("msg");             // Elemento para exibir a mensagem

    // Verifica se todos os elementos foram encontrados no DOM
    if (senha && confirmar && msg) {
        // Adiciona um ouvinte de evento para o campo de confirmação de senha
        confirmar.addEventListener("input", () => {
            // Compara os valores dos dois campos
            if (senha.value === confirmar.value) {
                msg.textContent = "Senhas iguais!"; // Exibe mensagem positiva se forem iguais
            } else {
                msg.textContent = "Senhas diferentes!"; // Exibe mensagem de erro se forem diferentes
            }
        });
    }
});

