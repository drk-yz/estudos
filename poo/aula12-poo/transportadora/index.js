
import { MotoristaFixo } from './MotoristaFixo.js';
import { MotoristaAutonomo } from './MotoristaAutonomo.js';
import { Veiculo } from './Veiculo.js';
import { Entrega } from './Entrega.js';

// motorista fixo
const mf1 = new MotoristaFixo("M001", "Roberto", "Fixo", "84999990001", 2500, 35, 2)
const mf2 = new MotoristaFixo("M002", "Juliana", "Fixo", "84999990002", 2800, 40, 2)

// motorista autonomo
const ma1 = new MotoristaAutonomo("M003", "Carlos", "Autônomo", "84999990003", 120, 2, 100)
const ma2 = new MotoristaAutonomo("M004", "Fernanda", "Autônomo", "84999990004", 150, 2, 150)

// veiculos
const v1 = new Veiculo("ABC1D23", "Fiat Fiorino", 650, "disponivel")
const v2 = new Veiculo("DEF4G56", "Mercedes Sprinter", 1500, "disponivel")
const v3 = new Veiculo("GHI7J89", "Volkswagen Delivery", 3000, "disponivel")
const v4 = new Veiculo("JKL0M12", "Renault Master", 1200, "disponivel")

// entrega
const e1 = new Entrega("E001", "Ana Souza", "Rua das Flores, 120", 300, mf1, v1)
const e2 = new Entrega("E002", "Bruno Lima", "Av. Central, 450", 700, mf2, v2)
const e3 = new Entrega("E003", "Carla Mendes", "Rua do Sol, 80", 2000, ma1, v3)
const e4 = new Entrega("E004", "Daniel Alves", "Rua Nova, 210", 1000, ma2, v4)
const e5 = new Entrega("E005", "Eduarda Reis", "Av. Brasil, 300", 200, mf1, v1)
const e6 = new Entrega("E006", "Felipe Rocha", "Rua Sete, 90", 1700, mf2, v2)
const e7 = new Entrega("E007", "Gabriela Costa", "Rua Azul, 55", 500, ma1, v3)
const e8 = new Entrega("E008", "Henrique Melo", "Av. Norte, 700", 400, ma2, v3)

// arrays
const motoristas = [mf1, mf2, ma1, ma2]
const veiculos = [v1, v2, v3, v4]
const entregas = [e1, e2, e3, e4, e5, e6, e7, e8]

// iniciar e concluir entregas
e1.iniciarEntrega()
e1.concluirEntrega()

e2.iniciarEntrega()
e2.concluirEntrega()

e3.iniciarEntrega()
e3.concluirEntrega()

e4.iniciarEntrega()
e4.concluirEntrega()

// tentativas de entrega
let impedidas = 0

if (e6.iniciarEntrega() === false) {
    impedidas++
}

e7.iniciarEntrega()

if (e8.iniciarEntrega() === false) {
    impedidas++
}

// relatorio de entregas
console.log("\n--- Relatório de Entregas ---")

for (const entrega of entregas) {
    entrega.mostrarDados()
    console.log(`Custo operacional: R$ ${entrega.calcularCusto()}`)
}

// relatorio de motoristas
console.log("\n--- Relatório de Motoristas ---")

for (const motorista of motoristas) {
    motorista.mostrarDados()
    console.log(`Quantidade de entregas: ${motorista.quantidadeEntregas}`)
    console.log(`Pagamento calculado: R$ ${motorista.calcularPagamento()}`)
}

// relatorio de veiculos
console.log("\n--- Relatório de Veículos ---")

for (const veiculo of veiculos) {
    veiculo.mostrarDados()
}

// resumo operacional
const concluidas = entregas.filter(e => e.status === "concluida").length
const pendentes = entregas.filter(e => e.status === "pendente").length
const andamento = entregas.filter(e => e.status === "em andamento").length

const pesoTotal = entregas.reduce((total, entrega) => {
    return total + entrega.pesoCarga
}, 0)

const custoFixos = motoristas
    .filter(m => m instanceof MotoristaFixo)
    .reduce((total, m) => total + m.calcularPagamento(), 0)

const custoAutonomos = motoristas
    .filter(m => m instanceof MotoristaAutonomo)
    .reduce((total, m) => total + m.calcularPagamento(), 0)

const maiorCusto = motoristas.reduce((maior, atual) => {
    return atual.calcularPagamento() > maior.calcularPagamento() ? atual : maior
}, motoristas[0])

console.log("\n--- Resumo Operacional ---")
console.log(`Total de entregas: ${entregas.length}`)
console.log(`Entregas concluídas: ${concluidas}`)
console.log(`Entregas pendentes: ${pendentes}`)
console.log(`Entregas em andamento: ${andamento}`)
console.log(`Entregas impedidas: ${impedidas}`)
console.log(`Peso total das cargas: ${pesoTotal} kg`)
console.log(`Custo dos motoristas fixos: R$ ${custoFixos}`)
console.log(`Custo dos motoristas autônomos: R$ ${custoAutonomos}`)
console.log(`Motorista com maior custo: ${maiorCusto.nome}`)
console.log(`Maior custo individual: R$ ${maiorCusto.calcularPagamento()}`)
