import { Vendedor } from "./Vendedor.js"
import { Administrativo } from "./Administrativo.js"
import { Desenvolvedor } from "./Desenvolvedor.js"
import { SuporteTecnico } from "./SuporteTecnico.js"

let funcionarios = [
    new Vendedor(1, "Carlos Silva", 2000, 15000),
    new Vendedor(2, "Mariana Santos", 2500, 20000),

    new Administrativo(3, "Pedro Oliveira", 3000, 800),

    new Desenvolvedor(4, "Ana Costa", 4500, "JavaScript", 1000),
    new Desenvolvedor(5, "Lucas Souza", 5000, "Python", 1500),

    new SuporteTecnico(6, "João Pedro", 2000, 15, 50),
    new SuporteTecnico(7, "Marcos Silva", 2500, 20, 40),
]

for(const funcionario of funcionarios){
    funcionario.mostrarDados()
}

