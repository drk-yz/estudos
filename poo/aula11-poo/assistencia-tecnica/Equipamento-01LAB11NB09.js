export class Equipamento {
    #intervencoes = []
    estadoPermitidos = ["Aguardando manutenção", "Em manutenção", "Concluido"]
    #estado

    constructor(patrimonio, descricao, fabricante, estado){
        this.patrimonio = patrimonio,
        this.descricao = descricao,
        this.fabricante = fabricante,
        this.estado = estado
    }

    get estado(){
        return this.#estado
    }

    set estado(valor){
        if(!this.estadoPermitidos.includes(valor)){
            console.log("Erro: Estado não válido")
            return false
        }
        this.estadoPermitidos.push(valor)
        return this.#estado = valor        
    }

    consultarIntervencoes(){
        console.log(`\nQuantidade de intervenções: ${this.#intervencoes.length}`)
        return this.#intervencoes.length
    }

    mudarEstado(estado){
        return this.estado = estado
    }
}
