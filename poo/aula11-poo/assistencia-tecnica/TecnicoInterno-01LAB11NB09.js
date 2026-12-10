import { Tecnico } from "./Tecnico.js";

export class TecnicoInterno extends Tecnico{
    #valorHora
    #horasTrabalhadas

    constructor(matricula, nome, especialidade, valorHora, horasTrabalhadas){
        super(matricula, nome, especialidade),
        this.valorHora = valorHora,
        this.horasTrabalhadas = horasTrabalhadas
    }

    get valorHora(){
        return this.#valorHora
    }

    set valorHora(valor){
        if(typeof valor !== "number" || valor < 0){
            return this.#valorHora = "Erro: Valor invalido, insira novamente\n"
        }
        return this.#valorHora = valor
    }

    get horasTrabalhadas(){
        return this.#horasTrabalhadas
    }

    set horasTrabalhadas(valor){
        if(typeof valor !== "number" || valor < 0){
            return this.#horasTrabalhadas = "Erro: Valor invalido, insira novamente\n"
        }
        return this.#horasTrabalhadas = valor
    }

    calcularCustoServico(){
        return this.valorHora * this.horasTrabalhadas
    }

    mostrarDados(){
        console.log("\n--- Tecnico Interno ---")
        super.mostrarDados()
        console.log(`Valor por hora: R$${this.valorHora}`)
        console.log(`Horas trabalhadas: ${this.horasTrabalhadas}`)
        console.log(`Valor total: R$${this.calcularCustoServico()}`)
    }
}

// let d = new TecnicoInterno(123,"Derick","Dev", 123, 12)
// d.mostrarDados()