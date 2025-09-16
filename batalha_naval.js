promp = require('prompt-sync')();

let tabuleiro: [],
let naviosAfundados = 0;
let tirosRestantes = 10;
let jogoAtivo = true;
let tirosRestantes = 10;

function criarTabuleiro() {
    const tabuleiro = [];
    for (let i = 0; i < 5; i++) {
        tabuleiro[i] = [];
        for (let j = 0; j < 5; j++) {
            tabuleiro[i][j] = false;
        }
    }
    console.log("Tabuleiro criado!");
}

function posicionarNavios() {
    let naviosPosicionados = 0;
    while (naviosPosicionados < 3) {
        const linha = Math.floor(Math.random() * 5);
        const coluna = Math.floor(Math.random() * 5);
        if (!tabuleiro[linha][coluna]) {
            tabuleiro[linha][coluna] = true;
            naviosPosicionados++;
        }
    }
    console.log("Navios posicionados!");
}

function exibirTabuleiro() {
    console.log("\n Estado Do Tabuleiro:");
    console.log(" 0 1 2 3 4");
    
    for (let i = 0; i < 5; i++) {
        let linha = `${i}  `;
        
        for (let j = 0; j < 5; j++) {
            const jaAtacado = tentativas.find(t => t.linha === i && t.coluna === j);
            
            if (jaAtacado) {
                if (jaAtacado.acertou) {
                    linha += "💥 "; 
                } else {
                    linha += "💧 "; 
                }
            } else {
                linha += "🌊 "; 
            }
        
        
        console.log(linha);
    }
    console.log();
}

function atacar(linha, coluna) {
    if (linha < 0 || linha > 4 || coluna < 0 || coluna > 4) {
        console.log(" ⚠ Coordenadas inválidas! Tente novamente.");
        return false;
    }

    const jaAtacado = tentativas.find(t => t.linha === linha && t.coluna === coluna);
    if (jaAtacado) {
        console.log(" ⚠ Você já atacou essa posição! Tente novamente.");
        return false;
    }

    tirosRestantes--;
    if (tabuleiro[linha][coluna]) {
        naviosAfundados++;
        tentativas.push({ linha, coluna, acertou: true });
        console.log(" 🔥 Acertou!");
        console.log(` 🚢 Navios afundados: ${naviosAfundados}`);
    }
    if (naviosAfundados === 3) {
        console.log(" 🎊 Parabéns! Você afundou todos os navios!");
        jogoAtivo = false;
        return true;
    }
    else {
        tentativas.push({ linha, coluna, acertou: false });
        console.log(" 🌫 Errou!");
    }
    console.log(` 🎯 Tiros restantes: ${tirosRestantes}`);
    return true;
}

function obterCoordenadas() {
   if (jogoAtivo && tirosRestantes > 0 && naviosAfundados < 3) {
    finalizarJogo();
    return;
   }

   console.log("/n + "=" repeat(30));")
   console.log(" 🎮 Sua vez de atacar! ");
   console.log(" 🎯 Tiros restantes: ${tirosRestantes}");
   console.log(" 🚢 Navios afundados: ${naviosAfundados}/3");

   exibirTabuleiro();
   rlquestion(" Digite a linha (0-4): ", (linhaInput) => 
    const linha = parseInt(linhaInput); {

    if (isNaN(linha) || linha < 0 || linha > 4) {
        console.log(" ⚠ Entrada inválida! Tente novamente."); 
        obterCoordenadas();
        return;
    }

    rlquestion(" Digite a coluna (0-4): ", (colunaInput) => {
        const coluna = parseInt(colunaInput);
        if (isNaN(coluna) || coluna < 0 || coluna > 4) {
            console.log(" ⚠ Entrada inválida! Tente novamente.");
            obterCoordenadas();
            return;
        }
        const tiroValido = atacar(linha, coluna);
        if (tiroValido) {
          tirosRestantes--;
        });
        
        setTimeout(() => {
         obterCoordenadas();
        }, 1000);
    });   
        }

        function finalizarJogo() {
            exibirTabuleiro();
            if (naviosAfundados === 3) {
                console.log(" 🎉 Parabéns! Você venceu o jogo!");
            }
            else if (tirosRestantes === 0) {
                console.log(" 💀 Fim de jogo! Você perdeu. Todos os tiros foram usados.");
            }
            console.log("Mapa Completo: Posição dos Navios (💥) e Tentativas (💧)");
            console.log(" 0 1 2 3 4");

            for (let i = 0; i < 5; i++) {
                let linha = `${i}  `;
                for (let j = 0; j < 5; j++) {
                    const jaAtacado = tentativas.find(t => t.linha === i && t.coluna === j);

                    if (tabuleiro[i][j]) {
                        linha += "💥 "; 
                    } else if (jaAtacado) {
                        linha += "💧 "; 
                    } else {
                        linha += "🌊 "; 
                    }
                }
                console.log(linha);
            }
        }
        console.log("Fim do Jogo!");
        rlquestion (" Deseja jogar novamente? (s/n): ", (resposta)) => {
            if (resposta.toLowerCase() === 's') {
                inciarJogo();
            } else {
                console.log(" Obrigado por jogar!");
                rl.close();
            }
        }
        
        function iniciarJogo() {
            limparaTela();

            console.log("Repetir(30, "="));
            console.log(" 🎉 Bem-vindo ao Batalha Naval! 🎉 ");
            console.log("Repetir(30, "="));
            ))

            naviosAfundados = 0;
            tirosRestantes = 10;
            jogoAtivo = true;
            tentativas = [];

            criarTabuleiro();
            posicionarNavios();
            obterCoordenadas();
        }

        {
        settimeout(() => {
            obterCoordenadas();
        } , 1000);
        }
{
        settimeout(() => 
        iniciarJogo());
        } 
    }
    
    


 
