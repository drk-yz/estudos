export class Veiculo {
    #estadosDisponiveis = ["disponivel", "em entrega", "em manutenção"]
    _placa
    _capacidadeKg
    _modelo
    _estado

    constructor(placa, modelo, capacidadeKg, estado){
        this.placa = placa
        this.modelo = modelo
        this.capacidadeKg = capacidadeKg
        this.estado = estado
    }

    get placa(){
        return this._placa
    }

    set placa(valor){
        if(valor.trim() === ""){
            console.log("Erro: valor de placa invalido")
            return this._placa = "Tentar novamente"
        }
        return this._placa = valor
    }

    get modelo(){
        return this._modelo
    }

    set modelo(valor){ 
        if(valor.trim() === ""){
            console.log("Erro: valor de modelo invalido")
            return this._modelo = "Tentar novamente"
        }
        return this._modelo = valor
    }

    get capacidadeKg(){
        return this._capacidadeKg
    }

    set capacidadeKg(valor){
        if(isNaN(valor) || valor <= 0){
            console.log("Erro: valor de capacidadeKg invalido")
            return this._capacidadeKg = "Tentar novamente"
        }
        return this._capacidadeKg = valor
    }

    get estado(){
        return this._estado
    }

    set estado(valor){
        if(!this.#estadosDisponiveis.includes(valor)){
            console.log("Erro: estado invalido")
            return this._estado = "Tentar novamente"
        }
        return this._estado = valor
    }

    mostrarDados(){
        console.log("\n--- Veículo ---")
        console.log(`Placa: ${this._placa}`)
        console.log(`Modelo: ${this._modelo}`)
        console.log(`Capacidade: ${this._capacidadeKg} kg`)
        console.log(`Estado: ${this._estado}`)
    }
}