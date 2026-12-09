
/* =================================
   DREAM+ - FUNCIONALIDADES
================================= */

// CATÁLOGO DE FILMES

const filmes = [
    {
        titulo: "O Reino Encantado",
        categoria: "Fantasia",
        imagem: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=85",
        descricao: "Uma aventura mágica por terras misteriosas, onde coragem e amizade podem mudar o destino de um reino."
    },
    {
        titulo: "Além das Estrelas",
        categoria: "Ficção científica",
        imagem: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=85",
        descricao: "Uma jornada extraordinária através do universo em busca de novos mundos."
    },
    {
        titulo: "O Mundo Selvagem",
        categoria: "Aventura",
        imagem: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=600&q=85",
        descricao: "Uma emocionante aventura pela natureza e seus mistérios."
    },
    {
        titulo: "A Cidade Perdida",
        categoria: "Aventura",
        imagem: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=600&q=85",
        descricao: "Uma expedição em busca de uma civilização esquecida pelo tempo."
    },
    {
        titulo: "Universo Mágico",
        categoria: "Fantasia",
        imagem: "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?auto=format&fit=crop&w=600&q=85",
        descricao: "Um mundo cheio de magia, criaturas fantásticas e descobertas."
    }
];

// CATÁLOGO DE SÉRIES

const series = [
    {
        titulo: "Mistérios do Universo",
        categoria: "Documentário",
        imagem: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=85",
        descricao: "Explore os maiores mistérios do espaço e descubra o que existe além das estrelas."
    },
    {
        titulo: "Aventura Selvagem",
        categoria: "Aventura",
        imagem: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=85",
        descricao: "Uma série de aventuras pelos lugares mais incríveis do planeta."
    },
    {
        titulo: "Galáxia Distante",
        categoria: "Ficção científica",
        imagem: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=85",
        descricao: "Uma história sobre descobertas, viagens espaciais e novos desafios."
    },
    {
        titulo: "Reino da Natureza",
        categoria: "Natureza",
        imagem: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=600&q=85",
        descricao: "Conheça a beleza e os segredos do mundo natural."
    },
    {
        titulo: "Mundos Fantásticos",
        categoria: "Fantasia",
        imagem: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=85",
        descricao: "Uma série sobre lugares extraordinários e histórias inesquecíveis."
    }
];

// ELEMENTOS DA PÁGINA

const listaFilmes = document.getElementById("listaFilmes");
const listaSeries = document.getElementById("listaSeries");
const listaFavoritos = document.getElementById("listaFavoritos");

const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modalTitulo");
const modalDescricao = document.getElementById("modalDescricao");

// MINHA LISTA COM LOCALSTORAGE

let favoritos = JSON.parse(
    localStorage.getItem("dreamFavoritos")
) || [];

function abrirModal(titulo, descricao) {

    modalTitulo.textContent = titulo;
    modalDescricao.textContent = descricao;

    modal.classList.add("ativo");

}

// FECHAR MODAL

function fecharModal() {

    modal.classList.remove("ativo");

}

document.getElementById("fecharModal").addEventListener("click", fecharModal);

modal.addEventListener("click", function(evento) {

    if (evento.target === modal) {
        fecharModal();
    }

});

// CRIAR CARDS

