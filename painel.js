// painel.js
import Voo from './Voo.js';

const btn = document.getElementById("btnRegistrar");
const mensagemTela = document.getElementById("avisoSistema");

btn.addEventListener("click", () => {
    // Captura os valores dos inputs no momento do clique
    const cod = document.getElementById("codVoo").value;
    const ori = document.getElementById("origemVoo").value;
    const des = document.getElementById("destinoVoo").value;

    // 💡 TRY: Tenta executar a operação crítica
    try {
        mensagemTela.innerText = "Processando registro...";
        
        // Se as regras do construtor de Voo forem violadas, o erro é lançado aqui
        const novoVoo = new Voo(cod, ori, des);

        // Se chegar aqui, significa que não houve erro no constructor
        mensagemTela.innerText = `✅ Sucesso! Voo ${novoVoo.codigo} de ${novoVoo.origem} para ${novoVoo.destino} registrado.`;
        mensagemTela.style.color = "green";
        console.log("Voo registrado com sucesso:", novoVoo);

    } 
    // 🚑 CATCH: Captura o erro lançado pelo 'throw' dentro da classe
    catch (erro) {
        mensagemTela.innerText = `⚠️ ${erro.message}`;
        mensagemTela.style.color = "red";
        console.error("Falha no Registro:", erro.message);
    } 
    // FINALIZAÇÃO: Limpa campos ou logs independente do resultado
    finally {
        console.log("Operação de registro finalizada.");
    }
});