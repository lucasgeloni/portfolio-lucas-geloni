
// Botão responsável por alternar entre o tema claro e o escuro
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    // Adiciona ou remove a classe dark do body
    document.body.classList.toggle("dark");

    // Altera o símbolo do botão conforme o tema escolhido
    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀";
    } else {
        themeToggle.textContent = "☾";
    }
});

// Elementos do formulário de contato
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

// Verifica os dados quando o formulário é enviado
contactForm.addEventListener("submit", (event) => {
    // Impede o recarregamento da página
    event.preventDefault();

    // Captura os valores digitados nos campos
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Verifica se todos os campos foram preenchidos
    if (name === "" || email === "" || message === "") {
        feedback.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    // Expressão utilizada para verificar o formato do e-mail
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        feedback.textContent = "Digite um endereço de e-mail válido.";
        return;
    }

    // Exibe uma confirmação e limpa os campos do formulário
    feedback.textContent = "Mensagem enviada com sucesso!";
    contactForm.reset();
});
