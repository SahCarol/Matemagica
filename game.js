// ==================== JOGO MATEMÁGICO ====================
// Versão completa para crianças de 4-5 anos

class MathGame {
    constructor() {
        this.currentScore = 0;
        this.highScore = 0;
        this.correctCount = 0;
        this.currentNum1 = 0;
        this.currentNum2 = 0;
        this.currentAnswer = 0;
        this.isAnswered = false;
        this.consecutiveHits = 0;
        
        this.loadHighScore();
        this.initElements();
        this.initEventListeners();
        this.generateNewQuestion();
        this.updateProgressStars();
    }
    
    // Carregar melhor pontuação do localStorage
    loadHighScore() {
        const saved = localStorage.getItem('mathGameHighScore');
        if (saved && !isNaN(parseInt(saved))) {
            this.highScore = parseInt(saved);
        } else {
            this.highScore = 0;
        }
    }
    
    // Salvar melhor pontuação
    saveHighScore() {
        if (this.currentScore > this.highScore) {
            this.highScore = this.currentScore;
            localStorage.setItem('mathGameHighScore', this.highScore);
            this.showSpecialMessage('🎉 NOVO RECORDE MUNDIAL! 🎉', '🌟');
        }
    }
    
    // Inicializar elementos do DOM
    initElements() {
        this.currentScoreEl = document.getElementById('currentScore');
        this.highScoreEl = document.getElementById('highScore');
        this.correctCountEl = document.getElementById('correctCount');
        this.num1El = document.getElementById('num1');
        this.num2El = document.getElementById('num2');
        this.operatorEl = document.getElementById('operator');
        this.feedbackMessage = document.getElementById('feedbackMessage');
        this.optionsGrid = document.getElementById('optionsGrid');
        this.countersDiv = document.getElementById('counters');
        this.progressStars = document.getElementById('progressStars');
        this.nextButton = document.getElementById('nextButton');
        this.resetButton = document.getElementById('resetButton');
        
        // Atualizar UI inicial
        this.updateUI();
    }
    
    // Inicializar eventos
    initEventListeners() {
        this.nextButton.addEventListener('click', () => this.nextQuestion());
        this.resetButton.addEventListener('click', () => this.resetGame());
    }
    
    // Gerar novo problema matemático (adição simples)
    generateNewQuestion() {
        // Números entre 0 e 10, soma máxima 10
        let maxSum = 10;
        this.currentNum1 = Math.floor(Math.random() * (maxSum + 1));
        let maxSecond = maxSum - this.currentNum1;
        this.currentNum2 = Math.floor(Math.random() * (maxSecond + 1));
        
        // Evitar perguntas muito fáceis consecutivas (0+0)
        if (this.currentNum1 === 0 && this.currentNum2 === 0 && Math.random() < 0.5) {
            this.currentNum1 = Math.floor(Math.random() * 5) + 1;
            this.currentNum2 = Math.floor(Math.random() * (maxSum - this.currentNum1 + 1));
        }
        
        this.currentAnswer = this.currentNum1 + this.currentNum2;
        this.isAnswered = false;
        
        // Atualizar display
        this.num1El.textContent = this.currentNum1;
        this.num2El.textContent = this.currentNum2;
        this.operatorEl.textContent = '+';
        
        // Gerar opções
        this.generateOptions();
        
        // Atualizar ajuda visual
        this.updateVisualHelp();
        
        // Habilitar botões
        this.enableOptions(true);
        
        // Feedback padrão
        this.setFeedback('🐣 Qual é o resultado? Conte os elementos!', '😊');
    }
    
