export class Motorista {
    _nome
    _categoria
    constructor(matricula, nome, categoria, telefone){
        this.matricula = matricula
        this.nome = nome
        this.categoria = categoria
        this.telefone = telefone
    }
    
    get nome(){
        return this._nome
    }

    set nome(valor){
        if(typeof valor != "string"){
            console.log("Erro: Nome inválido")
            return this._nome = "Nome inválido, tentar novamente"
        }
        return this._nome = valor
    }

    get categoria(){
        return this._categoria
    }

    set categoria(valor){
        if(typeof valor != "string"){
            console.log("Erro: Categoria inválida")
            return this._categoria = "Categoria inválida, tentar novamente"
        }
        return this._categoria = valor
    }    

    calcularPagamento(){ }

    mostrarDados(){
        console.log(`Matricula: ${this.matricula}`)
        console.log(`Nome: ${this.nome}`)
        console.log(`Categoria: ${this.categoria}`)
        console.log(`Telefone: ${this.telefone}`)
    }
}