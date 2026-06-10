const botaocupido = document.getElementById('botaocupido');
const declaracaocpd = document.getElementById('declaracaocpd');
let contadorcliquescpd = 0;
const botaoespaco = document.getElementById('botaoespaco');
const declaracaoesp = document.getElementById('declaracaoesp');
let contadorcliquesesp = 0;
const botaolindo = document.getElementById('botaolindo');
const declaracaoldo = document.getElementById('declaracaoldo');
let contadorcliquesldo = 0;
const botaoyas = document.getElementById('botaoyas');
const yas = document.getElementById('yasmin');
let contadorcliquesyas = 0;
const declaracaocmp = document.getElementById('declaracaocmp');
const botaoReset = document.getElementById('voltar');
let ContadorReset = 0;
const fundcont = document.getElementById('areap');
const fundo = document.body;
const LINDO = document.getElementById('palavra')


// AÇÃO MOVER DO BOTAO CUPIDO
botaocupido.addEventListener('mousemove', function(e) {

    const AlturaBotao = botaocupido.offsetHeight; // Altura total do botão
    const passeX = e.offsetX;



    if (botaocupido.style.opacity === "0") return;

        if (passeX < AlturaBotao / 2.5) {
                botaocupido.style.transform = "skewY(-5deg) scale(2)";
        } else {
                botaocupido.style.transform = "skewX(-7deg) scale(2)";
            }

        botaoReset.style.transform = "translate(0px, 20vh)";
        botaocupido.style.backgroundColor = "rgb(92, 20, 20)";
        declaracaocpd.style.color = "rgb(211, 175, 175)";
        declaracaocpd.style.opacity = 1;
        fundo.style.backgroundColor = "rgb(92, 20, 20)";
        fundcont.style.backgroundColor = "rgb(92, 20, 20)";
});

//AÇÃO MOVER DO BOTAO ESPAÇO
botaoespaco.addEventListener('mousemove', function(e) {

    const AlturaBotao = botaoespaco.offsetHeight; // Altura total do botão
    const passeX = e.offsetX;



    if (botaoespaco.style.opacity === "0") return;

        if (passeX < AlturaBotao / 2.5) {
                botaoespaco.style.transform = "skewY(-5deg) scale(2)";
        } else {
                botaoespaco.style.transform = "skewX(-7deg) scale(2)";
            }

        botaoReset.style.transform = "translate(0px, 20vh)";
        botaoespaco.style.backgroundColor = "rgb(69, 3, 75)";
        declaracaoesp.style.color = "#e0a9ff";
        declaracaoesp.style.opacity = 1;
        fundo.style.backgroundColor = "rgb(69, 3, 75)";
        fundcont.style.backgroundColor = "rgb(69, 3, 75)";
});

//AÇÃO MOVER DO BOTAO LINDO
botaolindo.addEventListener('mousemove', function(e) {

    const AlturaBotao = botaolindo.offsetHeight; // Altura total do botão
    const passeX = e.offsetX;



    if (botaolindo.style.opacity === "0") return;

        if (passeX < AlturaBotao / 2.5) {
                botaolindo.style.transform = "skewY(-5deg) scale(2)";
        } else {
                botaolindo.style.transform = "skewX(-7deg) scale(2)";
            }

        botaoReset.style.transform = "translate(0px, 20vh)";
        botaolindo.style.backgroundColor = "rgb(65, 29, 5)";
        declaracaoldo.style.color = "rgb(255, 243, 191)";
        declaracaoldo.style.opacity = 1;
        fundo.style.backgroundColor = "rgb(65, 29, 5)";
        fundcont.style.backgroundColor = "rgb(65, 29, 5)";
});

//AÇÃO MOVER DO BOTAO YASMIN
botaoyas.addEventListener('mousemove', function(e) {

    const AlturaBotao = botaoyas.offsetHeight; // Altura total do botão
    const passeX = e.offsetX;



    if (botaoyas.style.opacity === "0") return;

        if (passeX < AlturaBotao / 2.5) {
            botaoyas.style.transform = "skewY(-5deg) scale(2)";
        } else {
            botaoyas.style.transform = "skewX(-7deg) scale(2)";
            }

        botaoReset.style.transform = "translate(0px, 20vh)";
        botaolindo.style.backgroundColor = "rgb(116, 6, 33)";
        fundo.style.backgroundColor = "rgb(116, 6, 33)";
        fundcont.style.backgroundColor = "rgb(116, 6, 33)";
});