    // Gerar opções de resposta
    generateOptions() {
        let options = new Set();
        options.add(this.currentAnswer);
        
        // Gerar alternativas plausíveis
        while (options.size < 4) {
            let variation = Math.floor(Math.random() * 5) - 2; // -2 a +2
            let candidate = this.currentAnswer + variation;
            
            // Garantir que está dentro do limite (0-10)
            if (candidate < 0) candidate = this.currentAnswer + 1;
            if (candidate > 10) candidate = this.currentAnswer - 1;
            if (candidate < 0) candidate = 0;
            if (candidate > 10) candidate = 10;
            
            if (!options.has(candidate) && candidate !== this.currentAnswer) {
                options.add(candidate);
            }
            
            // Fallback para evitar loop infinito
            if (options.size === 1 && this.currentAnswer !== 0) options.add(0);
            if (options.size === 2 && this.currentAnswer !== 10) options.add(10);
            if (options.size === 3) options.add(Math.floor(Math.random() * 11));
        }
        
        // Converter para array e embaralhar
        let optionsArray = Array.from(options);
        for (let i = optionsArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [optionsArray[i], optionsArray[j]] = [optionsArray[j], optionsArray[i]];
        }
        
        // Renderizar botões
        this.renderOptions(optionsArray);
    }
    
