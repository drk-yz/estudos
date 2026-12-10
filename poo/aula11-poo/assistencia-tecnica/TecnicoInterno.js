import { Tecnico } from "./Tecnico.js";

export class TecnicoInterno extends Tecnico{
    #valorHora
    #horasTrabalhadas

    constructor(matricula, nome, especialidade, valorHora, horasTrabalhadas){
        super(matricula, nome, especialidade)
        this.valorHora = valorHora
        this.horasTrabalhadas = horasTrabalhadas
    }

    get valorHora(){
        return this.#valorHora
    }

    set valorHora(valor){
        if(typeof valor != "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Valor por hora inválido")
            return this.#valorHora = 0
        }
        return this.#valorHora = valor
    }

    get horasTrabalhadas(){
        return this.#horasTrabalhadas
    }

    set horasTrabalhadas(valor){
        if(typeof valor != "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Valor de horas trabalhadas inválido")
            return this.#horasTrabalhadas = 0
        }
        return this.#horasTrabalhadas = valor
    }

    alterarValorHora(valor){
        console.log("\n\n--- Alterando valor por hora ---")
        this.valorHora = valor
        if(this.valorHora !== valor){
            console.log("Tentar novamente")
            return false
        }
        console.log("Alterado: R$" + this.valorHora + "/h")
        console.log("Valor alterado com sucesso.")
        return true
    }

    alterarHorasTrabalhadas(valor){
        console.log("\n\n--- Alterando horas trabalhadas ---")
        this.horasTrabalhadas = valor
        if(this.horasTrabalhadas !== valor){
            console.log("Tentar novamente")
            return false
        }
        console.log("Alterado: " + this.horasTrabalhadas + "h")
        console.log("Valor alterado com sucesso.")
        return true
    }    

    calcularCustoServico(){
        return this.valorHora * this.horasTrabalhadas
    }

    mostrarDados(){
        let total = this.calcularCustoServico()

        console.log("\n--- Tecnico Interno ---")
        super.mostrarDados()
        console.log(`Valor por hora: R$${this.valorHora}/h`)
        console.log(`Horas trabalhadas: ${this.horasTrabalhadas}h`)
        console.log(`Valor total: R$${total}`)
        if(total === 0 ){
            total = "OBS: Horas trabalhadas ou valor por hora são valores invalidos, trocar e tentar novamente"
            console.log(total)
        }        
    }
}



// let t = new TecnicoInterno(123, "Derick", "TI", 20, 40)

// t.mostrarDados()

// t.alterarHorasTrabalhadas(44)

// t.alterarValorHora(40)

// t.mostrarDados()