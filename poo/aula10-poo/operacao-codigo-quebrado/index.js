
import { InstrutorIntegral } from "./InstrutorIntegral.js"; 
import { InstrutorHorista } from "./InstrutorHorista.js"; 
import { InstrutorEspecialista } from "./InstrutorEspecialista.js"; 
import { SuporteTecnico } from "./SuporteTecnico.js"; 
 
const instrutores = [ 
    new InstrutorIntegral("I001", "Mariana", 4000, 500), 
    new InstrutorIntegral("I002", "Roberto", 3500, 300), 
 
    new InstrutorHorista("H001", "Camila", 0, 40, 50), 
    new InstrutorHorista("H002", "Eduardo", 0, 30, 60), 
 
    new InstrutorEspecialista("E001", "Fernanda", 5000, 1200), 
    new InstrutorEspecialista("E002", "Paulo", 4500, 800), 
 
    new SuporteTecnico("S001", "Lucas", 2000, 30, 15), 
    new SuporteTecnico("S002", "Beatriz", 2200, 25, 20) 
]; 

let folhaPagamento = 0; 
 
for (const instrutor of instrutores) { 
    instrutor.mostrarDados(); 
    console.log("-------------------------"); 
 
    folhaPagamento += instrutor.calcularPagamento();
    
}

const maiorPagamento = instrutores.reduce((maior, atual) =>
    atual.calcularPagamento() > maior.calcularPagamento() ? atual : maior
, instrutores[0]);

console.log(`\nQuantidade de instrutores: ${instrutores.length}`)
console.log(`Total da folha: R$${folhaPagamento}`)
console.log(`Salário-base de Mariana: R$${instrutores[0].salarioBase}`)
console.log(`Maior pagamento: R$${maiorPagamento.calcularPagamento()}`)
