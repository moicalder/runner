# Pixel Perfect Game Framework

A clean, simple pixel-based web game framework designed to work like GameBoy Advance development with pixel-perfect scaling and gamepad support.

## Features

- **384x216 native resolution** with automatic nearest-neighbor scaling
- **Fullscreen support** with pixel-perfect rendering
- **Gamepad support** for physical controllers
- **State management** (Start, Play, Pause, End)
- **Sprite system** for static and animated sprites
- **60 FPS game loop** with delta time
- **Input management** for keyboard, mouse, and gamepad

## Quick Start

1. Open `index.html` in a web browser
2. The game will start on the title screen
3. Press Enter/Space or Start button on gamepad to begin
4. Use WASD/Arrow keys or gamepad to move
5. Press ESC or Select button to pause
6. Game automatically ends after 30 seconds (demo mode)

## Controls

### Keyboard
- **WASD** or **Arrow Keys**: Move
- **Enter/Space**: Start/Action
- **ESC/P**: Pause
- **Z/X**: Action buttons

### Gamepad
- **Left Stick/D-Pad**: Move
- **A/B/X/Y**: Action buttons
- **Start**: Start/Pause
- **Select/Back**: Pause/Back

## Sprite Guidelines

### Creating Sprites for This Framework

#### 1. **Sprite Dimensions**
- Keep sprites small and pixel-perfect
- Common sizes: 8x8, 16x16, 32x32, 64x64
- All sprites should be multiples of 8 pixels for clean scaling

#### 2. **Sprite Sheets**
- Organize sprites horizontally in sprite sheets
- Each frame should be the same size
- Example: 4-frame animation in 128x32 sheet = 4 frames of 32x32

#### 3. **File Organization**
```
assets/
└── sprites/
    ├── player_sheet.png     (32x32 frames, 4 frames wide)
    ├── enemy_walk.png       (16x16 frames, 4 frames wide)
    ├── title.png           (128x64, single frame)
    ├── ui_buttons.png      (16x16 frames, 2 frames wide)
    └── background.png      (384x216, single image)
```

#### 4. **Sprite Sheet Format**
- **Horizontal layout**: Frames arranged left to right
- **Consistent frame size**: All frames same width/height
- **No gaps**: Frames should be adjacent with no spacing
- **Power of 2**: Frame dimensions should be 8, 16, 32, 64, etc.

### Example Sprite Sheet Structure

```
[Frame 0][Frame 1][Frame 2][Frame 3]  <- 4-frame animation
  32px     32px     32px     32px
```

### Loading Sprites in Code

#### Single Sprites
```javascript
// In game.js loadAssets() method
await this.engine.loadSprite('background', 'assets/sprites/background.png');
```

#### Sprite Sheets
```javascript
// Load sprite sheet: filename, frameWidth, frameHeight, totalFrames
await this.engine.loadSpriteSheet('player', 'assets/sprites/player_sheet.png', 32, 32, 4);
```

#### Using Sprites in Game States
```javascript
// Create sprite with sprite sheet
const player = new Sprite(192, 108, 32, 32);
player.setSpriteSheet('player', 4); // 4 frames
player.play(); // Start animation

// Add to state
this.addSprite(player);
```

## Project Structure

```
/
├── index.html              # Main HTML file
├── js/
│   ├── game.js             # Main game initialization
│   ├── engine/
│   │   ├── GameEngine.js   # Core game engine
│   │   ├── Sprite.js       # Sprite class
│   │   ├── SpriteSheet.js  # Sprite sheet handling
│   │   ├── InputManager.js # Input handling
│   │   └── GameState.js    # Base state class
│   └── states/
│       ├── StartState.js   # Title screen
│       ├── PlayState.js    # Main gameplay
│       ├── PauseState.js   # Pause menu
│       └── EndState.js     # Game over screen
└── assets/
    └── sprites/            # Place your sprites here
```

## Adding Your Own Gameplay

### 1. Modify PlayState.js
- Add your game objects as sprites
- Implement collision detection
- Add scoring logic
- Create enemies, power-ups, etc.

### 2. Create New Sprites
- Design sprites in your preferred pixel art tool
- Export as PNG with transparent backgrounds
- Place in `assets/sprites/` directory
- Load in `game.js` loadAssets() method

### 3. Add New Game States
- Create new state class extending GameState
- Implement onEnter(), onUpdate(), onRender(), onExit()
- Add to engine in game.js

## Technical Details

### Resolution & Scaling
- **Native**: 384x216 pixels
- **Scaling**: Nearest-neighbor interpolation
- **Aspect Ratio**: 16:9
- **Fullscreen**: Automatically scales to fit screen

### Performance
- **Target FPS**: 60
- **Delta Time**: Frame-rate independent updates
- **Sprite Batching**: Efficient rendering system
- **Memory Management**: Automatic cleanup on state changes

### Browser Compatibility
- **Modern browsers**: Chrome, Firefox, Safari, Edge
- **Gamepad API**: Standard Web Gamepad API
- **Canvas API**: HTML5 Canvas 2D Context
- **Fullscreen API**: Standard Fullscreen API

## Tips for Pixel Art

1. **Use a limited palette** (16-32 colors max)
2. **Keep sprites small** (8x8 to 64x64 pixels)
3. **Use consistent pixel sizes** (no anti-aliasing)
4. **Design for the target resolution** (384x216)
5. **Test at different scales** to ensure readability
6. **Use sprite sheets** for animations and organization

## Troubleshooting

### Gamepad Not Working
- Ensure browser supports Gamepad API
- Connect gamepad before loading page
- Check browser console for connection messages

### Sprites Not Loading
- Check file paths in loadAssets()
- Ensure PNG files exist in assets/sprites/
- Check browser console for 404 errors

### Performance Issues
- Reduce sprite count
- Use smaller sprite sheets
- Optimize animation frame rates

## License

This framework is provided as-is for educational and development purposes.
# runner
