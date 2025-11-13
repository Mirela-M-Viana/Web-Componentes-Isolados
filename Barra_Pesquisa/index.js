// Array de objetos contendo os produtos com seus títulos
const data = [
    {    
        title: "Anel Aurora" // Produto 1
    },
    {
        title: "Colar Stella" // Produto 2
    },
    {
        title: "Brinco Estelar" // Produto 3
    },
    {    
        title: "Brinco Gold" // Produto 4
    },
    {
        title: "Brinco Lumina" // Produto 5
    },
    {
        title: "Pulseira Costella" // Produto 6
    }
];

// Seleciona o container onde os cards serão exibidos
const cardContainer = document.querySelector(".card-container");

// Seleciona o input de busca pelo id
const searchInput = document.querySelector("#searchInput"); // corrigido id do input

// Função para exibir os produtos na tela
const displayData = data => {
    cardContainer.innerHTML = ""; // Limpa o container antes de adicionar novos cards
    data.forEach(e => { 
        cardContainer.innerHTML += `
        <div class="card"> 
            <h2>${e.title}</h2> <!-- Exibe o título do produto dentro do card -->
        </div>
        `;
    });
}

// Evento que escuta o que o usuário digita no input
searchInput.addEventListener("keyup", (e) => {
    // Filtra os produtos que incluem o texto digitado (case-insensitive)
    const search = data.filter(i => i.title.toLocaleLowerCase().includes(e.target.value.toLocaleLowerCase()));
    displayData(search) // Atualiza a tela com os resultados filtrados
})

// Evento que dispara quando a página é carregada
// Exibe todos os produtos inicialmente
window.addEventListener("load", displayData.bind(null, data));
