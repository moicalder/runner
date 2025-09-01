class GameEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        // Game state management
        this.currentState = null;
        this.states = {};
        
        // Timing
        this.lastTime = 0;
        this.deltaTime = 0;
        this.fps = 60;
        this.frameTime = 1000 / this.fps;
        
        // Input manager
        this.input = new InputManager();
        
        // Asset management
        this.sprites = {};
        this.spriteSheets = {};
        
        // Game data
        this.score = 0;
        this.gameData = {};
        
        // Setup fullscreen
        this.setupFullscreen();
        
        // Setup canvas focus for keyboard input
        this.setupCanvasFocus();
        
        // Start the game loop
        this.gameLoop = this.gameLoop.bind(this);
        requestAnimationFrame(this.gameLoop);
    }
    
    setupFullscreen() {
        const fullscreenBtn = document.getElementById('fullscreenButton');
        const container = document.getElementById('gameContainer');
        
        fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                container.requestFullscreen().then(() => {
                    document.body.classList.add('fullscreen');
                });
            } else {
                document.exitFullscreen().then(() => {
                    document.body.classList.remove('fullscreen');
                });
            }
        });
        
        // Handle fullscreen change events
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) {
                document.body.classList.remove('fullscreen');
            }
        });
    }
    
    setupCanvasFocus() {
        // Focus canvas when clicked to enable keyboard input
        this.canvas.addEventListener('click', () => {
            this.canvas.focus();
        });
        
        // Focus canvas on page load
        this.canvas.focus();
        
        // Add tabindex to make canvas focusable
        this.canvas.setAttribute('tabindex', '0');
    }
    
    addState(name, state) {
        this.states[name] = state;
        state.setEngine(this);
    }
    
    changeState(stateName) {
        console.log('changeState called with:', stateName);
        if (this.currentState) {
            console.log('Exiting current state');
            this.currentState.exit();
        }
        
        this.currentState = this.states[stateName];
        if (this.currentState) {
            console.log('Entering new state:', stateName);
            this.currentState.enter();
        } else {
            console.error('State not found:', stateName, 'Available states:', Object.keys(this.states));
        }
    }
    
    loadSprite(name, src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.sprites[name] = img;
                resolve(img);
            };
            img.onerror = reject;
            img.src = src;
        });
    }
    
    loadSpriteSheet(name, src, frameWidth, frameHeight, frames = 1) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.spriteSheets[name] = new SpriteSheet(img, frameWidth, frameHeight, frames);
                resolve(this.spriteSheets[name]);
            };
            img.onerror = reject;
            img.src = src;
        });
    }
    
    drawSprite(sprite, x, y, width = null, height = null) {
        if (typeof sprite === 'string') {
            sprite = this.sprites[sprite];
        }
        
        if (sprite) {
            this.ctx.drawImage(sprite, x, y, width || sprite.width, height || sprite.height);
        }
    }
    
    drawSpriteSheet(spriteSheet, frameIndex, x, y, width = null, height = null) {
        if (typeof spriteSheet === 'string') {
            spriteSheet = this.spriteSheets[spriteSheet];
        }
        
        if (spriteSheet) {
            spriteSheet.draw(this.ctx, frameIndex, x, y, width, height);
        }
    }
    
    clear() {
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.width, this.height);
    }
    
    gameLoop(currentTime) {
        // Calculate delta time
        this.deltaTime = currentTime - this.lastTime;
        
        // Cap at 60 FPS
        if (this.deltaTime >= this.frameTime) {
            this.lastTime = currentTime - (this.deltaTime % this.frameTime);
            
            // Update input
            this.input.update();
            
            // Update current state
            if (this.currentState) {
                this.currentState.update(this.deltaTime);
            }
            
            // Render
            this.clear();
            if (this.currentState) {
                this.currentState.render(this.ctx);
            }
        }
        
        requestAnimationFrame(this.gameLoop);
    }
    
    getScore() {
        return this.score;
    }
    
    setScore(score) {
        this.score = score;
    }
    
    addScore(points) {
        this.score += points;
    }
}
