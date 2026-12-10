export class Tecnico {
    _especialidade
    _nome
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
            console.log("Erro: nome não valido")
            return this._nome = " "
        }

        return this._nome = valor
    }

    get especialidade(){
        return this._especialidade
    }

    set especialidade(valor){
        if(typeof valor !== "string"){
            console.log("Erro: especialidade não valida")
            return this._especialidade = " "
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



// let d = new Tecnico(123, "Derick" , "TI")
// console.log(d)