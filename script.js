// Objeto contendo os dados das abas informativas
const informaçõesAbas = {
    drones: {
        titulo: "Drones & Inteligência Artificial",
        texto: "Mapeamento térmico e análise de solo em tempo real, aplicando insumos apenas onde é estritamente necessário e evitando desperdícios e contaminações desnecessárias."
    },
    Agrofloresta: {
        titulo: "Sistemas Agroflorestais",
        texto: "Consorciação de culturas agrícolas com espécies florestais. Ajuda a recuperar o solo naturalmente, retém água e cria barreiras ecológicas contra pragas."
    },
    bioinsumos: {
        titulo: "Bioinsumos e Defensivos Naturais",
        texto: "Uso de microrganismos e matéria orgânica viva para nutrir as plantas e combater pragas, reduzindo a dependência de produtos químicos sintéticos pesados."
    }
};

// Função para alternar o conteúdo e as classes ativas das abas
function mudarAba(chaveAba) {
    // 1. Atualiza o conteúdo do box de texto
    const containerConteudo = document.getElementById('tab-content');
    containerConteudo.innerHTML = `
        <h3>${informaçõesAbas[chaveAba].titulo}</h3>
        <p>${informaçõesAbas[chaveAba].texto}</p>
    `;

    // 2. Gerencia a classe 'active' nos botões para dar feedback visual
    const botoes = document.querySelectorAll('.tab-btn');
    botoes.forEach(botao => {
        botao.classList.remove('active');
    });

    // Adiciona a classe ativa ao botão que disparou o evento atual
    event.currentTarget.classList.add('active');
}