import { Veiculo } from "./Veiculo.js"
import { Motorista } from "./Motorista.js"

export class Entrega {
    #estadosDisponiveis = ["pendente", "em andamento", "concluida"]
    _codigo
    _destinatario
    _endereco
    _pesoCarga
    _motorista
    _veiculo
    _status = "pendente"

    constructor(codigo, destinatario, endereco, pesoCarga, motorista, veiculo) {
        this.codigo = codigo
        this.destinatario = destinatario
        this.endereco = endereco
        this.pesoCarga = pesoCarga
        this.motorista = motorista
        this.veiculo = veiculo
    }

    get codigo() {
        return this._codigo
    }

    set codigo(valor) {
        if (valor.trim() === "") {
            console.log("Erro: valor de codigo invalido")
            return this._codigo = "Tentar novamente"
        }
        return this._codigo = valor
    }

    get destinatario() {
        return this._destinatario
    }

    set destinatario(valor) {
        if (valor.trim() === "") {
            console.log("Erro: valor de destinatario invalido")
            return this._destinatario = "Tentar novamente"
        }
        return this._destinatario = valor
    }

    get endereco() {
        return this._endereco
    }

    set endereco(valor) {
        if (valor.trim() === "") {
            console.log("Erro: valor de endereco invalido")
            return this._endereco = "Tentar novamente"
        }
        return this._endereco = valor
    }

    get pesoCarga() {
        return this._pesoCarga
    }

    set pesoCarga(valor) {
        if (isNaN(valor) || valor <= 0) {
            console.log("Erro: valor de pesoCarga invalido")
            return this._pesoCarga = "Tentar novamente"
        }
        return this._pesoCarga = valor
    }

    get motorista() {
        return this._motorista
    }

    set motorista(valor) {
        if (!(valor instanceof Motorista)) {
            console.log("Erro: valor de motorista invalido")
            return this._motorista = "Tentar novamente"
        }
        return this._motorista = valor
    }

    get veiculo() {
        return this._veiculo
    }

    set veiculo(valor) {
        if (!(valor instanceof Veiculo)) {
            console.log("Erro: valor de veiculo invalido")
            return this._veiculo = "Tentar novamente"
        }
        return this._veiculo = valor
    }

    get status() {
        return this._status
    }

    set status(valor) {
        if (!this.#estadosDisponiveis.includes(valor)) {
            console.log("Erro: valor de status invalido")
            return this._status = "Tentar novamente"
        }
        return this._status = valor
    }

    iniciarEntrega() {
        if (this._status !== "pendente" ||) {
            console.log("Erro: entrega não pode ser iniciada")
            return
        }
        this._status = "em andamento"
        this.veiculo.estado = "em entrega"
    }

    concluirEntrega() {
        if (this._status !== "em andamento") {
            console.log("Erro: entrega não pode ser concluida")
            return
        }
        this._status = "concluida"
        this.veiculo.estado = "disponivel"
    }

    calcularCusto() {
        return this.motorista.calcularPagamento()
    }

    mostrarDados() {
        console.log("\n--- Entrega ---")
        console.log(`Código: ${this._codigo}`)
        console.log(`Destinatário: ${this._destinatario}`)
        console.log(`Endereço: ${this._endereco}`)
        console.log(`Peso da Carga: ${this._pesoCarga}`)
        console.log(`Motorista: ${this._motorista}`)
        console.log(`Veículo: ${this._veiculo}`)
        console.log(`Status: ${this._status}`)
    }
}