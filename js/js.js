const perguntas = document.querySelectorAll(".pergunta");// Seleciona todos os elementos com a classe "pergunta" no documento e armazena em uma constante chamada "perguntas".

perguntas.forEach(pergunta => { // Itera sobre cada elemento "pergunta" encontrado.
    pergunta.addEventListener("click", () => { // Adiciona um ouvinte de evento "click" a cada pergunta.
        const texto = pergunta.querySelector(".pergunta-texto"); // Seleciona o elemento com a classe "pergunta-texto" dentro da pergunta atual.
        const icone = pergunta.querySelector(".plus-minus-icon"); // Seleciona o elemento com a classe "plus-minus-icon" dentro da pergunta atual.
        const resposta = pergunta.nextElementSibling; // Seleciona o próximo elemento irmão da pergunta (que deve ser a resposta).


        // Alternar o estado da pergunta
        texto.classList.toggle("active-texto"); //Altera a classe
        resposta.classList.toggle("active-resposta");//Altera a classe

        // Alterar a imagem do ícone com base no estado
        icone.setAttribute("src", 
            resposta.classList.contains("active-resposta") ? // Verifica se a resposta está ativa
            "./assets/images/icon-minus.svg" : // Se estiver ativa, seta o ícone para menos
            "./assets/images/icon-plus.svg" // Se não estiver ativa, seta o ícone para mais
        )
    });
});