//AÇÃO REMOVER MOUSE DO BOTAO CUPIDO
botaocupido.addEventListener('mouseleave', () => {
    if (botaocupido.style.opacity !== "0") {
        
        botaocupido.style.transform = "skewX(0deg) scale(1.5)";
        botaoReset.style.transform = "translate(0px, 10vh)"
        botaocupido.style.backgroundColor = "rgb(211, 175, 175)"
        declaracaocpd.style.color = "rgb(92, 20, 20)"
        if (contadorcliquescpd === 0) {
            declaracaocpd.style.opacity = 0;
        }

    }
});

//AÇÃO REMOVER MOUSE DO BOTAO ESPAÇO
botaoespaco.addEventListener('mouseleave', () => {
    if (botaoespaco.style.opacity !== "0") {
        botaoespaco.style.transform = "skewX(0deg) scale(1.5)";
        botaoReset.style.transform = "translate(0px, 10vh)"
        botaoespaco.style.backgroundColor = "rgb(224, 169, 255)"
        declaracaoesp.style.color = "rgb(69, 3, 75)";
        fundo.style.backgroundColor = "rgb(69, 3, 75)";
        fundcont.style.backgroundColor = "rgb(69, 3, 75)";
        if (contadorcliquesesp === 0) {
            declaracaoesp.style.opacity = 0;
        }
    }
});

//AÇÃO REMOVER MOUSE DO BOTAO LINDO
botaolindo.addEventListener('mouseleave', () => {
    if (botaolindo.style.opacity !== "0") {
        botaolindo.style.transform = "skewX(0deg) scale(1.5)";
        botaoReset.style.transform = "translate(0px, 10vh)"
        botaolindo.style.backgroundColor = "rgb(255, 243, 191)"
        declaracaoldo.style.color = "rgb(65, 29, 5)";
        fundo.style.backgroundColor = "rgb(65, 29, 5)";
        fundcont.style.backgroundColor = "rgb(65, 29, 5)";
        if (contadorcliquesldo === 0) {
            declaracaoldo.style.opacity = 0;
        }
    }
});

//AÇÃO REMOVER MOUSE DO BOTAO YASMIN
botaoyas.addEventListener('mouseleave', () => {
    if (botaoyas.style.opacity !== "0") {
        botaoyas.style.transform = "skewX(0deg) scale(1.5)";
        botaoReset.style.transform = "translate(0px, 10vh)"
        botaoyas.style.backgroundColor = "rgb(255, 191, 191)"
        fundo.style.backgroundColor = "rgb(116, 6, 33)";
        fundcont.style.backgroundColor = "rgb(116, 6, 33)";
    }
});

//AÇÃO CLICK BOTAO CUPIDO
botaocupido.addEventListener('click', (e) => {
    e.stopPropagation(); // Impede o clique de afetar outros elementos

    contadorcliquescpd++;

    if (contadorcliquescpd === 1) {
        declaracaocpd.style.color = "rgb(211, 175, 175)"
        declaracaocpd.style.opacity = 1;
        declaracaocpd.classList.add('animar-estufartxt');
        setTimeout(() => {
            declaracaocpd.classList.remove('animar-estufartxt');
        }, 600);

        console.log("Cliques do Botao Cupido =", (contadorcliquescpd));

    }

    if (contadorcliquescpd === 2) {
        ContadorReset = 0;
        botaocupido.style.transform = "translate(70vh, -70vh) skewX(-30deg) scale(0.1)";
        botaoespaco.style.opacity = 1;
        fundo.style.backgroundColor = "rgb(56, 0, 61)";
        fundcont.style.backgroundColor = "rgb(56, 0, 61)";
        botaoReset.style.color = "rgb(56, 0, 61)";
        botaoReset.style.backgroundColor = "#e0a9ff";
        botaocupido.style.opacity = 0;
        botaocupido.style.pointerEvents = "none"; // Desativa o mouse enquanto ele sumiu

        console.log("Cliques do Botao Cupido =", (contadorcliquescpd), " ContadorReset =", (ContadorReset));

        botaoReset.style.transform = "translate(0px, 0px)"

        botaoespaco.classList.add('animar-estufarcard');
        setTimeout(() => {
            botaoespaco.classList.remove('animar-estufarcard');
        }, 600);
        if (contadorcliquescpd === 2) {
            contadorcliquescpd = 0;
            console.log("Cliques do Botão Cupido resetados =", (contadorcliquescpd));
        }
    }
});


