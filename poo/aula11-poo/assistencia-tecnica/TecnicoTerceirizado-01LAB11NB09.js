import { Tecnico } from "./Tecnico.js";

export class TecnicoTerceirizado extends Tecnico{
    #valorContrato
    #taxaAdicional

    constructor(matricula, nome, especialidade, valorContrato, taxaAdicional){
        super(matricula, nome, especialidade),
        this.valorContrato = valorContrato,
        this.taxaAdicional = taxaAdicional
    }

    get valorContrato(){
        return this.#valorContrato
    }

    set valorContrato(valor){
        if(typeof valor !== "number" || valor < 0){
            return this.#valorContrato = "Erro: Valor invalido, insira novamente\n"
        }
        return this.#valorContrato = valor
    }

    get taxaAdicional(){
        return this.#taxaAdicional
    }

    set taxaAdicional(valor){
        if(typeof valor !== "number" || valor < 0){
            return this.#taxaAdicional = "Erro: Valor invalido, insira novamente\n"
        }
        return this.#taxaAdicional = valor
    }

    calcularCustoServico(){
        return this.valorContrato + ((this.taxaAdicional / 100) * this.valorContrato)
    }

    mostrarDados(){
        console.log("\n--- Tecnico Terceirizado ---")
        super.mostrarDados()
        console.log(`Valor do contrato: R$${this.valorContrato}`)
        console.log(`Taxa adicional: ${this.taxaAdicional}% | Valor da taxa: R$${((this.taxaAdicional / 100) * this.valorContrato)}`)
        console.log(`Valor Total: R$${this.calcularCustoServico()}`)
    }
}

// let d = new TecnicoTerceirizado(123, "Derick", "Dev", 1200, 10)
// d.mostrarDados()