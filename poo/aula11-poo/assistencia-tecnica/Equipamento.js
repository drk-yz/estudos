export class Equipamento{
    #estado
    _descricao = " "

    #intervencoes = []
    estadosDisponiveis = ["Em manutenção", "Aguardando manutenção", "Concluído"]

    constructor(patrimonio, descricao, fabricante, estado){
        this.patrimonio = patrimonio
        this.descricao = descricao
        this.fabricante = fabricante
        this.estado = estado
    }

    get estado(){
        return this.#estado
    }

    set estado(estado){
        if(!this.estadosDisponiveis.includes(estado)){
            console.log("Erro: Estado não valido")
            return this.#estado = "Estado não válido, tentar novamente"
        }
        return this.#estado = estado
    }

    get descricao(){
        return this._descricao
    }

    set descricao(valor){
        if(typeof valor !== "string"){
            console.log("Erro: descrição não valida")
            return this._descricao = " "
        }
        return this._descricao = valor
    }

    consultarIntervencoes(){
        console.log(`\n\n--- Consultando intervenções do equipamento ${this.descricao} ---`)
        console.log(`Quantidade de intervenções: ${this.#intervencoes.length}`)
        for(const intervencao of this.#intervencoes){
            console.log(`- ${intervencao}`)
        }
    }

    registrarIntervencao(estado){
        console.log(`- Registrando intervenção do equipamento`)
        this.#intervencoes.push(`${this.#intervencoes.length + 1}ª intervenção: ${estado}`)
        console.log(`Intervenção registrada:  ${this.#intervencoes[this.#intervencoes.length - 1]}`)
    }

    alterarEstado(estado){
        console.log(`\n\n--- Alterando estado do equipamento ${this.descricao} ---`)
        this.estado = estado
        if(this.estado !== estado){
            console.log("Tentar novamente")
            return false
        }
        this.registrarIntervencao(estado)
        console.log(`Estado alterado para: ${this.estado}`)
        return true
    }

    mostrarDados(){
        console.log("\n--- Dados do Equipamento ---")
        console.log(`Patrimonio: ${this.patrimonio}`)
        console.log(`Descrição: ${this.descricao}`)
        console.log(`Fabricante: ${this.fabricante}`)
        console.log(`Estado: ${this.estado}`)
    }


}



// let teste = new Equipamento(123, "Computador", "Dell", "Em manutenção")
// teste.mostrarDados()
// teste.alterarEstado("Aguardando manutenção")
// teste.alterarEstado("asdasd")
// teste.consultarIntervencoes()
// teste.alterarEstado("Concluído")
// teste.consultarIntervencoes()   
// teste.mostrarDados()