class PlayState extends GameState {
    constructor() {
        super();
        this.player = null;
        this.gameTime = 0;
        this.score = 0;
        this.paused = false;
    }
    
    onEnter() {
        // Create player sprite (placeholder)
        this.player = new Sprite(192 - 16, 108 - 16, 32, 32);
        // this.player.setSpriteSheet('player', 4); // Uncomment when you have player sprite
        // this.player.play(); // Start animation
        
        this.addSprite(this.player);
        
        // Reset game time
        this.gameTime = 0;
        this.score = 0;
        this.paused = false;
    }
    
    onUpdate(deltaTime) {
        const input = this.getInput();
        if (!input) return;
        
        // Check for pause input
        if (input.isJustPressed('PAUSE') || input.isJustPressed('GAMEPAD_PAUSE')) {
            this.paused = !this.paused;
            if (this.paused) {
                this.changeState('pause');
                return;
            }
        }
        
        if (this.paused) return;
        
        // Update game time
        this.gameTime += deltaTime;
        
        // Handle player movement
        if (this.player) {
            let moveX = 0;
            let moveY = 0;
            
            // Keyboard input
            if (input.isPressed('LEFT')) moveX -= 1;
            if (input.isPressed('RIGHT')) moveX += 1;
            if (input.isPressed('UP')) moveY -= 1;
            if (input.isPressed('DOWN')) moveY += 1;
            
            // Gamepad input
            const gamepadX = input.getGamepadAxis(0);
            const gamepadY = input.getGamepadAxis(1);
            
            if (Math.abs(gamepadX) > 0.3) moveX += gamepadX;
            if (Math.abs(gamepadY) > 0.3) moveY += gamepadY;
            
            // Normalize diagonal movement
            if (moveX !== 0 && moveY !== 0) {
                moveX *= 0.707; // 1/√2
                moveY *= 0.707;
            }
            
            // Apply movement
            const speed = 2;
            this.player.x += moveX * speed;
            this.player.y += moveY * speed;
            
            // Keep player in bounds
            this.player.x = Math.max(0, Math.min(this.engine.width - this.player.width, this.player.x));
            this.player.y = Math.max(0, Math.min(this.engine.height - this.player.height, this.player.y));
        }
        
        // Update score (placeholder - replace with actual gameplay)
        this.score += Math.floor(deltaTime / 1000); // 1 point per second
        
        // For demo purposes, end game after 30 seconds
        if (this.gameTime > 30000) { // 30 seconds
            this.endGame();
        }
    }
    
    onRender(ctx) {
        // Draw background
        this.drawRect(ctx, 0, 0, this.engine.width, this.engine.height, '#000000');
        
        // Draw grid for visual reference (optional)
        this.drawGrid(ctx);
        
        // Draw UI
        this.drawUI(ctx);
    }
    
    drawGrid(ctx) {
        ctx.save();
        ctx.strokeStyle = '#333333';
        ctx.lineWidth = 1;
        
        // Draw vertical lines
        for (let x = 0; x <= this.engine.width; x += 32) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, this.engine.height);
            ctx.stroke();
        }
        
        // Draw horizontal lines
        for (let y = 0; y <= this.engine.height; y += 32) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(this.engine.width, y);
            ctx.stroke();
        }
        
        ctx.restore();
    }
    
    drawUI(ctx) {
        // Draw score
        this.drawText(ctx, `Score: ${this.score}`, 10, 10, {
            font: '16px monospace',
            color: '#ffffff'
        });
        
        // Draw time
        const timeSeconds = Math.floor(this.gameTime / 1000);
        this.drawText(ctx, `Time: ${timeSeconds}s`, 10, 30, {
            font: '16px monospace',
            color: '#ffffff'
        });
        
        // Draw controls hint
        this.drawText(ctx, 'ESC or Select to Pause', 10, this.engine.height - 20, {
            font: '12px monospace',
            color: '#888888'
        });
    }
    
    endGame() {
        // Store final score
        if (this.engine) {
            this.engine.setScore(this.score);
        }
        
        // Change to end state
        this.changeState('end');
    }
    
    onExit() {
        this.clearSprites();
        this.clearUI();
    }
}
