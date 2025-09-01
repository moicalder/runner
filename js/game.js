// Main game initialization
class Game {
    constructor() {
        this.engine = null;
        this.assetsLoaded = false;
    }
    
    async init() {
        console.log('Initializing Pixel Perfect Game...');
        
        // Create game engine
        this.engine = new GameEngine('gameCanvas');
        
        // Add game states
        this.engine.addState('start', new StartState());
        this.engine.addState('game', new BlueGameState());
        this.engine.addState('play', new PlayState());
        this.engine.addState('pause', new PauseState());
        this.engine.addState('end', new EndState());
        
        // Load assets
        await this.loadAssets();
        
        // Start with start state
        this.engine.changeState('start');
        
        console.log('Game initialized successfully!');
    }
    
    async loadAssets() {
        console.log('Loading game assets...');
        
        try {
            // Load sprites (uncomment and modify when you have actual sprites)
            /*
            await this.engine.loadSprite('background', 'assets/sprites/background.png');
            await this.engine.loadSprite('player_idle', 'assets/sprites/player_idle.png');
            await this.engine.loadSprite('enemy', 'assets/sprites/enemy.png');
            */
            
            // Load sprite sheets (uncomment and modify when you have actual sprite sheets)
            /*
            await this.engine.loadSpriteSheet('player', 'assets/sprites/player_sheet.png', 32, 32, 4);
            await this.engine.loadSpriteSheet('enemy_walk', 'assets/sprites/enemy_walk.png', 16, 16, 4);
            await this.engine.loadSpriteSheet('title', 'assets/sprites/title.png', 128, 64, 1);
            await this.engine.loadSpriteSheet('start_prompt', 'assets/sprites/start_prompt.png', 80, 16, 2);
            */
            
            this.assetsLoaded = true;
            console.log('All assets loaded successfully!');
            
        } catch (error) {
            console.error('Error loading assets:', error);
            // Continue without assets for now
            this.assetsLoaded = true;
        }
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    const game = new Game();
    game.init().catch(error => {
        console.error('Failed to initialize game:', error);
    });
});
