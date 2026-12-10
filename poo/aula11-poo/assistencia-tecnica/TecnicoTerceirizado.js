import { Tecnico } from "./Tecnico.js";

export class TecnicoTerceirizado extends Tecnico {
    #valorContrato
    #taxaAdicional

    constructor(matricula, nome, especialidade, valorContrato, taxaAdicional){
        super(matricula, nome, especialidade)
        this.valorContrato = valorContrato
        this.taxaAdicional = taxaAdicional
    }

    get valorContrato(){
        return this.#valorContrato
    }

    set valorContrato(valor){
        if(typeof valor != "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Valor de contrato inválido")
            return this.#valorContrato = 0
        }
        return this.#valorContrato = valor
    }

    get taxaAdicional(){
        return this.#taxaAdicional
    }

    set taxaAdicional(valor){
        if(typeof valor != "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Taxa adicional inválido")
            return this.#taxaAdicional = 0
        }
        return this.#taxaAdicional = valor        
    }

    alterarValorContrato(valor){
        console.log("\n\n--- Alterando valor do contrato ---")
        this.valorContrato = valor
        if(this.valorContrato !== valor){
            console.log("Tentar novamente")
            return false
        }
        console.log("Alterado: R$" + this.valorContrato)
        console.log("Valor alterado com sucesso.")
        return true
    }

    alteraTaxaAdicional(valor){
        console.log("\n\n--- Alterando taxa adicional ---")
        this.taxaAdicional = valor
        if(this.taxaAdicional !== valor){
            console.log("Tentar novamente")
            return false
        }
        console.log("Alterado: " + this.taxaAdicional + "%")
        console.log("Valor alterado com sucesso.")
        return true
    }

    calcularCustoServico(){
        return this.valorContrato + ((this.taxaAdicional / 100) * this.valorContrato)
    }

    mostrarDados(){
        let total = this.calcularCustoServico()

        console.log("\n--- Tecnico Terceirizado---")
        super.mostrarDados()
        console.log(`Valor de contrato: R$${this.valorContrato}` )
        console.log(`Taxa adicional: ${this.taxaAdicional}%`)
        console.log(`Valor total: R$${(total)}`)
        if(total === 0 ){
            total = "OBS: Valor de contrato ou taxa adicional são valores invalidos, trocar e tentar novamente"
            console.log(total)
        }            
    }
}



// let t = new TecnicoTerceirizado(123,"Derick", "TI", 1200, 50)

// t.mostrarDados()

// t.alterarValorContrato(1300)
// t.alteraTaxaAdicional(10)

// t.mostrarDados()