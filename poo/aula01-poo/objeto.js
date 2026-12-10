// criar objeto
const aluno ={
    nome: "João",
    idade: 20,
    curso: "Desenvolvimento de Sistemas",

    // o metodo
    alterarIdade(novoValor){
        this.idade = novoValor
    }
};

aluno.alterarIdade()

console.log(aluno)


console.log(aluno.nome)
console.log(aluno.idade)
console.log(aluno.curso)

const json = JSON.stringify(aluno)
console.log(json)