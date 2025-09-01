class StartState extends GameState {
    constructor() {
        super();
        this.titleSprite = null;
        this.startPrompt = null;
        this.blinkTimer = 0;
        this.showPrompt = true;
        this.startPressed = false;
    }
    
    onEnter() {
        // Create title sprite (placeholder - you'll replace with actual sprite)
        this.titleSprite = new Sprite(192 - 64, 50, 128, 64);
        // this.titleSprite.setSpriteSheet('title', 1); // Uncomment when you have title sprite
        
        // Create start prompt
        this.startPrompt = new Sprite(192 - 80, 150, 160, 32);
        // this.startPrompt.setSpriteSheet('start_prompt', 2); // Uncomment when you have prompt sprite
        
        this.addSprite(this.titleSprite);
        this.addSprite(this.startPrompt);
        
        // Reset game score
        if (this.engine) {
            this.engine.setScore(0);
        }
    }
    
    onUpdate(deltaTime) {
        // Blink the start prompt
        this.blinkTimer += deltaTime;
        if (this.blinkTimer >= 500) { // 500ms blink interval
            this.blinkTimer = 0;
            this.showPrompt = !this.showPrompt;
            if (this.startPrompt) {
                this.startPrompt.visible = this.showPrompt;
            }
        }
    }
    
    handleInput(input) {
        // Check for start input
        if (input.isPressed('START') && !this.startPressed) {
            console.log('START pressed! Changing to game state...');
            this.startPressed = true;
            this.changeState('game');
        }
        
        if (!input.isPressed('START')) {
            this.startPressed = false;
        }
    }
    
    onRender(ctx) {
        // Draw background
        this.drawRect(ctx, 0, 0, this.engine.width, this.engine.height, '#000000');
        
        // Draw title text (placeholder)
        this.drawCenteredText(ctx, 'PIXEL GAME', 80, {
            font: '24px monospace',
            color: '#ffffff'
        });
        
        // Draw start prompt text (placeholder)
        if (this.showPrompt) {
            this.drawCenteredText(ctx, 'PRESS ENTER TO BEGIN', 160, {
                font: '16px monospace',
                color: '#ffffff'
            });
        }
        
        // Draw controls info
        this.drawCenteredText(ctx, 'ENTER to Start, WASD or Arrow Keys to Move', 200, {
            font: '12px monospace',
            color: '#888888'
        });
        
        // Show gamepad status
        const input = this.getInput();
        if (input && input.isGamepadConnected()) {
            this.drawCenteredText(ctx, 'Gamepad Connected!', 220, {
                font: '12px monospace',
                color: '#00ff00'
            });
        }
    }
    
    onExit() {
        this.clearSprites();
        this.clearUI();
    }
}
