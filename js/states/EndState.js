class EndState extends GameState {
    constructor() {
        super();
        this.finalScore = 0;
        this.blinkTimer = 0;
        this.showPrompt = true;
        this.restartPressed = false;
    }
    
    onEnter() {
        // Get final score from engine
        if (this.engine) {
            this.finalScore = this.engine.getScore();
        }
        
        this.blinkTimer = 0;
        this.showPrompt = true;
    }
    
    onUpdate(deltaTime) {
        // Blink the restart prompt
        this.blinkTimer += deltaTime;
        if (this.blinkTimer >= 500) { // 500ms blink interval
            this.blinkTimer = 0;
            this.showPrompt = !this.showPrompt;
        }
    }
    
    handleInput(input) {
        // Check for restart input
        if ((input.isPressed('START') || input.isPressed('ACTION')) && !this.restartPressed) {
            console.log('START/ACTION pressed on end screen! Returning to start...');
            this.restartPressed = true;
            this.changeState('start');
        }
        
        if (!input.isPressed('START') && !input.isPressed('ACTION')) {
            this.restartPressed = false;
        }
    }
    
    onRender(ctx) {
        // Draw yellow background
        this.drawRect(ctx, 0, 0, this.engine.width, this.engine.height, '#ffff00');
        
        // Draw game over title
        this.drawCenteredText(ctx, 'GAME OVER', 60, {
            font: '24px monospace',
            color: '#ff0000'
        });
        
        // Draw final score
        this.drawCenteredText(ctx, `Final Score: ${this.finalScore}`, 100, {
            font: '20px monospace',
            color: '#ffffff'
        });
        
        // Draw restart prompt
        if (this.showPrompt) {
            this.drawCenteredText(ctx, 'PRESS START TO PLAY AGAIN', 160, {
                font: '16px monospace',
                color: '#ffffff'
            });
        }
        
        // Draw controls info
        this.drawCenteredText(ctx, 'Or press any action button', 180, {
            font: '12px monospace',
            color: '#888888'
        });
    }
    
    onExit() {
        // Nothing to clean up
    }
}
