class SpriteSheet {
    constructor(image, frameWidth, frameHeight, totalFrames = 1) {
        this.image = image;
        this.frameWidth = frameWidth;
        this.frameHeight = frameHeight;
        this.totalFrames = totalFrames;
        
        // Calculate frames per row
        this.framesPerRow = Math.floor(image.width / frameWidth);
        this.framesPerCol = Math.floor(image.height / frameHeight);
        
        // Validate total frames
        const maxFrames = this.framesPerRow * this.framesPerCol;
        if (totalFrames > maxFrames) {
            console.warn(`SpriteSheet: Requested ${totalFrames} frames but only ${maxFrames} available`);
            this.totalFrames = maxFrames;
        }
    }
    
    draw(ctx, frameIndex, x, y, width = null, height = null) {
        if (frameIndex >= this.totalFrames) {
            frameIndex = 0;
        }
        
        // Calculate frame position in sprite sheet
        const row = Math.floor(frameIndex / this.framesPerRow);
        const col = frameIndex % this.framesPerRow;
        
        const sourceX = col * this.frameWidth;
        const sourceY = row * this.frameHeight;
        
        // Use provided dimensions or default to frame size
        const destWidth = width || this.frameWidth;
        const destHeight = height || this.frameHeight;
        
        // Draw the frame
        ctx.drawImage(
            this.image,
            sourceX, sourceY, this.frameWidth, this.frameHeight,
            x, y, destWidth, destHeight
        );
    }
    
    getFrame(frameIndex) {
        if (frameIndex >= this.totalFrames) {
            frameIndex = 0;
        }
        
        const row = Math.floor(frameIndex / this.framesPerRow);
        const col = frameIndex % this.framesPerRow;
        
        return {
            x: col * this.frameWidth,
            y: row * this.frameHeight,
            width: this.frameWidth,
            height: this.frameHeight
        };
    }
    
    createSprite(frameIndex = 0) {
        const frame = this.getFrame(frameIndex);
        const sprite = new Sprite(0, 0, this.frameWidth, this.frameHeight);
        sprite.setSpriteSheet(this, this.totalFrames);
        return sprite;
    }
}
