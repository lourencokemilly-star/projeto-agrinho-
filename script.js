// Dicionário com as dicas de preservação ambiental
const dicas = {
    arvore: "🌱 Dica sobre Árvores: Participe de plantios comunitários na sua escola ou bairro e evite o uso desnecessário de papel para proteger as florestas!",
    flor: "🐝 Dica sobre Flores: Cultive plantas nativas em casa para ajudar os polinizadores locais (como abelhas e borboletas) e evite o uso de pesticidas.",
    lixo: "♻️ Dica sobre Lixo: Separe o lixo orgânico do reciclável. Pratique a compostagem e reduza ao máximo o uso de plásticos descartáveis.",
    oceano: "🐠 Dica sobre Oceanos: Nunca descarte lixo nas praias ou rios. Lembre-se de que a maioria dos resíduos jogados nas ruas acaba chegando ao mar."
};

// Função para abrir o painel com a dica correspondente
function mostrarDica(categoria) {
    const painel = document.getElementById('painel-dica');
    const texto = document.getElementById('texto-dica');
    
    // Define o texto baseado na categoria clicada
    texto.innerText = dicas[categoria];
    
    // Remove a classe que esconde o painel
    painel.classList.remove('escondido');
}

// Função para fechar o painel de dicas
function fecharPainel() {
    const painel = document.getElementById('painel-dica');
    painel.classList.add('escondido');
}

// Fecha o painel se o usuário clicar fora da caixa branca
window.onclick = function(event) {
    const painel = document.getElementById('painel-dica');
    if (event.target == painel) {
        fecharPainel();
    }
}
