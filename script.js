
const capa = document.querySelector("#capa");
const album = document.querySelector("#album");
const botaoIniciar = document.querySelector("#iniciar");

if (!capa || !album || !botaoIniciar) {
    console.error("Erro: não encontrei a capa, o álbum ou o botão no HTML.");
} else {
    botaoIniciar.addEventListener("click", () => {
        capa.classList.add("abrindo");
        botaoIniciar.disabled = true;

        setTimeout(() => {
            capa.style.display = "none";
            album.classList.remove("escondido");
            paginaAtual = 0;
            criarPagina();
        }, 900);
    });
}

let paginaAtual = 0;

// ======================================
// FOTOS DO SCRAPBOOK
// ======================================

const fotoArquivos = [
    "EeJ1.jpeg",
    "EeJ2.jpeg",
    "foto (1).jpeg",
    "foto (2).jpeg",
    "foto (3).jpeg",
    "foto (4).jpeg",
    "foto (5).jpeg",
    "foto (6).jpeg",
    "foto (7).jpeg",
    "foto (8).jpeg",
    "foto (9).jpeg",
    "foto (10).jpeg",
    "foto (11).jpeg",
    "foto (12).jpeg",
    "foto (13).jpeg",
    "foto (14).jpeg",
    "foto (15).jpeg",
    "foto (16).jpeg",
    "foto (17).jpeg",
    "foto (18).jpeg",
    "foto (19).jpeg",
    "foto (20).jpeg",
    "foto (21).jpeg",
    "foto (22).jpeg",
    "foto (23).jpeg",
    "foto (24).jpeg",
    "foto (25).jpeg",
    "foto (26).jpeg",
    "foto (27).jpeg",
    "foto (28).jpeg",
    "foto (29).jpeg",
    "foto (30).jpeg",
    "foto.jpeg"
];

// ======================================
// CONTEÚDO DAS 10 PÁGINAS
// ======================================

const paginas = [

    {
        titulo: "Feliz aniversário, meu amor! ❤️",
        texto: "Hoje é o seu dia, mas quem ganhou o maior presente fui eu, por ter você na minha vida. Quero que você saiba o quanto é especial e o quanto eu te amo.",
        fotos: [0, 1]
    },

    {
        titulo: "1. O seu sorriso",
        texto: "Uma das coisas que mais me fazem me apaixonar por você é o seu sorriso. Ele tem um jeito único de deixar meus dias mais bonitos e fazer meu coração se encher de alegria.",
        fotos: [2, 3]
    },

    {
        titulo: "2. O seu jeito de ser",
        texto: "Amo seu jeitinho, o seu jeito que você leva as coisas com mais leveza, meu amor, de agir e até as pequenas manias que fazem você ser tão única. É esse conjunto de coisas que me faz amar você cada dia mais. E amo muito seu jeitinho mandona e brava em alguns momentos kkkk. Te amo! ❤️",
        fotos: [4, 5]
    },

    {
        titulo: "3. O seu abraço",
        texto: "Amo quando estou nos seus braços. É um daqueles momentos em que tudo parece ficar mais tranquilo e eu só quero aproveitar o tempo ao seu lado.",
        fotos: [6, 7]
    },

    {
        titulo: "4. A sua companhia",
        texto: "Amo estar com você, até quando não estamos fazendo nada especial. Porque, quando estou ao seu lado, até os momentos mais simples se tornam lembranças que quero guardar.",
        fotos: [8, 9]
    },

    {
        titulo: "5. O seu carinho",
        texto: "Amo cada gesto de carinho seu, cada detalhe e cada momento em que sinto o seu amor. São essas pequenas coisas que fazem o nosso relacionamento ser tão especial para mim.",
        fotos: [10, 11]
    },

    {
        titulo: "6. As nossas lembranças",
        texto: "Amo tudo o que já vivemos juntos. Cada passeio, cada risada, cada foto e cada momento que se tornou parte da nossa história. E fico feliz por saber que ainda temos tantos momentos pela frente.",
        fotos: [12, 13]
    },

    {
        titulo: "7. O seu jeito de me fazer feliz",
        texto: "Amo a felicidade que sinto quando estou com você. Amo poder compartilhar meus dias, meus pensamentos e meus sonhos com a pessoa que escolhi para estar ao meu lado.",
        fotos: [14, 15]
    },

    {
        titulo: "8. Os nossos sonhos",
        texto: "Amo sonhar com o nosso futuro. Imaginar nossa casa, nosso casamento, nossas conquistas e tudo aquilo que ainda vamos viver juntos. Você faz parte dos sonhos mais bonitos que tenho.",
        fotos: [16, 17]
    },

    {
        titulo: "9. Você é o meu amor",
        texto: "Amo você por quem você é. Não existe uma única razão para isso, são tantas coisas, tantos sentimentos e tantos momentos que fazem meu coração escolher você todos os dias.",
        fotos: [18, 19]
    }

];