function criarCards(conteudo, elemento) {

    elemento.innerHTML = "";

    if (conteudo.length === 0) {

        elemento.innerHTML = "<p>Sua lista ainda está vazia. ❤️</p>";
        return;

    }

    conteudo.forEach(function(item) {

        const card = document.createElement("article");

        card.className = "filme-card";

        card.style.backgroundImage = `url("${item.imagem}")`;

        card.innerHTML = `
            <div class="card-overlay">

                <h3>${item.titulo}</h3>

                <p>${item.categoria}</p>

                <div class="card-actions">

                    <button class="card-info">
                        Ver detalhes
                    </button>

                    <button class="card-fav">
                        ♡
                    </button>

                </div>

            </div>
        `;

        // BOTÃO DE INFORMAÇÕES

        card.querySelector(".card-info").addEventListener("click", function(evento) {

            evento.stopPropagation();

            abrirModal(item.titulo, item.descricao);

        });

        // ADICIONAR AOS FAVORITOS

        card.querySelector(".card-fav").addEventListener("click", function(evento) {

            evento.stopPropagation();

            adicionarFavorito(item);

        });

        // CLICAR NO CARD

        card.addEventListener("click", function() {

            abrirModal(item.titulo, item.descricao);

        });

        elemento.appendChild(card);

    });

}

// ADICIONAR FAVORITO

// ATUALIZAR MINHA LISTA

function atualizarFavoritos() {

    criarCards(favoritos, listaFavoritos);

}

// ADICIONAR E REMOVER FAVORITOS

function adicionarFavorito(item) {

    const existe = favoritos.some(function(favorito) {

        return favorito.titulo === item.titulo;

    });

    if (existe) {

        favoritos = favoritos.filter(function(favorito) {

            return favorito.titulo !== item.titulo;

        });

    } else {

        favoritos.push(item);

    }

    // SALVAR NO NAVEGADOR

    localStorage.setItem(
        "dreamFavoritos",
        JSON.stringify(favoritos)
    );

    atualizarFavoritos();

}

// ATUALIZAR MINHA LISTA

function atualizarFavoritos() {

    criarCards(favoritos, listaFavoritos);

}

// BOTÃO DO BANNER

document.getElementById("assistirDestaque").addEventListener("click", function() {

    abrirModal(
        "O universo da magia começa aqui",
        "Este é um projeto demonstrativo de streaming. Em uma plataforma real, aqui seria iniciada a reprodução do conteúdo."
    );

});

document.getElementById("infoDestaque").addEventListener("click", function() {

    abrirModal(
        "Bem-vindo ao Dream+",
        "Descubra filmes, séries e aventuras incríveis em uma experiência de entretenimento moderna."
    );

});

// INICIALIZAR A PÁGINA

criarCards(filmes, listaFilmes);

criarCards(series, listaSeries);

atualizarFavoritos();

console.log("Dream+ carregado com sucesso!");


/* =================================
   PESQUISA E FILTROS
================================= */

const campoBusca = document.getElementById("campoBusca");
const botoesFiltro = document.querySelectorAll(".filtro");
const mensagemBusca = document.getElementById("mensagemBusca");

let categoriaSelecionada = "Todos";

function pesquisarCatalogo() {

    const termo = campoBusca.value.toLowerCase().trim();

    const catalogoCompleto = [
        ...filmes,
        ...series
    ];

    const resultados = catalogoCompleto.filter(function(item) {

        const correspondeNome = item.titulo
            .toLowerCase()
            .includes(termo);

        const correspondeCategoria = item.categoria
            .toLowerCase()
            .includes(termo);

        const correspondeFiltro =
            categoriaSelecionada === "Todos" ||
            item.categoria === categoriaSelecionada;

        return (correspondeNome || correspondeCategoria)
            && correspondeFiltro;

    });

    criarCards(resultados, document.getElementById("listaFilmes"));

    document.getElementById("listaSeries").innerHTML = "";

    if (termo || categoriaSelecionada !== "Todos") {

        mensagemBusca.textContent =
            resultados.length + " resultado(s) encontrado(s).";

    } else {

        mensagemBusca.textContent = "";

        criarCards(filmes, listaFilmes);
        criarCards(series, listaSeries);

    }

}

campoBusca.addEventListener("input", pesquisarCatalogo);

botoesFiltro.forEach(function(botao) {

    botao.addEventListener("click", function() {

        botoesFiltro.forEach(function(item) {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        categoriaSelecionada = botao.dataset.categoria;

        pesquisarCatalogo();

    });

});
