import { ordensServico } from "./ordensServico.js"

export class OrdemServico{
    _numero
    _equipamento
    _tecnico
    _descricaoProblema
    _status

    statusDisponiveis = ["Aguardando", "Em manutenção", "Concluído"]

    constructor(numero, equipamento, tecnico, descricaoProblema, status){
        this.numero = numero
        this.equipamento = equipamento
        this.tecnico = tecnico
        this.descricaoProblema = descricaoProblema
        this.status = status
    }

    get numero(){
        return this._numero
    }

    set numero(valor){
        if(typeof valor !== "number" || valor < 0 || Number.isNaN(valor)){
            console.log("Erro: Número da ordem de serviço inválido")
            return this._numero = 0
        }
        return this._numero = valor
    }

    get equipamento(){
        return this._equipamento
    }

    set equipamento(valor){
        if(typeof valor !== "object"){             
            console.log("Erro: Equipamento inválido")
            return this._equipamento = " "
        }
        const equipamentoOcupado = ordensServico.some(os =>
            os !== this &&
            os.equipamento === valor &&
            os.status !== "Concluído"
        )
        if (equipamentoOcupado) {
            console.log("Erro: Equipamento já está em uso")
            return this._equipamento = " "
        }   
        return this._equipamento = valor
    }

    get tecnico(){
        return this._tecnico
    }

    set tecnico(tecnico){
        if(typeof tecnico !== "object"){
            console.log("Erro: Técnico inválido")
            return this._tecnico = " "
        }
        return this._tecnico = tecnico
    }

    get descricaoProblema(){
        return this._descricaoProblema
    }

    set descricaoProblema(valor){
        if(typeof valor !== "string"){
            console.log("Erro: Descrição do problema invalida")
            return this._descricaoProblema = " "
        }
        return this._descricaoProblema = valor
    }

    get status(){
        return this._status
    }

    set status(valor){
        if(!this.statusDisponiveis.includes(valor)){
            console.log("Erro: Status não valido")
            return this._status = "Status não válido, tentar novamente"
        }
        return this._status = valor
    }

    iniciarOrdem(){
        if(this.status !== "Aguardando"){
            console.log("Erro: Ordem de serviço já iniciada ou concluída, não é possível iniciar novamente")
            return false
        }
        this.status = "Em manutenção"
        this.equipamento.alterarEstado("Em manutenção")
        return true
    }

    concluirOrdem(){
        if(this.status !== "Em manutenção"){
            console.log("Erro: Ordem de serviço não iniciada ou já concluída, não é possível concluir")
            return false
        }
        this.status = "Concluído"
        this.equipamento.alterarEstado("Concluído")
        return true
    }

    mostrarDados(){
        if(this.equipamento !== null && this.equipamento !== " "){
            console.log("\n================================")
            console.log("--- Ordem de Serviço ---")
            console.log(`Número da ordem: ${this.numero}`)
            console.log(`Descrição do problema: ${this.descricaoProblema}`)
            console.log(`Status: ${this.status}`)
            this.equipamento.mostrarDados()
            this.tecnico.mostrarDados()
            console.log("================================\n")
        }
    }
}