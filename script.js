// Objeto global para simular os dados da sessão do app
let dadosUsuario = {
    nomeCrianca: "Criança",
    avatarEscolhido: "🧒"
};

// Controla a alternância fluida entre as seções do site
function irParaTela(idDaTela) {
    // Esconde todas as seções retirando a classe ativa
    document.querySelectorAll('.tela').forEach(tela => {
        tela.classList.remove('ativa');
    });
    
    // Ativa a tela desejada
    const novaTela = document.getElementById(idDaTela);
    if (novaTela) {
        novaTela.classList.add('ativa');
    }
}

// Fluxos do Modal de Login (Tela 2)
function abrirModalLogin() {
    document.getElementById('modal-login').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-login').style.display = 'none';
}

// Fecha o modal caso o usuário clique fora dele
window.onclick = function(event) {
    const modal = document.getElementById('modal-login');
    if (event.target === modal) {
        fecharModal();
    }
}

// Coleta dados da Tela 3 e avança para a Tela 4
function salvarCadastro(event) {
    event.preventDefault(); // Impede a página de recarregar
    
    const inputs = event.target.querySelectorAll('input');
    dadosUsuario.nomeCrianca = inputs[0].value; // Guarda o nome digitado
    
    irParaTela('tela-avatar');
}

// Interações da Escolha de Avatar (Tela 4)
function selecionarAvatar(elemento, nomeAvatar) {
    // Remove seleção visual dos outros avatares
    document.querySelectorAll('.avatar-card').forEach(card => {
        card.classList.remove('selecionado');
    });
    // Destaca o avatar clicado
    elemento.classList.add('selecionado');
    // Salva o emoji interno como o avatar escolhido
    dadosUsuario.avatarEscolhido = elemento.innerText;
}

// Confirma escolha do avatar e monta a Tela 5 final
function confirmarAvatar() {
    // Atualiza dinamicamente os dados na tela de Prancha
    document.getElementById('boas-vindas').innerText = `Olá, ${dadosUsuario.nomeCrianca}`;
    document.getElementById('avatar-usuario').innerText = dadosUsuario.avatarEscolhido;
    
    irParaTela('tela-prancha');
}

// Mecanismo de Acessibilidade: Faz a prancha "ecoar" o som falado
function falar(texto) {
    if ('speechSynthesis' in window) {
        // Cancela falas em andamento para não encavalar o som se clicado rápido
        window.speechSynthesis.cancel();
        
        const mensagem = new SpeechSynthesisUtterance(texto);
        mensagem.lang = 'pt-BR'; // Configura a fala para o português do Brasil
        mensagem.rate = 1.1;     // Velocidade ligeiramente ajustada para melhor clareza infantil
        
        window.speechSynthesis.speak(mensagem);
    } else {
        console.warn("Seu navegador não suporta reprodução de voz de forma nativa.");
    }
}
