class PauseState extends GameState {
    constructor() {
        super();
        this.selectedOption = 0;
        this.options = ['Resume', 'Quit to Menu'];
        this.optionHeight = 30;
        this.menuY = 100;
        this.actionPressed = false;
        this.pausePressed = false;
        this.upPressed = false;
        this.downPressed = false;
    }
    
    onEnter() {
        this.selectedOption = 0;
    }
    
    onUpdate(deltaTime) {
        // Menu logic can go here if needed
    }
    
    handleInput(input) {
        // Handle menu navigation
        if (input.isPressed('UP') && !this.upPressed) {
            this.upPressed = true;
            this.selectedOption = (this.selectedOption - 1 + this.options.length) % this.options.length;
        }
        
        if (!input.isPressed('UP')) {
            this.upPressed = false;
        }
        
        if (input.isPressed('DOWN') && !this.downPressed) {
            this.downPressed = true;
            this.selectedOption = (this.selectedOption + 1) % this.options.length;
        }
        
        if (!input.isPressed('DOWN')) {
            this.downPressed = false;
        }
        
        // Handle selection
        if ((input.isPressed('ACTION') || input.isPressed('START') || input.isPressed('MENU')) && !this.actionPressed) {
            console.log('ACTION/START/MENU pressed in pause menu!');
            this.actionPressed = true;
            this.selectOption();
        }
        
        if (!input.isPressed('ACTION') && !input.isPressed('START') && !input.isPressed('MENU')) {
            this.actionPressed = false;
        }
        
        // Handle pause input to resume
        if (input.isPressed('PAUSE') && !this.pausePressed) {
            console.log('PAUSE pressed in pause menu! Resuming...');
            this.pausePressed = true;
            this.changeState('game');
        }
        
        if (!input.isPressed('PAUSE')) {
            this.pausePressed = false;
        }
    }
    
    selectOption() {
        switch (this.selectedOption) {
            case 0: // Resume
                this.changeState('game');
                break;
            case 1: // Quit to Menu
                this.changeState('start');
                break;
        }
    }
    
    onRender(ctx) {
        // Draw semi-transparent overlay
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, this.engine.width, this.engine.height);
        ctx.restore();
        
        // Draw pause menu
        this.drawMenu(ctx);
    }
    
    drawMenu(ctx) {
        const menuWidth = 200;
        const menuHeight = this.options.length * this.optionHeight + 60; // Increased padding
        const menuX = (this.engine.width - menuWidth) / 2;
        const menuY = (this.engine.height - menuHeight) / 2;
        
        // Draw menu background
        this.drawRect(ctx, menuX, menuY, menuWidth, menuHeight, '#222222');
        this.drawBorder(ctx, menuX, menuY, menuWidth, menuHeight, '#ffffff', 2);
        
        // Draw title
        this.drawCenteredText(ctx, 'PAUSED', menuY + 25, {
            font: '20px monospace',
            color: '#ffffff'
        });
        
        // Draw options
        for (let i = 0; i < this.options.length; i++) {
            const optionY = menuY + 60 + i * this.optionHeight;
            const isSelected = i === this.selectedOption;
            
            // Draw selection indicator
            if (isSelected) {
                this.drawRect(ctx, menuX + 10, optionY - 5, menuWidth - 20, this.optionHeight, '#444444');
                this.drawBorder(ctx, menuX + 10, optionY - 5, menuWidth - 20, this.optionHeight, '#ffffff', 1);
            }
            
            // Draw option text
            this.drawCenteredText(ctx, this.options[i], optionY + 10, {
                font: '16px monospace',
                color: isSelected ? '#ffffff' : '#cccccc'
            });
        }
        
        // Draw controls hint
        const instructionY = menuY + menuHeight + 30;
        this.drawCenteredText(ctx, 'Use UP/DOWN to navigate, ENTER to select', instructionY, {
            font: '12px monospace',
            color: '#888888'
        });
    }
    
    onExit() {
        // Nothing to clean up
    }
}
