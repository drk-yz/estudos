import { TecnicoInterno } from './TecnicoInterno.js';
import { TecnicoTerceirizado } from './TecnicoTerceirizado.js';
import { Equipamento } from './Equipamento.js';
import { OrdemServico } from './OrdemServico.js';
import { ordensServico } from './ordensServico.js';

// tecnico interno
const ti1 = new TecnicoInterno(1, "Ana", "Notebook", 80, 3)
const ti2 = new TecnicoInterno(2, "Bruno", "Impressoras", 70, 2)

//  tecnico terceirizado
const tt1 = new TecnicoTerceirizado(3, "Carla", "Smartphone", 250, 16)
const tt2 = new TecnicoTerceirizado(4, "Diego", "Redes", 400, 15)

// equipamentos
const e1 = new Equipamento("EQ001", "Notebook corporativo", "Dell", "Aguardando manutenção")
const e2 = new Equipamento("EQ002", "Impressora laser", "HP", "Em manutenção")
const e3 = new Equipamento("EQ003", "Smartphone empresarial", "Samsung", "Aguardando manutenção")
const e4 = new Equipamento("EQ004", "Roteador de rede", "TP-Link", "Concluído")

// ordem de serviço
const os1 = new OrdemServico(1, e1, ti1, "Tela quebrada", "Aguardando")
ordensServico.push(os1)

const os2 = new OrdemServico(2, e2, tt1, "Imprime com listras", "Em manutenção")
ordensServico.push(os2)

const os3 = new OrdemServico(3, e3, ti2, "Não liga", "Aguardando")
ordensServico.push(os3)

const os4 = new OrdemServico(4, e4, tt2, "Problema de conexão", "Concluído")
ordensServico.push(os4)

// repetido
const os5 = new OrdemServico(5, e1, ti1, "Bateria não carrega", "Aguardando")
ordensServico.push(os5)

const os6 = new OrdemServico(6, e2, tt1, "Erro de impressão", "Em manutenção")
ordensServico.push(os6)




for (const ordem of ordensServico) {
    ordem.mostrarDados()
}




