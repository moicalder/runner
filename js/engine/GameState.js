class GameState {
    constructor() {
        this.engine = null;
        this.sprites = [];
        this.uiElements = [];
        this.timer = 0;
        this.active = false;
    }
    
    setEngine(engine) {
        this.engine = engine;
    }
    
    enter() {
        this.active = true;
        this.timer = 0;
        this.onEnter();
    }
    
    exit() {
        this.active = false;
        this.onExit();
    }
    
    update(deltaTime) {
        if (!this.active) return;
        
        this.timer += deltaTime;
        
        // Update all sprites
        for (const sprite of this.sprites) {
            sprite.update(deltaTime);
        }
        
        // Update UI elements
        for (const ui of this.uiElements) {
            if (ui.update) {
                ui.update(deltaTime);
            }
        }
        
        // Handle input
        const input = this.getInput();
        if (input) {
            this.handleInput(input);
        }
        
        this.onUpdate(deltaTime);
    }
    
    render(ctx) {
        if (!this.active) return;
        
        // Render background
        this.onRender(ctx);
        
        // Render sprites
        for (const sprite of this.sprites) {
            sprite.render(ctx, this.engine);
        }
        
        // Render UI elements
        for (const ui of this.uiElements) {
            if (ui.render) {
                ui.render(ctx);
            }
        }
    }
    
    addSprite(sprite) {
        this.sprites.push(sprite);
        return sprite;
    }
    
    removeSprite(sprite) {
        const index = this.sprites.indexOf(sprite);
        if (index > -1) {
            this.sprites.splice(index, 1);
        }
    }
    
    addUIElement(uiElement) {
        this.uiElements.push(uiElement);
        return uiElement;
    }
    
    removeUIElement(uiElement) {
        const index = this.uiElements.indexOf(uiElement);
        if (index > -1) {
            this.uiElements.splice(index, 1);
        }
    }
    
    clearSprites() {
        this.sprites = [];
    }
    
    clearUI() {
        this.uiElements = [];
    }
    
    // Virtual methods to be overridden by subclasses
    onEnter() {}
    onExit() {}
    onUpdate(deltaTime) {}
    onRender(ctx) {}
    
    // Comprehensive input handling method
    handleInput(input) {
        // Override this method in subclasses to handle specific input
    }
    
    // Utility methods for common state operations
    changeState(stateName) {
        if (this.engine) {
            this.engine.changeState(stateName);
        }
    }
    
    getInput() {
        return this.engine ? this.engine.input : null;
    }
    
    drawText(ctx, text, x, y, options = {}) {
        const {
            font = '12px monospace',
            color = '#ffffff',
            align = 'left',
            baseline = 'top'
        } = options;
        
        ctx.save();
        ctx.font = font;
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.textBaseline = baseline;
        ctx.fillText(text, x, y);
        ctx.restore();
    }
    
    drawCenteredText(ctx, text, y, options = {}) {
        const x = this.engine ? this.engine.width / 2 : 192;
        this.drawText(ctx, text, x, y, { ...options, align: 'center' });
    }
    
    drawRect(ctx, x, y, width, height, color = '#ffffff') {
        ctx.save();
        ctx.fillStyle = color;
        ctx.fillRect(x, y, width, height);
        ctx.restore();
    }
    
    drawBorder(ctx, x, y, width, height, color = '#ffffff', thickness = 1) {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = thickness;
        ctx.strokeRect(x, y, width, height);
        ctx.restore();
    }
}
