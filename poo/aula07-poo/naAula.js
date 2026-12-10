// classe pai
class Funcionario {
    constructor(nome,salario){
        this.nome = nome,
        this.salario = salario
    }

    mostrarDados(){ // metodo seco seco puto
        console.log("Nome: " + this.nome)
        console.log("Salário: " + this.salario)
    }
}

//classe filha
class Vendedor extends Funcionario {
    constructor(nome,salario,comissao){
        super(nome,salario) //super para apontar pra a outra classe
        this.comissao = comissao
    }

    mostrarDados(){ // metodo sobreescrito agora, isso já é polimorfismo 
        console.log("Nome: " + this.nome)
        console.log("Salário: " + this.salario)
        console.log("Comissão: " + this.comissao)
    }    // tambem pode usar super no metodo

    //    ↓↓↓↓↓↓ 
    // mostrarDados(){
    //     super.mostrarDados()
    //     console.log("Comissão: " + this.comissao)
    // }    
}

