// Voo.js
class Voo {
    constructor(codigo, origem, destino) {
        // Validação: Origem e Destino iguais
        if (origem.toLowerCase() === destino.toLowerCase()) {
            throw new Error(`Operação Negada: O voo ${codigo} não pode ter a origem igual ao destino!`);
        }

        // Validação: Código vazio
        if (!codigo || codigo.trim() === "") {
            throw new Error("Erro de Segurança: Todo voo precisa de um código identificador.");
        }

        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
    }
}

// Fase 1: Liberando a saída para outros arquivos
export default Voo;