    // Renderizar botões de opção
    renderOptions(options) {
        this.optionsGrid.innerHTML = '';
        options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'option-button';
            button.textContent = option;
            button.addEventListener('click', () => this.checkAnswer(option));
            this.optionsGrid.appendChild(button);
        });
    }
    
    // Verificar resposta
    checkAnswer(selected) {
        if (this.isAnswered) {
            this.setFeedback('🐢 Você já respondeu essa! Clique em próxima pergunta.', '⚠️');
            return;
        }
        
        if (selected === this.currentAnswer) {
            // Acerto!
            this.isAnswered = true;
            this.currentScore++;
            this.correctCount++;
            this.consecutiveHits++;
            
            // Atualizar UI
            this.updateUI();
            this.saveHighScore();
            this.updateProgressStars();
            
            // Feedback de acerto
            const animals = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨'];
            const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
            const messages = [
                `✅ Perfeito! ${randomAnimal} ✨`,
                `🎉 Isso mesmo! Você é craque! 🎉`,
                `⭐ Parabéns! +1 ponto! ⭐`,
                `🌈 Mandou bem demais! 🌈`,
                `🏆 Resposta certa! Continue assim! 🏆`
            ];
            const message = messages[Math.floor(Math.random() * messages.length)];
            this.setFeedback(message, '🎯');
            
            // Efeito visual no botão correto
            this.highlightCorrectButton();
            
            // Desabilitar opções
            this.enableOptions(false);
            
            // Confete visual
            this.showConfetti();
            
        } else {
            // Erro
            this.consecutiveHits = 0;
            const wrongMessages = [
                `❌ ${selected} não é a resposta certa. Tente de novo! 💪`,
                `😊 Quase lá! Conte os ${this.currentNum1} + ${this.currentNum2} = ?`,
                `🌟 Dica: Use os dedinhos! O resultado é ${this.currentAnswer}`,
                `🎈 Continue tentando! Você consegue!`
            ];
            const message = wrongMessages[Math.floor(Math.random() * wrongMessages.length)];
            this.setFeedback(message, '🤔');
            
            // Efeito de tremor no erro
            this.shakeOptions();
        }
    }
    
    // Destacar botão correto
    highlightCorrectButton() {
        const buttons = document.querySelectorAll('.option-button');
        buttons.forEach(btn => {
            if (parseInt(btn.textContent) === this.currentAnswer) {
                btn.classList.add('correct-hit');
                setTimeout(() => btn.classList.remove('correct-hit'), 300);
            }
        });
    }
    
    // Tremer opções no erro
    shakeOptions() {
        this.optionsGrid.style.animation = 'shake 0.3s ease';
        setTimeout(() => {
            this.optionsGrid.style.animation = '';
        }, 300);
    }
    
    // Atualizar ajuda visual com dedinhos/objetos
    updateVisualHelp() {
        this.countersDiv.innerHTML = '';
        
        // Mostrar elementos visuais para cada número
        const emojis = ['🍎', '🐧', '⭐', '🌸', '🎈', '🐟', '🍬', '🧸', '🚗', '🐶'];
        
        // Para o primeiro número
        const firstEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        for (let i = 0; i < this.currentNum1; i++) {
            this.addCounterItem(firstEmoji, i + 1);
        }
        
        // Separador
        const separator = document.createElement('div');
        separator.style.fontSize = '2rem';
        separator.style.margin = '0 10px';
        separator.textContent = '+';
        this.countersDiv.appendChild(separator);
        
        // Para o segundo número
        const secondEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        for (let i = 0; i < this.currentNum2; i++) {
            this.addCounterItem(secondEmoji, i + 1);
        }
        
        // Separador de igual
        const equalSep = document.createElement('div');
        equalSep.style.fontSize = '2rem';
        equalSep.style.margin = '0 10px';
        equalSep.textContent = '=';
        this.countersDiv.appendChild(equalSep);
        
        // Total
        const totalDiv = document.createElement('div');
        totalDiv.style.display = 'flex';
        totalDiv.style.flexDirection = 'column';
        totalDiv.style.alignItems = 'center';
        totalDiv.innerHTML = `<div style="font-size:2rem;">❓</div><div style="font-size:0.8rem;">resultado?</div>`;
        this.countersDiv.appendChild(totalDiv);
    }
    
    // Adicionar item de contagem visual
    addCounterItem(emoji, number) {
        const item = document.createElement('div');
        item.className = 'counter-item';
        item.innerHTML = `
            <div class="counter-emoji">${emoji}</div>
            <div class="counter-number">${number}º</div>
        `;
        this.countersDiv.appendChild(item);
    }
    
    // Habilitar/desabilitar opções
    enableOptions(enabled) {
        const buttons = document.querySelectorAll('.option-button');
        buttons.forEach(btn => {
            if (enabled) {
                btn.disabled = false;
                btn.classList.remove('disabled');
            } else {
                btn.disabled = true;
                btn.classList.add('disabled');
            }
        });
    }
    
    // Próxima pergunta
    nextQuestion() {
        this.generateNewQuestion();
        this.enableOptions(true);
    }
    
    // Resetar jogo
    resetGame() {
        this.currentScore = 0;
        this.correctCount = 0;
        this.consecutiveHits = 0;
        this.updateUI();
        this.generateNewQuestion();
        this.setFeedback('✨ Jogo reiniciado! Vamos aprender mais! ✨', '🌟');
        this.updateProgressStars();
        this.enableOptions(true);
    }
    
    // Atualizar interface com pontuações
    updateUI() {
        this.currentScoreEl.textContent = this.currentScore;
        this.highScoreEl.textContent = this.highScore;
        this.correctCountEl.textContent = this.correctCount;
    }
    
    // Atualizar estrelas de progresso
    updateProgressStars() {
        this.progressStars.innerHTML = '';
        const starsToShow = Math.min(5, Math.floor(this.consecutiveHits / 2) + 1);
        
        for (let i = 0; i < 5; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            if (i < starsToShow) {
                star.textContent = '⭐';
                star.classList.add('active');
            } else {
                star.textContent = '☆';
            }
            this.progressStars.appendChild(star);
        }
    }
    
    // Definir mensagem de feedback
    setFeedback(message, emoji) {
        this.feedbackMessage.textContent = `${emoji || '💡'} ${message}`;
        this.feedbackMessage.style.animation = 'none';
        setTimeout(() => {
            this.feedbackMessage.style.animation = 'pulse 0.3s ease';
        }, 10);
    }
    
    // Mostrar mensagem especial
    showSpecialMessage(message, emoji) {
        this.setFeedback(message, emoji);
        setTimeout(() => {
            if (!this.isAnswered) {
                this.setFeedback('🐣 Continue jogando!', '🎈');
            }
        }, 2000);
    }
    
    // Confete simples
    showConfetti() {
        const confettiCount = 20;
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.textContent = ['🎉', '✨', '⭐', '🎈', '🌸'][Math.floor(Math.random() * 5)];
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-20px';
            confetti.style.fontSize = '1.5rem';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';
            confetti.style.animation = `fall ${Math.random() * 2 + 1}s linear forwards`;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 2000);
        }
    }
}

// Adicionar animação de queda
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Inicializar o jogo quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new MathGame();
});
