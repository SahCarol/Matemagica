// ==================== MATEMÁGICA - VERSÃO COMPLETA ====================
// Agora com: SOMA, SUBTRAÇÃO, COMPARAÇÃO e SEQUÊNCIA!

class MathGame {
    constructor() {
        this.currentScore = 0;
        this.highScore = 0;
        this.correctCount = 0;
        this.currentNum1 = 0;
        this.currentNum2 = 0;
        this.currentAnswer = 0;
        this.currentOperation = 'soma'; // soma, subtracao, comparacao, sequencia
        this.isAnswered = false;
        this.consecutiveHits = 0;
        
        this.loadHighScore();
        this.initElements();
        this.initEventListeners();
        this.generateNewQuestion();
        this.updateProgressStars();
    }
    
    loadHighScore() {
        const saved = localStorage.getItem('mathGameHighScore');
        if (saved && !isNaN(parseInt(saved))) {
            this.highScore = parseInt(saved);
        } else {
            this.highScore = 0;
        }
    }
    
    saveHighScore() {
        if (this.currentScore > this.highScore) {
            this.highScore = this.currentScore;
            localStorage.setItem('mathGameHighScore', this.highScore);
            this.showSpecialMessage('🎉 NOVO RECORDE! 🎉', '🌟');
        }
    }
    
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
        
