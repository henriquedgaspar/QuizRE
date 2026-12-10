// Perguntas, alternativas e posição da resposta correta.
var perguntas = [
    {
        texto: "1. Qual é o nome da cidade onde acontece o desastre de Resident Evil 2?",
        alternativas: ["Silent Hill", "Raccoon City", "Midgar"],
        correta: 1
    },
    {
        texto: "2. Qual é o nome do protagonista de Resident Evil 7?",
        alternativas: ["Ethan Winters", "Leon S. Kennedy", "Chris Redfield"],
        correta: 0
    },
    {
        texto: "3. Quem Leon precisa resgatar em Resident Evil 4?",
        alternativas: ["Jill Valentine", "Claire Redfield", "Ashley Graham"],
        correta: 2
    },
    {
        texto: "4. Qual é o nome da organização responsável pelo desenvolvimento do T-vírus?",
        alternativas: ["BSAA", "Umbrella Corporation", "S.T.A.R.S."],
        correta: 1
    },
    {
        texto: "5. Qual personagem é conhecido por ser um dos principais parceiros de Claire Redfield?",
        alternativas: ["Steve Burnside", "Albert Wesker", "Barry Burton"],
        correta: 0
    },
    {
        texto: "6. Qual é o nome do esquadrão policial especial ao qual Chris Redfield e Jill Valentine pertenciam?",
        alternativas: ["U.B.C.S.", "S.T.A.R.S.", "H.C.F."],
        correta: 1
    },
    {
        texto: "7. Qual é o nome do vilão que persegue os jogadores em Resident Evil 2 Remake?",
        alternativas: ["Nemesis", "Jack Baker", "Mr. X (Tyrant)"],
        correta: 2
    },
    {
        texto: "8. Em Resident Evil 3, qual criatura persegue Jill Valentine?",
        alternativas: ["Nemesis", "William Birkin", "Ustanak"],
        correta: 0
    },
    {
        texto: "9. Qual é o nome da filha de Ethan Winters?",
        alternativas: ["Sherry", "Rose", "Moira"],
        correta: 1
    },
    {
        texto: "10. Qual personagem é conhecido por sua frase 'You were almost a Jill sandwich'?",
        alternativas: ["Barry Burton", "Leon Kennedy", "Carlos Oliveira"],
        correta: 0
    }
];

var perguntaAtual = 0;
var respostas = [];
var quizFinalizado = false;

// Mostra uma pergunta por vez e mantém a alternativa já escolhida.
function mostrarPergunta() {
    var pergunta = perguntas[perguntaAtual];
    var areaPergunta = document.getElementById("pergunta");

    document.getElementById("progresso").textContent =
        "Pergunta " + (perguntaAtual + 1) + " de " + perguntas.length;

    var conteudo = "<p>" + pergunta.texto + "</p>";

    for (var i = 0; i < pergunta.alternativas.length; i++) {
        var marcado = "";

        if (respostas[perguntaAtual] === i) {
            marcado = "checked";
        }

        conteudo +=
            '<label><input type="radio" name="resposta" value="' + i + '" ' +
            marcado + '> ' + pergunta.alternativas[i] + '</label>';
    }

    areaPergunta.innerHTML = conteudo;

    document.getElementById("anterior").disabled = perguntaAtual === 0;

    if (perguntaAtual === perguntas.length - 1) {
        document.getElementById("proximo").style.display = "none";
        document.getElementById("corrigir").style.display = "inline-block";
    } else {
        document.getElementById("proximo").style.display = "inline-block";
        document.getElementById("corrigir").style.display = "none";
    }

    document.getElementById("aviso").textContent = "";
}

// Guarda a alternativa escolhida na pergunta atual.
function salvarResposta() {
    var selecionada = document.querySelector('input[name="resposta"]:checked');

    if (selecionada !== null) {
        respostas[perguntaAtual] = Number(selecionada.value);
    }
}

// Avança para a próxima pergunta.
function proximaPergunta() {
    salvarResposta();

    if (perguntaAtual < perguntas.length - 1) {
        perguntaAtual++;
        mostrarPergunta();
    }
}

// Volta para a pergunta anterior.
function voltarPergunta() {
    salvarResposta();

    if (perguntaAtual > 0) {
        perguntaAtual--;
        mostrarPergunta();
    }
}

// Corrige o quiz somente quando todas as perguntas estiverem respondidas.
function corrigirQuiz() {
    salvarResposta();

    for (var i = 0; i < perguntas.length; i++) {
        if (respostas[i] === undefined) {
            document.getElementById("aviso").textContent =
                "Responda todas as perguntas antes de corrigir o quiz.";
            return;
        }
    }

    var acertos = 0;

    for (var i = 0; i < perguntas.length; i++) {
        if (respostas[i] === perguntas[i].correta) {
            acertos++;
        }
    }

    quizFinalizado = true;
    document.getElementById("areaQuiz").style.display = "none";
    document.getElementById("aviso").textContent = "";
    document.getElementById("areaResultado").style.display = "block";
    document.getElementById("resultado").textContent =
        "Você acertou " + acertos + " de " + perguntas.length + " perguntas!";
}

// Reinicia o quiz, apagando respostas e resultado.
function jogarNovamente() {
    perguntaAtual = 0;
    respostas = [];
    quizFinalizado = false;

    document.getElementById("areaQuiz").style.display = "block";
    document.getElementById("areaResultado").style.display = "none";
    document.getElementById("resultado").textContent = "";
    document.getElementById("aviso").textContent = "";

    mostrarPergunta();
}

// Começa pela primeira pergunta.
mostrarPergunta();
