class ShapeGame {
    constructor() {
        this.currentLevel = 1;
        this.currentQuestion = 1;
        this.score = 0;
        this.totalQuestions = 10;
        this.difficulty = 5; // percentage difference
        this.gameActive = false;
        this.currentShapes = [];
        this.correctShape = null;
        
        this.level1Shapes = ['triangle', 'square', 'rectangle'];
        this.level2Shapes = ['pentagon', 'hexagon'];
        this.colors = ['red', 'blue', 'green', 'purple', 'orange', 'pink'];
        
        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        this.difficultySlider = document.getElementById('difficulty');
        this.difficultyValue = document.getElementById('difficulty-value');
        this.levelElement = document.getElementById('level');
        this.scoreElement = document.getElementById('score');
        this.totalQuestionsElement = document.getElementById('total-questions');
        this.questionNumberElement = document.getElementById('question-number');
        this.shape1Element = document.getElementById('shape1');
        this.shape2Element = document.getElementById('shape2');
        this.messageElement = document.getElementById('message');
        this.startBtn = document.getElementById('start-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.selectBtns = document.querySelectorAll('.select-btn');
    }

    bindEvents() {
        this.difficultySlider.addEventListener('input', (e) => {
            this.difficulty = parseInt(e.target.value);
            this.difficultyValue.textContent = this.difficulty;
        });

        this.startBtn.addEventListener('click', () => this.startGame());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.restartBtn.addEventListener('click', () => this.restartGame());

        this.selectBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (this.gameActive) {
                    this.checkAnswer(parseInt(e.target.dataset.shape));
                }
            });
        });
    }

    startGame() {
        this.gameActive = true;
        this.currentQuestion = 1;
        this.score = 0;
        this.updateUI();
        this.generateQuestion();
        this.startBtn.style.display = 'none';
        this.nextBtn.style.display = 'none';
        this.restartBtn.style.display = 'none';
        this.messageElement.textContent = '';
        this.messageElement.className = 'message';
    }

    generateQuestion() {
        const shapes = this.currentLevel === 1 ? this.level1Shapes : this.level2Shapes;
        const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        
        // Generate base size
        const baseSize = 100 + Math.random() * 50; // 100-150px
        
        // Determine which shape will be bigger
        this.correctShape = Math.random() < 0.5 ? 1 : 2;
        
        // Calculate sizes with difficulty percentage
        const sizeDifference = baseSize * (this.difficulty / 100);
        
        const size1 = this.correctShape === 1 ? baseSize + sizeDifference : baseSize;
        const size2 = this.correctShape === 2 ? baseSize + sizeDifference : baseSize;
        
        this.currentShapes = [
            { type: shapeType, size: size1, color: color },
            { type: shapeType, size: size2, color: color }
        ];
        
        this.displayShapes();
        this.updateUI();
    }

    displayShapes() {
        // Clear previous shapes
        this.shape1Element.className = 'shape';
        this.shape2Element.className = 'shape';
        
        // Apply shape styles
        this.shape1Element.classList.add(this.currentShapes[0].type);
        this.shape2Element.classList.add(this.currentShapes[1].type);
        
        // Apply colors
        this.shape1Element.setAttribute('data-color', this.currentShapes[0].color);
        this.shape2Element.setAttribute('data-color', this.currentShapes[1].color);
        
        // Apply sizes
        this.shape1Element.style.width = this.currentShapes[0].size + 'px';
        this.shape1Element.style.height = this.currentShapes[0].size + 'px';
        this.shape2Element.style.width = this.currentShapes[1].size + 'px';
        this.shape2Element.style.height = this.currentShapes[1].size + 'px';
        
        // Special handling for triangles
        if (this.currentShapes[0].type === 'triangle') {
            this.shape1Element.style.width = '0';
            this.shape1Element.style.height = '0';
            this.shape1Element.style.borderLeft = (this.currentShapes[0].size / 2) + 'px solid transparent';
            this.shape1Element.style.borderRight = (this.currentShapes[0].size / 2) + 'px solid transparent';
            this.shape1Element.style.borderBottom = this.currentShapes[0].size + 'px solid';
        }
        
        if (this.currentShapes[1].type === 'triangle') {
            this.shape2Element.style.width = '0';
            this.shape2Element.style.height = '0';
            this.shape2Element.style.borderLeft = (this.currentShapes[1].size / 2) + 'px solid transparent';
            this.shape2Element.style.borderRight = (this.currentShapes[1].size / 2) + 'px solid transparent';
            this.shape2Element.style.borderBottom = this.currentShapes[1].size + 'px solid';
        }
        
        // Special handling for rectangles
        if (this.currentShapes[0].type === 'rectangle') {
            this.shape1Element.style.width = (this.currentShapes[0].size * 1.2) + 'px';
            this.shape1Element.style.height = this.currentShapes[0].size + 'px';
        }
        
        if (this.currentShapes[1].type === 'rectangle') {
            this.shape2Element.style.width = (this.currentShapes[1].size * 1.2) + 'px';
            this.shape2Element.style.height = this.currentShapes[1].size + 'px';
        }
        
        // Enable buttons
        this.selectBtns.forEach(btn => btn.disabled = false);
    }

    checkAnswer(selectedShape) {
        this.gameActive = false;
        this.selectBtns.forEach(btn => btn.disabled = true);
        
        const isCorrect = selectedShape === this.correctShape;
        
        if (isCorrect) {
            this.score++;
            this.messageElement.textContent = 'Correct! Well done!';
            this.messageElement.className = 'message correct';
        } else {
            this.messageElement.textContent = `Incorrect! Shape ${this.correctShape} was bigger.`;
            this.messageElement.className = 'message incorrect';
        }
        
        this.updateUI();
        
        // Show next button or end game
        if (this.currentQuestion < this.totalQuestions) {
            this.nextBtn.style.display = 'inline-block';
        } else {
            this.endGame();
        }
    }

    nextQuestion() {
        this.currentQuestion++;
        this.gameActive = true;
        this.generateQuestion();
        this.nextBtn.style.display = 'none';
        this.messageElement.textContent = '';
        this.messageElement.className = 'message';
    }

    endGame() {
        this.gameActive = false;
        
        if (this.score >= 7) {
            if (this.currentLevel === 1) {
                this.currentLevel = 2;
                this.messageElement.textContent = `Congratulations! You scored ${this.score}/10. You've advanced to Level 2!`;
                this.messageElement.className = 'message level-up';
                this.restartBtn.textContent = 'Play Level 2';
            } else {
                this.messageElement.textContent = `Congratulations! You've completed the game with a score of ${this.score}/10!`;
                this.messageElement.className = 'message level-up';
                this.restartBtn.textContent = 'Play Again';
            }
        } else {
            this.messageElement.textContent = `Game Over! You scored ${this.score}/10. You need at least 7 correct to advance.`;
            this.messageElement.className = 'message incorrect';
            this.restartBtn.textContent = 'Try Again';
        }
        
        this.restartBtn.style.display = 'inline-block';
    }

    restartGame() {
        if (this.currentLevel === 2 && this.score >= 7) {
            // Reset to level 1 for a new game
            this.currentLevel = 1;
        }
        
        this.currentQuestion = 1;
        this.score = 0;
        this.updateUI();
        this.startGame();
    }

    updateUI() {
        this.levelElement.textContent = this.currentLevel;
        this.scoreElement.textContent = this.score;
        this.totalQuestionsElement.textContent = this.totalQuestions;
        this.questionNumberElement.textContent = this.currentQuestion;
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ShapeGame();
});
