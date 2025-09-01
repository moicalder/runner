# Sprite Assets Directory

This directory contains all sprite assets for the pixel-perfect game framework.

## Sprite Requirements

### File Format
- **Format**: PNG with transparency
- **Color Depth**: 8-bit or 32-bit (with alpha channel)
- **Background**: Transparent (no background color)

### Dimensions
- **Frame Sizes**: 8x8, 16x16, 32x32, 64x64 (multiples of 8)
- **Sheet Layout**: Horizontal arrangement
- **No Spacing**: Frames should be adjacent with no gaps

### Color Palette
- **Limited Colors**: 16-32 colors maximum
- **Consistent Palette**: Use same colors across related sprites
- **No Anti-aliasing**: Sharp pixel edges only

## Example Sprite Sheet Structure

### Player Character (32x32, 4 frames)
```
[Frame 0][Frame 1][Frame 2][Frame 3]
  32px     32px     32px     32px
  Total: 128x32 pixels
```

### Enemy (16x16, 4 frames)
```
[Frame 0][Frame 1][Frame 2][Frame 3]
  16px     16px     16px     16px
  Total: 64x16 pixels
```

### UI Button (16x16, 2 frames)
```
[Frame 0][Frame 1]
  16px     16px
  Total: 32x16 pixels
```

## Recommended Sprite Sizes

### Characters & Objects
- **Player**: 32x32 pixels
- **Enemies**: 16x16 or 32x32 pixels
- **Items**: 8x8 or 16x16 pixels
- **Effects**: 16x16 or 32x32 pixels

### UI Elements
- **Buttons**: 16x16 or 32x32 pixels
- **Icons**: 8x8 or 16x16 pixels
- **Title**: 128x64 or 256x128 pixels

### Backgrounds
- **Full Screen**: 384x216 pixels
- **Tiles**: 16x16 or 32x32 pixels

## File Naming Convention

Use descriptive names with underscores:
- `player_walk.png` - Player walking animation
- `enemy_idle.png` - Enemy idle animation
- `ui_button.png` - UI button states
- `background_forest.png` - Forest background
- `item_coin.png` - Coin item sprite

## Loading Sprites in Code

### Single Sprites
```javascript
await this.engine.loadSprite('background', 'assets/sprites/background.png');
```

### Sprite Sheets
```javascript
// player_walk.png: 128x32 (4 frames of 32x32)
await this.engine.loadSpriteSheet('player_walk', 'assets/sprites/player_walk.png', 32, 32, 4);

// enemy_idle.png: 64x16 (4 frames of 16x16)
await this.engine.loadSpriteSheet('enemy_idle', 'assets/sprites/enemy_idle.png', 16, 16, 4);
```

## Tools for Creating Sprites

### Recommended Pixel Art Tools
1. **Aseprite** - Professional pixel art tool
2. **GraphicsGale** - Windows pixel art editor
3. **Piskel** - Free online pixel art editor
4. **GIMP** - Free image editor with pixel art support
5. **Photoshop** - Professional image editor

### Export Settings
- **Scale**: 1x (no scaling)
- **Interpolation**: Nearest Neighbor
- **Format**: PNG
- **Transparency**: Enabled
- **Color Palette**: Indexed (8-bit) or RGBA (32-bit)

## Animation Guidelines

### Frame Rate
- **Idle Animations**: 8-12 frames per second
- **Walk/Run**: 12-16 frames per second
- **Attack/Effects**: 16-24 frames per second

### Frame Count
- **Idle**: 2-4 frames
- **Walk**: 4-8 frames
- **Attack**: 4-6 frames
- **Death**: 4-8 frames

### Animation Principles
- **Squash and Stretch**: Add weight to movement
- **Anticipation**: Prepare for action
- **Follow Through**: Complete the motion
- **Overlap**: Different parts move at different times

## Testing Your Sprites

1. **Load in game**: Test sprite loading and display
2. **Check scaling**: Verify pixel-perfect rendering at different scales
3. **Test animation**: Ensure smooth frame transitions
4. **Verify transparency**: Check that backgrounds are transparent
5. **Performance**: Monitor frame rate with many sprites

## Common Issues

### Sprite Appears Blurry
- Check that sprite dimensions are multiples of 8
- Ensure no anti-aliasing in source file
- Verify PNG export settings

### Animation Too Fast/Slow
- Adjust `animationSpeed` property in Sprite class
- Modify frame timing in `update()` method

### Sprite Not Loading
- Check file path in `loadAssets()` method
- Verify PNG file exists and is not corrupted
- Check browser console for 404 errors

### Memory Issues
- Use sprite sheets instead of individual files
- Limit total number of loaded sprites
- Unload unused sprites when changing states
