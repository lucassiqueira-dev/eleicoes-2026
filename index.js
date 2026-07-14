// Banco de dados e lógica de controle dos pré-candidatos e formulário de contato
const candidatos = [
    {
        id: "lula",
        nome: "Luiz Inácio Lula da Silva",
        partido: "PT",
        numero: "13",
        estado: "SP",
        cargo: "Pré-Candidato à Presidência",
        slogan: "Reconstruir o Brasil com inclusão social, união e desenvolvimento.",
        foto: "assets/fotos/lula.jpg",
        link: "candidatos/lula/lula.html",
        corDestaque: "#c62828" 
    },
    {
        id: "zema",
        nome: "Romeu Zema",
        partido: "NOVO",
        numero: "30",
        estado: "MG",
        cargo: "Pré-Candidato à Presidência",
        slogan: "Mais oportunidades, menos burocracia e respeito ao dinheiro público.",
        foto: "assets/fotos/zema.jpg",
        link: "candidatos/zema/zema.html",
        corDestaque: "#ff6a00" 
    },
    {
        id: "flavio-bolsonaro",
        nome: "Flávio Bolsonaro",
        partido: "PL",
        numero: "22",
        estado: "RJ",
        cargo: "Pré-Candidato à Presidência",
        slogan: "Defesa das liberdades individuais, livre mercado e values conservadores.",
        foto: "assets/fotos/flavio-bolsonaro.jpg",
        link: "candidatos/flavio-bolsonaro/flavio.html",
        corDestaque: "#0e3975" 
    },
    {
        id: "caiado",
        nome: "Ronaldo Caiado",
        partido: "UNIÃO",
        numero: "44",
        estado: "GO",
        cargo: "Pré-Candidato à Presidência",
        slogan: "Segurança pública como prioridade máxima, ordem e desenvolvimento no campo.",
        foto: "assets/fotos/caiado.jpg",
        link: "candidatos/caiado/caiado.html",
        corDestaque: "#1d3f82" 
    },
    {
        id: "daciolo",
        nome: "Cabo Daciolo",
        partido: "MOBILIZA",
        numero: "33",
        estado: "RJ",
        cargo: "Pré-Candidato à Presidência",
        slogan: "Pela honra e glória do Senhor Jesus, o Brasil será uma nação soberana.",
        foto: "assets/fotos/daciolo.jpg",
        link: "candidatos/cabo-daciolo/daciolo.html",
        corDestaque: "#0066b2" 
    },
    {
        id: "renan-santos",
        nome: "Renan Santos",
        partido: "MISSÃO",
        numero: "14",
        estado: "SP",
        cargo: "Pré-Candidato à Presidência",
        slogan: "Uma nova alternativa de lei, ordem e modernização estrutural para o Brasil.",
        foto: "assets/fotos/renan.jpg",
        link: "candidatos/renan-santos/renan.html",
        corDestaque: "#e09e00" 
    },
    {
        id: "joaquim-barbosa",
        nome: "Joaquim Barbosa",
        partido: "DC",
        numero: "27",
        estado: "MG",
        cargo: "Pré-Candidato à Presidência",
        slogan: "Rigor constitucional, combate implacável à corrupção e justiça para todos.",
        foto: "assets/fotos/barbosa.jpg",
        link: "candidatos/joaquim-barbosa/joaquim.html",
        corDestaque: "#0d47a1" 
    },
    {
        id: "augusto-cury",
        nome: "Augusto Cury",
        partido: "AVANTE",
        numero: "70",
        estado: "SP",
        cargo: "Pré-Candidato à Presidência",
        slogan: "Gerenciar as emoções é o primeiro passo para uma sociedade altruísta, tolerante e sábia.",
        foto: "assets/fotos/cury.jpg",
        link: "candidatos/augusto-cury/augusto.html",
        corDestaque: "#10305c" 
    },
    {
        id: "rui-pimenta",
        nome: "Rui Costa Pimenta",
        partido: "PCO",
        numero: "29",
        estado: "SP",
        cargo: "Pré-Candidato à Presidência",
        slogan: "Governo dos trabalhadores! Quem bate cartão, não vota em patrão.",
        foto: "assets/fotos/rui-pimenta.jpg",
        link: "candidatos/rui-pimenta/rui.html",
        corDestaque: "#b20d0d" 
    }
];

const gridCandidatos = document.querySelector("#grid-candidatos");
const inputBusca = document.querySelector("#busca-candidato");
const selectEstado = document.querySelector("#filtro-estado");

function renderizarCards(lista) {
    gridCandidatos.innerHTML = "";

    if (lista.length === 0) {
        gridCandidatos.innerHTML = `<p class="sem-resultados">Nenhum pré-candidato encontrado com essas especificações.</p>`;
        return;
    }

    lista.forEach(candidato => {
        const card = document.createElement("div");
        card.className = "card-candidato";
        card.style.borderTopColor = candidato.corDestaque;

        card.innerHTML = `
            <div class="card-topo-foto">
                <img src="${candidato.foto}" alt="Foto de ${candidato.nome}" class="card-foto" onerror="this.src='https://placehold.co/400x300?text=${candidato.nome.split(' ')[0]}'">
                <span class="card-partido-tag" style="background-color: ${candidato.corDestaque};">${candidato.partido} ${candidato.numero}</span>
            </div>
            <div class="card-conteudo">
                <h2>${candidato.nome}</h2>
                <span class="card-cargo">${candidato.cargo} (${candidato.estado})</span>
                <p class="card-slogan">"${candidato.slogan}"</p>
                <a href="${candidato.link}" class="btn-perfil" style="background-color: ${candidato.corDestaque};">Ver Perfil Completo</a>
            </div>
        `;

        gridCandidatos.appendChild(card);
    });
}

function filtrar() {
    const termo = inputBusca.value.toLowerCase().trim();
    const estado = selectEstado.value;

    const filtrados = candidatos.filter(cand => {
        const bateNome = cand.nome.toLowerCase().includes(termo);
        const batePartido = cand.partido.toLowerCase().includes(termo);
        const bateEstado = estado === "todos" || cand.estado === estado;

        return (bateNome || batePartido) && bateEstado;
    });

    renderizarCards(filtrados);
}

inputBusca.addEventListener("input", filtrar);
selectEstado.addEventListener("change", filtrar);

document.addEventListener("DOMContentLoaded", () => {
    renderizarCards(candidatos);
});

const inputCep = document.querySelector("#cep");
const inputCidadeEstado = document.querySelector("#cidade-estado");
const formContato = document.querySelector("#form-contato");

inputCep.addEventListener("blur", async () => {
    const cep = inputCep.value.replace(/\D/g, "");

    if (cep.length === 8) {
        try {
            const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const dados = await resposta.json();
            
            if (!dados.erro) {
                inputCidadeEstado.value = dados.localidade; 
            } else {
                alert("CEP não encontrado. Por favor, digite novamente.");
                inputCidadeEstado.value = "";
            }
        } catch (erro) {
            console.error("Erro ao buscar CEP:", erro);
        }
    }
});

formContato.addEventListener("submit", (evento) => {
    evento.preventDefault();
    
    const nome = document.querySelector("#nome").value;
    
    alert(`Obrigado pelo contato, ${nome}! Suas informações e sua mensagem foram enviadas com sucesso.`);
    
    formContato.reset();
});