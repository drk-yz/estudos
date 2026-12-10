class Produto {
    constructor(nome, preco, estoque){
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    mostrarDados() {
        console.log(`${this.nome} | R$ ${this.preco} | ${this.estoque} unidade(s)`)
    }
}

const produto1 = new Produto("arroz",6,30)
produto1.mostrarDados()