        this.updateUI();
    }
    
    initEventListeners() {
        this.nextButton.addEventListener('click', () => this.nextQuestion());
        this.resetButton.addEventListener('click', () => this.resetGame());
    }
    
    // ESCOLHER OPERAÇÃO ALEATORIAMENTE
    chooseOperation() {
        const operations = ['soma', 'subtracao', 'comparacao', 'sequencia'];
        // Para crianças de 4-5 anos, mais soma e subtração simples
        const weightedOps = [
            'soma', 'soma', 'soma',      // 3x mais chance
            'subtracao', 'subtracao',     // 2x chance
            'comparacao',                  // 1x
            'sequencia'                    // 1x
        ];
        return weightedOps[Math.floor(Math.random() * weightedOps.length)];
    }
    
    generateNewQuestion() {
        this.currentOperation = this.chooseOperation();
        
        switch(this.currentOperation) {
            case 'soma':
                this.generateAddition();
                break;
            case 'subtracao':
                this.generateSubtraction();
                break;
            case 'comparacao':
                this.generateComparison();
                break;
            case 'sequencia':
                this.generateSequence();
                break;
        }
        
        this.isAnswered = false;
        this.generateOptions();
        this.updateVisualHelp();
        this.enableOptions(true);
        
        // Feedback diferente para cada operação
        const opMessages = {
            'soma': '➕ Some os elementos!',
            'subtracao': '➖ Subtraia os elementos!',
            'comparacao': '🔍 Qual é o maior/igual/menor?',
            'sequencia': '🔢 Qual número vem antes/depois?'
        };
        this.setFeedback(`🐣 ${opMessages[this.currentOperation]}`, '🎯');
    }
    
    // ========== SOMA (original) ==========
    generateAddition() {
        let maxSum = 10;
        this.currentNum1 = Math.floor(Math.random() * (maxSum + 1));
        let maxSecond = maxSum - this.currentNum1;
        this.currentNum2 = Math.floor(Math.random() * (maxSecond + 1));
        
        if (this.currentNum1 === 0 && this.currentNum2 === 0 && Math.random() < 0.5) {
            this.currentNum1 = Math.floor(Math.random() * 5) + 1;
            this.currentNum2 = Math.floor(Math.random() * (maxSum - this.currentNum1 + 1));
        }
        
        this.currentAnswer = this.currentNum1 + this.currentNum2;
        this.num1El.textContent = this.currentNum1;
        this.num2El.textContent = this.currentNum2;
        this.operatorEl.textContent = '+';
    }
    
    // ========== SUBTRAÇÃO (nova!) ==========
    generateSubtraction() {
        // Garantir que o resultado seja 0-10 e número1 >= número2
        this.currentNum1 = Math.floor(Math.random() * 11); // 0-10
        this.currentNum2 = Math.floor(Math.random() * (this.currentNum1 + 1)); // 0 até num1
        this.currentAnswer = this.currentNum1 - this.currentNum2;
        
        this.num1El.textContent = this.currentNum1;
        this.num2El.textContent = this.currentNum2;
        this.operatorEl.textContent = '−';
    }
    
    // ========== COMPARAÇÃO (nova!) ==========
    generateComparison() {
        // Comparar dois números: qual é maior? ou são iguais?
        this.currentNum1 = Math.floor(Math.random() * 11);
        this.currentNum2 = Math.floor(Math.random() * 11);
        
        const comparisons = ['maior', 'menor', 'igual'];
        const type = comparisons[Math.floor(Math.random() * comparisons.length)];
        
        if (type === 'maior') {
            while (this.currentNum1 === this.currentNum2) {
                this.currentNum2 = Math.floor(Math.random() * 11);
            }
            this.currentAnswer = Math.max(this.currentNum1, this.currentNum2);
            this.operatorEl.textContent = '> ?';
        } 
        else if (type === 'menor') {
            while (this.currentNum1 === this.currentNum2) {
                this.currentNum2 = Math.floor(Math.random() * 11);
            }
            this.currentAnswer = Math.min(this.currentNum1, this.currentNum2);
            this.operatorEl.textContent = '< ?';
        }
        else { // igual
            this.currentNum2 = this.currentNum1;
            this.currentAnswer = this.currentNum1;
            this.operatorEl.textContent = '= ?';
        }
        
        this.num1El.textContent = this.currentNum1;
        this.num2El.textContent = this.currentNum2;
    }
    
    // ========== SEQUÊNCIA NUMÉRICA (nova!) ==========
    generateSequence() {
        // Qual número vem antes/depois?
        const types = ['antes', 'depois'];
        const type = types[Math.floor(Math.random() * types.length)];
        const baseNum = Math.floor(Math.random() * 9) + 1; // 1-9
        
        if (type === 'antes') {
            this.currentNum1 = baseNum;
            this.currentNum2 = null;
            this.currentAnswer = baseNum - 1;
            this.operatorEl.textContent = '⬅️ Antes de';
            this.num2El.textContent = '?';
        } else {
            this.currentNum1 = baseNum;
            this.currentNum2 = null;
            this.currentAnswer = baseNum + 1;
            this.operatorEl.textContent = '➡️ Depois de';
            this.num2El.textContent = '?';
        }
        
        this.num1El.textContent = this.currentNum1;
    }
    
    generateOptions() {
        let options = new Set();
        options.add(this.currentAnswer);
        
        while (options.size < 4) {
            let variation = Math.floor(Math.random() * 5) - 2;
            let candidate = this.currentAnswer + variation;
            
            if (this.currentOperation === 'comparacao') {
                candidate = Math.min(10, Math.max(0, candidate));
            } else if (this.currentOperation === 'sequencia') {
                candidate = Math.min(10, Math.max(0, candidate));
                if (candidate === this.currentAnswer) candidate += 1;
            } else {
                if (candidate < 0) candidate = this.currentAnswer + 1;
                if (candidate > 10) candidate = this.currentAnswer - 1;
                if (candidate < 0) candidate = 0;
                if (candidate > 10) candidate = 10;
            }
            
            if (!options.has(candidate) && candidate !== this.currentAnswer) {
                options.add(candidate);
            }
            
            if (options.size === 1 && this.currentAnswer !== 0) options.add(0);
            if (options.size === 2 && this.currentAnswer !== 10) options.add(10);
            if (options.size === 3) options.add(Math.floor(Math.random() * 11));
        }
        
        let optionsArray = Array.from(options);
        for (let i = optionsArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [optionsArray[i], optionsArray[j]] = [optionsArray[j], optionsArray[i]];
        }
        
        this.renderOptions(optionsArray);
    }
    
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
    
    checkAnswer(selected) {
        if (this.isAnswered) {
            this.setFeedback('🐢 Já respondeu! Clique em próxima pergunta.', '⚠️');
            return;
        }
        
        if (selected === this.currentAnswer) {
            // ACERTOU!
            this.isAnswered = true;
            this.currentScore++;
            this.correctCount++;
            this.consecutiveHits++;
            
            this.updateUI();
            this.saveHighScore();
            this.updateProgressStars();
            
            const acertouMessages = [
                `✅ Perfeito! +1 ponto! ✨`,
                `🎉 Isso mesmo! Você é craque! 🎉`,
                `⭐ Parabéns! ⭐`,
                `🌈 Mandou bem demais! 🌈`,
                `🏆 Resposta certa! 🏆`
            ];
            const message = acertouMessages[Math.floor(Math.random() * acertouMessages.length)];
            this.setFeedback(message, '🎯');
            
            this.highlightCorrectButton();
            this.enableOptions(false);
            this.showConfetti();
            
        } else {
            // ERROU
            this.consecutiveHits = 0;
            this.updateProgressStars();
            
            let dica = '';
            switch(this.currentOperation) {
                case 'soma':
                    dica = `Conte os elementos: ${this.currentNum1} + ${this.currentNum2} = ${this.currentAnswer}`;
                    break;
                case 'subtracao':
                    dica = `${this.currentNum1} - ${this.currentNum2} = ${this.currentAnswer}`;
                    break;
                case 'comparacao':
                    if (this.operatorEl.textContent.includes('>')) dica = `O maior número é ${this.currentAnswer}`;
                    else if (this.operatorEl.textContent.includes('<')) dica = `O menor número é ${this.currentAnswer}`;
                    else dica = `Os números são iguais a ${this.currentAnswer}`;
                    break;
                case 'sequencia':
                    dica = `O número ${this.operatorEl.textContent.includes('Antes') ? 'antes' : 'depois'} de ${this.currentNum1} é ${this.currentAnswer}`;
                    break;
            }
            
            this.setFeedback(`❌ Tente de novo! 💪 Dica: ${dica}`, '🤔');
            this.shakeOptions();
        }
    }
    
    updateVisualHelp() {
        this.countersDiv.innerHTML = '';
        
        if (this.currentOperation === 'soma') {
            this.showAdditionVisual();
        } 
        else if (this.currentOperation === 'subtracao') {
            this.showSubtractionVisual();
        }
        else if (this.currentOperation === 'comparacao') {
            this.showComparisonVisual();
        }
        else if (this.currentOperation === 'sequencia') {
            this.showSequenceVisual();
        }
    }
    
    showAdditionVisual() {
        const emojis = ['🍎', '🐧', '⭐', '🌸', '🎈'];
        const firstEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        for (let i = 0; i < this.currentNum1; i++) {
            this.addCounterItem(firstEmoji, i + 1);
        }
        
        const separator = document.createElement('div');
        separator.style.fontSize = '2rem';
        separator.style.margin = '0 10px';
        separator.textContent = '+';
        this.countersDiv.appendChild(separator);
        
        const secondEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        for (let i = 0; i < this.currentNum2; i++) {
            this.addCounterItem(secondEmoji, i + 1);
        }
        
        const equalSep = document.createElement('div');
        equalSep.style.fontSize = '2rem';
        equalSep.style.margin = '0 10px';
        equalSep.textContent = '=';
        this.countersDiv.appendChild(equalSep);
        
        const totalDiv = document.createElement('div');
        totalDiv.style.display = 'flex';
        totalDiv.style.flexDirection = 'column';
        totalDiv.style.alignItems = 'center';
        totalDiv.innerHTML = `<div style="font-size:2rem;">❓</div><div style="font-size:0.8rem;">resultado?</div>`;
        this.countersDiv.appendChild(totalDiv);
    }
    
    showSubtractionVisual() {
        const emojis = ['🍎', '🐧', '⭐'];
        const firstEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Mostrar todos os elementos do primeiro número
        for (let i = 0; i < this.currentNum1; i++) {
            this.addCounterItem(firstEmoji, i + 1);
        }
        
        const minusDiv = document.createElement('div');
        minusDiv.style.fontSize = '2rem';
        minusDiv.style.margin = '0 10px';
        minusDiv.textContent = '−';
        this.countersDiv.appendChild(minusDiv);
        
        // Mostrar quantos serão tirados (com risco)
        const subDiv = document.createElement('div');
        subDiv.style.display = 'flex';
        subDiv.style.flexDirection = 'column';
        subDiv.style.alignItems = 'center';
        subDiv.innerHTML = `<div style="font-size:2rem;">${'✂️'.repeat(Math.min(3, this.currentNum2))}</div>
                           <div style="font-size:0.8rem;">tirar ${this.currentNum2}</div>`;
        this.countersDiv.appendChild(subDiv);
        
        const equalDiv = document.createElement('div');
        equalDiv.style.fontSize = '2rem';
        equalDiv.style.margin = '0 10px';
        equalDiv.textContent = '=';
        this.countersDiv.appendChild(equalDiv);
        
        const resultDiv = document.createElement('div');
        resultDiv.style.display = 'flex';
        resultDiv.style.flexDirection = 'column';
        resultDiv.style.alignItems = 'center';
        resultDiv.innerHTML = `<div style="font-size:2rem;">❓</div><div style="font-size:0.8rem;">quantos sobram?</div>`;
        this.countersDiv.appendChild(resultDiv);
    }
    
    showComparisonVisual() {
        const leftDiv = document.createElement('div');
        leftDiv.style.textAlign = 'center';
        leftDiv.innerHTML = `<div style="font-size:3rem;">${this.currentNum1}</div>
                            <div style="font-size:0.8rem;">${'🍎'.repeat(Math.min(5, this.currentNum1))}</div>`;
        this.countersDiv.appendChild(leftDiv);
        
        const opDiv = document.createElement('div');
        opDiv.style.fontSize = '2rem';
        opDiv.style.margin = '0 15px';
        opDiv.textContent = this.operatorEl.textContent;
        this.countersDiv.appendChild(opDiv);
        
        const rightDiv = document.createElement('div');
        rightDiv.style.textAlign = 'center';
        rightDiv.innerHTML = `<div style="font-size:3rem;">${this.currentNum2}</div>
                             <div style="font-size:0.8rem;">${'🐧'.repeat(Math.min(5, this.currentNum2))}</div>`;
        this.countersDiv.appendChild(rightDiv);
    }
    
    showSequenceVisual() {
        const text = this.operatorEl.textContent.includes('Antes') ? 'antes de' : 'depois de';
        this.countersDiv.innerHTML = `
            <div style="text-align:center; padding:10px;">
                <div style="font-size:3rem;">🔢 ${text}</div>
                <div style="font-size:4rem; margin:10px;">${this.currentNum1}</div>
                <div style="font-size:1rem;">Qual número vem ${text === 'antes de' ? 'antes' : 'depois'}?</div>
                <div style="font-size:2rem; margin-top:10px;">❓</div>
            </div>
        `;
    }
    
    addCounterItem(emoji, number) {
        const item = document.createElement('div');
        item.className = 'counter-item';
        item.innerHTML = `
            <div class="counter-emoji">${emoji}</div>
            <div class="counter-number">${number}º</div>
        `;
        this.countersDiv.appendChild(item);
    }
    
    highlightCorrectButton() {
        const buttons = document.querySelectorAll('.option-button');
        buttons.forEach(btn => {
            if (parseInt(btn.textContent) === this.currentAnswer) {
                btn.classList.add('correct-hit');
                setTimeout(() => btn.classList.remove('correct-hit'), 300);
            }
        });
    }
    
    shakeOptions() {
        this.optionsGrid.style.animation = 'shake 0.3s ease';
        setTimeout(() => {
            this.optionsGrid.style.animation = '';
        }, 300);
    }
    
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
    
    nextQuestion() {
        this.generateNewQuestion();
        this.enableOptions(true);
    }
    
    resetGame() {
        this.currentScore = 0;
        this.correctCount = 0;
        this.consecutiveHits = 0;
        this.updateUI();
        this.generateNewQuestion();
        this.setFeedback('✨ Jogo reiniciado! ✨', '🌟');
        this.updateProgressStars();
        this.enableOptions(true);
    }
    
    updateUI() {
        this.currentScoreEl.textContent = this.currentScore;
        this.highScoreEl.textContent = this.highScore;
        this.correctCountEl.textContent = this.correctCount;
    }
    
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
    
    setFeedback(message, emoji) {
        this.feedbackMessage.textContent = `${emoji || '💡'} ${message}`;
        this.feedbackMessage.style.animation = 'none';
        setTimeout(() => {
            this.feedbackMessage.style.animation = 'pulse 0.3s ease';
        }, 10);
    }
    
    showSpecialMessage(message, emoji) {
        this.setFeedback(message, emoji);
        setTimeout(() => {
            if (!this.isAnswered) {
                this.setFeedback('🐣 Continue jogando!', '🎈');
            }
        }, 2000);
    }
    
    showConfetti() {
        for (let i = 0; i < 20; i++) {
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

// Animações CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
    }
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    new MathGame();
});
