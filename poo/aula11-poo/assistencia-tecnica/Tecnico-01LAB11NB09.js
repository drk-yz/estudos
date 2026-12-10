export class Tecnico {
    _nome
    _especialidade

    constructor(matricula, nome, especialidade){
        this.matricula = matricula,
        this.nome = nome,
        this.especialidade = especialidade
    }

    get nome(){
        return this._nome
    }

    set nome(valor){
        if(typeof valor !== "string"){
            console.log("Erro: nome não valido\n")
            return this._nome = "Nome não valido, tentar novamente"
        }
        return this._nome = valor
    }

    get especialidade(){
        return this._especialidade
    }

    set especialidade(valor){
        if(typeof valor !== "string"){
            console.log("Erro: especialidade não valida\n")
            return this._especialidade = "Especialidade não valida, tentar novamente"
        }
        return this._especialidade = valor
    }

    calcularCustoServico(){

    }
    
    mostrarDados(){
        console.log(`Matricula: ${this.matricula}`)
        console.log(`Nome: ${this.nome}`)
        console.log(`Especialidade: ${this.especialidade}`)
    }
}