//AÇÃO CLICK BOTAO ESPAÇO
botaoespaco.addEventListener('click', (e) => {
    e.stopPropagation(); // Impede o clique de afetar outros elementos

    contadorcliquesesp++;

    if (contadorcliquesesp === 1) {
        declaracaoesp.style.color = "#e0a9ff"
        declaracaoesp.style.opacity = 1;
        declaracaoesp.classList.add('animar-estufartxt');
        setTimeout(() => {
            declaracaoesp.classList.remove('animar-estufartxt');
        }, 600);

        console.log("Cliques do Botao Espaço =", (contadorcliquesesp));

    }

    if (contadorcliquesesp === 2) {
        ContadorReset = 1;
        botaoespaco.style.transform = "translate(70vh, -70vh) skewX(-30deg) scale(0.1)";
        botaolindo.style.opacity = 1;
        
        fundo.style.backgroundColor = "rgb(65, 29, 5)";
        fundcont.style.backgroundColor = "rgb(65, 29, 5)";
        botaoReset.style.color = "rgb(65, 29, 5)";
        botaoReset.style.backgroundColor = "rgb(255, 243, 191)";

        botaoespaco.style.opacity = 0;
        botaoespaco.style.pointerEvents = "none"; // Desativa o mouse enquanto ele sumiu

        console.log("Cliques do Botao Espaço =", (contadorcliquesesp), " ContadorReset =", (ContadorReset));

        botaoReset.style.transform = "translate(0px, 0px)"
        botaolindo.classList.add('animar-estufarcard');
        setTimeout(() => {
            botaolindo.classList.remove('animar-estufarcard');
        }, 600);
    }
    if (contadorcliquesesp === 2) {
            contadorcliquesesp = 0;
            console.log("Cliques do Botão Espaço resetados =", (contadorcliquesesp));
        }
});

//AÇÃO CLICK BOTAO LINDO
botaolindo.addEventListener('click', (e) => {
    e.stopPropagation(); // Impede o clique de afetar outros elementos

    contadorcliquesldo++;

    if (contadorcliquesldo === 1) {
        declaracaoldo.style.color = "rgb(255, 243, 191)"
        declaracaoldo.style.opacity = 1;
        declaracaoldo.classList.add('animar-estufartxt');
        setTimeout(() => {
            declaracaoldo.classList.remove('animar-estufartxt');
        }, 600);
        LINDO.style.opacity = 1;
        document.getElementById("gap").style.width = "0px";
        document.getElementById("palavra").classList.add("ativo");
        console.log("Cliques do Botao Lindo =", (contadorcliquesldo));

    }
    if (contadorcliquesldo === 2) {
        ContadorReset = 2;
        botaolindo.style.transform = "translate(70vh, -70vh) skewX(-30deg) scale(0.1)";
        botaoyas.style.opacity = 1;
        yas.classList.toggle('ativo');
        botaolindo.style.opacity = 0;
        botaolindo.style.pointerEvents = "none"; // Desativa o mouse enquanto ele sumiu

        console.log("Cliques do Botao Lindo =", (contadorcliquesldo), " ContadorReset =", (ContadorReset));

        botaoReset.style.transform = "translate(0px, 0px)"
        botaoyas.classList.add('animar-estufarcard');
        setTimeout(() => {
            botaolindo.classList.remove('animar-estufarcard');
        }, 600);

        fundo.style.backgroundColor = "rgb(116, 6, 33)";
        fundcont.style.backgroundColor = "rgb(116, 6, 33)";
        botaoReset.style.color = "rgb(116, 6, 33)";
        botaoReset.style.backgroundColor = "rgb(255, 191, 191)";

    }
    if (contadorcliquesldo === 2) {
        contadorcliquesldo = 0;
        console.log("Cliques do Botão Lindo resetados =", (contadorcliquesldo));
    }

});

//AÇÃO CLICK DO BOTAO YASMIN
botaoyas.addEventListener('click', (e) => {
    e.stopPropagation(); // Impede o clique de afetar outros elementos

    contadorcliquesyas++;

    if (contadorcliquesyas == 1) {
        ContadorReset = 3;
        botaoyas.style.opacity = 0;
        botaoyas.style.pointerEvents = "none";
        botaoReset.style.transform = "translate(0px, -55vh)";
        declaracaocmp.style.opacity = 1;
        botaoyas.style.transform = "translate(70vh, -70vh) skewX(-30deg) scale(0.1)";
        console.log("Cliques do Botao Yasmin =", (contadorcliquesyas), " ContadorReset =", (ContadorReset));
        
    }
    if (contadorcliquesyas == 1) {
        contadorcliquesyas = 0;
        console.log("Cliques do Botão Yasmin resetados =", (contadorcliquesyas));
    }
});




