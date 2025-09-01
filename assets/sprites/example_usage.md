# Example Sprite Usage

This file demonstrates how to create and use sprites in the pixel-perfect game framework.

## Creating a Simple Player Sprite

### Step 1: Design Your Sprite
Create a 32x32 pixel character sprite. For a walking animation, create 4 frames:

```
Frame 0: Standing pose
Frame 1: Left foot forward
Frame 2: Standing pose (slightly different)
Frame 3: Right foot forward
```

### Step 2: Create Sprite Sheet
Arrange the 4 frames horizontally in a 128x32 pixel image:

```
[Frame 0][Frame 1][Frame 2][Frame 3]
  32px     32px     32px     32px
```

Save as `player_walk.png` in the `assets/sprites/` directory.

### Step 3: Load in Game
In `js/game.js`, add to the `loadAssets()` method:

```javascript
async loadAssets() {
    try {
        // Load player walking animation
        await this.engine.loadSpriteSheet('player_walk', 'assets/sprites/player_walk.png', 32, 32, 4);
        
        // Load other sprites...
        
    } catch (error) {
        console.error('Error loading assets:', error);
    }
}
```

### Step 4: Use in PlayState
In `js/states/PlayState.js`, modify the `onEnter()` method:

```javascript
onEnter() {
    // Create player sprite with animation
    this.player = new Sprite(192 - 16, 108 - 16, 32, 32);
    this.player.setSpriteSheet('player_walk', 4); // 4 frames
    this.player.animationSpeed = 1.0; // Animation speed multiplier
    this.player.play(); // Start animation
    
    this.addSprite(this.player);
    
    // Reset game state
    this.gameTime = 0;
    this.score = 0;
    this.paused = false;
}
```

## Creating an Enemy Sprite

### Step 1: Design Enemy
Create a 16x16 pixel enemy with 4-frame idle animation:

```
Frame 0: Normal pose
Frame 1: Slight movement
Frame 2: Different pose
Frame 3: Return to normal
```

### Step 2: Create Sprite Sheet
Arrange in 64x16 pixel image:

```
[Frame 0][Frame 1][Frame 2][Frame 3]
  16px     16px     16px     16px
```

Save as `enemy_idle.png`.

### Step 3: Load and Use
```javascript
// In loadAssets()
await this.engine.loadSpriteSheet('enemy_idle', 'assets/sprites/enemy_idle.png', 16, 16, 4);

// In PlayState
const enemy = new Sprite(100, 100, 16, 16);
enemy.setSpriteSheet('enemy_idle', 4);
enemy.animationSpeed = 0.5; // Slower animation
enemy.play();
this.addSprite(enemy);
```

## Creating UI Elements

### Step 1: Design Button
Create a 32x16 pixel button with 2 states:

```
Frame 0: Normal button
Frame 1: Pressed button
```

### Step 2: Create Sprite Sheet
Arrange in 64x16 pixel image:

```
[Frame 0][Frame 1]
  32px     32px
```

Save as `ui_button.png`.

### Step 3: Use in UI
```javascript
// In loadAssets()
await this.engine.loadSpriteSheet('ui_button', 'assets/sprites/ui_button.png', 32, 16, 2);

// In StartState
const button = new Sprite(176, 150, 32, 16);
button.setSpriteSheet('ui_button', 2);
button.currentFrame = 0; // Normal state

// Change frame on hover/click
button.currentFrame = 1; // Pressed state
```

## Advanced Sprite Techniques

### Sprite Scaling
```javascript
const sprite = new Sprite(100, 100, 32, 32);
sprite.scaleX = 2.0; // Double width
sprite.scaleY = 2.0; // Double height
```

### Sprite Rotation
```javascript
const sprite = new Sprite(100, 100, 32, 32);
sprite.rotation = 45; // Rotate 45 degrees
```

### Sprite Transparency
```javascript
const sprite = new Sprite(100, 100, 32, 32);
sprite.alpha = 0.5; // 50% transparent
```

### Conditional Animation
```javascript
onUpdate(deltaTime) {
    // Only animate when moving
    if (this.isMoving) {
        this.player.play();
    } else {
        this.player.stop();
        this.player.currentFrame = 0; // Return to idle frame
    }
}
```

## Performance Tips

### Use Sprite Sheets
Instead of individual files:
```javascript
// Good: Single sprite sheet
await this.engine.loadSpriteSheet('player', 'player_sheet.png', 32, 32, 8);

// Bad: Multiple individual files
await this.engine.loadSprite('player_idle', 'player_idle.png');
await this.engine.loadSprite('player_walk', 'player_walk.png');
await this.engine.loadSprite('player_jump', 'player_jump.png');
```

### Limit Active Sprites
```javascript
// Remove sprites when not needed
this.removeSprite(enemy);
enemy = null;

// Or hide them
enemy.visible = false;
```

### Optimize Animation Speed
```javascript
// Slower animations for distant objects
distantEnemy.animationSpeed = 0.25;

// Faster animations for important objects
player.animationSpeed = 1.5;
```

## Common Patterns

### Sprite Pooling
```javascript
class SpritePool {
    constructor(spriteSheet, maxSprites) {
        this.sprites = [];
        this.spriteSheet = spriteSheet;
        this.maxSprites = maxSprites;
    }
    
    getSprite() {
        // Return available sprite or create new one
        for (let sprite of this.sprites) {
            if (!sprite.visible) {
                sprite.visible = true;
                return sprite;
            }
        }
        
        if (this.sprites.length < this.maxSprites) {
            const sprite = new Sprite(0, 0, 32, 32);
            sprite.setSpriteSheet(this.spriteSheet, 4);
            this.sprites.push(sprite);
            return sprite;
        }
        
        return null;
    }
}
```

### Sprite State Machine
```javascript
class AnimatedSprite extends Sprite {
    constructor(x, y, width, height) {
        super(x, y, width, height);
        this.states = {};
        this.currentState = null;
    }
    
    addState(name, spriteSheet, frameCount, speed = 1.0) {
        this.states[name] = {
            spriteSheet: spriteSheet,
            frameCount: frameCount,
            speed: speed
        };
    }
    
    setState(name) {
        if (this.states[name] && this.currentState !== name) {
            this.currentState = name;
            const state = this.states[name];
            this.setSpriteSheet(state.spriteSheet, state.frameCount);
            this.animationSpeed = state.speed;
            this.play();
        }
    }
}

// Usage
const player = new AnimatedSprite(100, 100, 32, 32);
player.addState('idle', 'player_idle', 4, 0.5);
player.addState('walk', 'player_walk', 4, 1.0);
player.addState('jump', 'player_jump', 6, 1.5);

player.setState('idle');
```
