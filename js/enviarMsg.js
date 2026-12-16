document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.querySelector("#contactForm");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nome = document.querySelector("#nome").value;
        const email = document.querySelector("#email").value;
        const mensagem = document.querySelector("#mensagem").value;

        const telefone = "244942252523";

        const texto = `Olá! O meu nome é ${nome}.
Mensagem: ${mensagem}

O meu e-mail: ${email}`;

        const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

        window.open(url, "_blank");

    });

});