botaoReset.addEventListener('click', () => {
    //reseta o contador de cliques
    contadorcliquescpd = 0;
    contadorcliquesesp = 0;
    contadorcliquesldo = 0;
    contadorcliquesyas = 0;
    console.log("cliquescpd , esp e contadorcliquesldo foram resetados");
    if (ContadorReset <= 0) {
        ContadorReset = 0;
        fundo.style.backgroundColor = "rgb(92, 20, 20)";
        fundcont.style.backgroundColor = "rgb(92, 20, 20)";
        // 1. Reseta a posição física
        botaocupido.style.transform = "translate(0, 0) skewX(0deg) scale(1)";
        botaoespaco.style.transform = "translate(0, 0) skewX(0deg) scale(1)";
        
        // 2. Faz aparecer de novo
        botaocupido.style.opacity = 1;
        declaracaocpd.style.opacity = 0;
        botaoespaco.style.opacity = 0;
        
        // 3. CORREÇÃO CRÍTICA: Aqui deve ser 'auto' para o mouse voltar a funcionar!
        botaocupido.style.pointerEvents = "auto"; 
        
        // 4. Reseta a cor original
        botaoReset.style.transform = "translate(0vh, 0vh)"

        botaocupido.style.backgroundColor = "rgb(211, 175, 175)"
        declaracaocpd.style.color = "rgb(92, 20, 20)"
        
        botaoReset.style.color = "rgb(92, 20, 20)";
        botaoReset.style.backgroundColor = "rgb(211, 175, 175)";

        console.log("O botão foi resgatado!");
    }
    
    if (ContadorReset == 1){
        // 1. Reseta a posição física
        botaoespaco.style.transform = "translate(0, 0) skewX(0deg) scale(1)";
        botaolindo.style.transform = "translate(0, 0) skewX(0deg) scale(1)";
        botaoespaco.style.opacity = 1;
        declaracaoesp.style.opacity = 0; 
        botaolindo.style.opacity = 0;
        LINDO.style.opacity = 0;
        fundo.style.backgroundColor = "rgb(56, 0, 61)";
        fundcont.style.backgroundColor = "rgb(56, 0, 61)";
        botaoReset.style.color = "rgb(56, 0, 61)";
        botaoReset.style.backgroundColor = "#e0a9ff";
    
        botaoespaco.style.pointerEvents = "auto"; 
        botaoReset.style.transform = "translate(0vh, 0vh)"

        botaoespaco.style.backgroundColor = "#e0a9ff"
        declaracaoesp.style.color = "rgb(56, 0, 61)"
        
        console.log("O botão foi resgatado!");
        ContadorReset = 0;
    }

    if (ContadorReset == 2){
        // 1. Reseta a posição física
        botaolindo.style.transform = "translate(0, 0) skewX(0deg) scale(1)";
        botaolindo.style.opacity = 1;
        declaracaoldo.style.opacity = 0;
        LINDO.style.opacity = 0;
        botaoyas.style.opacity = 0;
        botaoyas.style.transform = "translate(0vh, 0vh) skewX(0deg) scale(1)";
        yas.classList.toggle('ativo');
        fundo.style.backgroundColor = "rgb(65, 29, 5)";
        fundcont.style.backgroundColor = "rgb(65, 29, 5)";
        botaoReset.style.color = "rgb(65, 29, 5)";
        botaoReset.style.backgroundColor = "rgb(255, 243, 191)";
        botaolindo.style.pointerEvents = "auto"; 
        botaoReset.style.transform = "translate(0vh, 0vh)"

        botaolindo.style.backgroundColor = "rgb(255, 243, 191)"
        declaracaoldo.style.color = "rgb(65, 29, 5)"

        
        console.log("O botão foi resgatado!");
        ContadorReset = 1;
    }
    
    if (ContadorReset == 3) {
        // 1. Reseta a posição física
        botaoyas.style.transform = "translate(0vh, 0vh) skewX(0deg) scale(1)";
        botaoReset.style.transform = "translate(0vh, 0vh)";
        botaoyas.style.pointerEvents = "auto";
        botaoyas.style.opacity = 1;
        declaracaocmp.style.opacity = 0;
        ContadorReset = 2;
    }

});


