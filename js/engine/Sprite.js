class Sprite {
    constructor(x = 0, y = 0, width = 0, height = 0) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.visible = true;
        this.alpha = 1.0;
        this.rotation = 0;
        this.scaleX = 1.0;
        this.scaleY = 1.0;
        
        // Animation properties
        this.animationSpeed = 1.0;
        this.currentFrame = 0;
        this.totalFrames = 1;
        this.animationTimer = 0;
        this.loop = true;
        this.playing = false;
        
        // Sprite sheet reference
        this.spriteSheet = null;
        this.spriteSheetName = null;
    }
    
    setSpriteSheet(spriteSheetName, totalFrames = 1) {
        this.spriteSheetName = spriteSheetName;
        this.totalFrames = totalFrames;
        this.currentFrame = 0;
    }
    
    play() {
        this.playing = true;
        this.currentFrame = 0;
        this.animationTimer = 0;
    }
    
    stop() {
        this.playing = false;
        this.currentFrame = 0;
        this.animationTimer = 0;
    }
    
    pause() {
        this.playing = false;
    }
    
    resume() {
        this.playing = true;
    }
    
    update(deltaTime) {
        if (this.playing && this.totalFrames > 1) {
            this.animationTimer += deltaTime * this.animationSpeed;
            
            if (this.animationTimer >= 100) { // 100ms per frame
                this.animationTimer = 0;
                this.currentFrame++;
                
                if (this.currentFrame >= this.totalFrames) {
                    if (this.loop) {
                        this.currentFrame = 0;
                    } else {
                        this.currentFrame = this.totalFrames - 1;
                        this.playing = false;
                    }
                }
            }
        }
    }
    
    render(ctx, engine) {
        if (!this.visible) return;
        
        ctx.save();
        
        // Apply transformations
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.scale(this.scaleX, this.scaleY);
        ctx.translate(-this.width / 2, -this.height / 2);
        
        // Draw sprite
        if (this.spriteSheetName && engine.spriteSheets[this.spriteSheetName]) {
            engine.drawSpriteSheet(
                this.spriteSheetName,
                this.currentFrame,
                0,
                0,
                this.width,
                this.height
            );
        }
        
        ctx.restore();
    }
    
    setPosition(x, y) {
        this.x = x;
        this.y = y;
    }
    
    setSize(width, height) {
        this.width = width;
        this.height = height;
    }
    
    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
    
    collidesWith(other) {
        const bounds1 = this.getBounds();
        const bounds2 = other.getBounds();
        
        return bounds1.x < bounds2.x + bounds2.width &&
               bounds1.x + bounds1.width > bounds2.x &&
               bounds1.y < bounds2.y + bounds2.height &&
               bounds1.y + bounds1.height > bounds2.y;
    }
}
