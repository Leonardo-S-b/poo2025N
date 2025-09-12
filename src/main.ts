import { Armas } from "./armas";
import { personagem } from "./Personagens";
import prompt from "prompt-sync";

const teclado = prompt();
const p: personagem = new personagem("edécio");
p.classe = "Guerreiro";
p.raca = "morto-vivo";
p.nivel = Math.floor(1 + Math.random() * 99);
p.arma = "Cajado";
p.AtaqueMagico = 12;
p.magias = ["bola de fogo", "raio congelante", "cura"];
p.manaMaxima = 100;
p.manaAtual = p.manaMaxima;
p.vidaMaxima = Math.floor(100 + Math.random() * 100);
p.vidaAtual = p.vidaMaxima;
p.poderAtaque = Math.floor(1 + Math.random() * 10);
p.forca = Math.floor(1 + Math.random() * 10);

const p2: personagem = new personagem("Gladimir");
p2.classe = "Guerreiro";
p2.raca = "humano";
p2.nivel = Math.floor(1 + Math.random() * 99);
p2.arma = "Espada longa";
p2.dano = 15;
p2.manaMaxima = 100;
p2.manaAtual = p2.manaMaxima;
p2.vidaMaxima = Math.floor(100 + Math.random() * 100);
p2.vidaAtual = p2.vidaMaxima;
p2.poderAtaque = Math.floor(1 + Math.random() * 10);
p2.forca = Math.floor(1 + Math.random() * 10);

p2.atacar(p);
const espada = new Armas("espada longa", 15, "duas maos")

p.ataqueMagico(p2, "bola de fogo");
const cajado = new Armas("cajado", 12, "magico" )
const magias = ["bola de fogo", "raio congelante", "cura"]



//menu de opções
while (true) {

    console.log("+------------------- menu------------------+");
    console.log("|1.bola de fogo                            |");
    console.log("|2.raio congelante                         |");
    console.log("|3.mostrar status edecio                   |");
    console.log("|4.mostrar status gladimir                 |");
    console.log("|9.sair                                    |");
    console.log("+------------------------------------------+");
    const escolha: number = +teclado("Escolha uma opção: ");
    if (escolha === 9) {
        break;
    }
    switch (escolha) {
        case 1:
           p.ataqueMagico(p2, "bola de fogo");
            break;
        case 2:
            p.ataqueMagico(p2, "raio congelante");
            break;
       case 3:
            console.table(p);
            
            break;
        case 4:
            console.table(p2);
            break;
            
        
        default:
            console.log("opção invalida");
    }

}