// ======================================
// CRIAR AS PÁGINAS
// ======================================

function criarPagina() {

    const pagina = paginas[paginaAtual];

    const foto1 = fotoArquivos[pagina.fotos[0]];
    const foto2 = fotoArquivos[pagina.fotos[1]];

    album.innerHTML = `

        <div class="pagina">

            <h2>${pagina.titulo}</h2>

            <div class="fotos">

                <img
                    src="fotos/${foto1}"
                    alt="Nossa lembrança"
                >

                <img
                    src="fotos/${foto2}"
                    alt="Nossa lembrança"
                >

            </div>

            <p>${pagina.texto}</p>

            <span class="decoracao">
                🌷 ❤️ 
            </span>

            <p>
                ${paginaAtual + 1} / ${paginas.length}
            </p>

        </div>

        <div class="navegacao">

            <button
                id="anterior"
                ${paginaAtual === 0 ? "disabled" : ""}
            >
                ← Anterior
            </button>

            <button id="proxima">

                ${
                    paginaAtual === paginas.length - 1
                    ? "Finalizar ❤️"
                    : "Próxima página ❤️"
                }

            </button>

        </div>

    `;

    // BOTÃO VOLTAR

    document.querySelector("#anterior").addEventListener("click", () => {

        if (paginaAtual > 0) {

            paginaAtual--;

            criarPagina();

        }

    });

    // BOTÃO AVANÇAR

    document.querySelector("#proxima").addEventListener("click", () => {

        if (paginaAtual < paginas.length - 1) {

            paginaAtual++;

            criarPagina();

        } else {

            mensagemFinal();

        }

    });

}

// ======================================
// ABRIR O CADERNO
// ======================================

botaoIniciar.addEventListener("click", () => {

    capa.classList.add("abrindo");

    botaoIniciar.disabled = true;

    setTimeout(() => {

        capa.style.display = "none";

        album.classList.remove("escondido");

        paginaAtual = 0;

        criarPagina();

    }, 900);

});

// ======================================
// MENSAGEM FINAL DE ANIVERSÁRIO
// ======================================

function mensagemFinal() {

    const fotoFinal1 = fotoArquivos[30];
    const fotoFinal2 = fotoArquivos[32];

    album.innerHTML = `

        <div class="pagina final">

            <h2>
                Feliz aniversário, meu amor! ❤️
            </h2>

            <div class="fotos">

                <img
                    src="fotos/${fotoFinal1}"
                    alt="Nossa lembrança"
                >

                <img
                    src="fotos/${fotoFinal2}"
                    alt="Nossa lembrança"
                >

            </div>

            <p>
                Meu Amor, espero que hoje seja um dia tão lindo
                quanto você e que nunca faltem motivos para
                sorrir e ser feliz.
            </p>

            <p>
                Quero estar ao seu lado em muitos outros
                aniversários, acompanhando seus sonhos,
                suas conquistas e construindo a nossa história.
            </p>

            <h2>
                Eu te amo muito! ❤️
            </h2>

            <p>
                Com todo o amor do mundo,<br>
                Seu Bem ❤️
            </p>

            <span class="decoracao">
                🌷 💕 🌷
            </span>

            <button id="voltar">
                Rever nosso álbum
            </button>

        </div>

    `;

    // REVER O ÁLBUM

    document.querySelector("#voltar").addEventListener("click", () => {

        paginaAtual = 0;

        criarPagina();

    });

}
