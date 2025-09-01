class InputHandler {
    constructor() {
        this.keyStates = {};
        this.previousKeyStates = {};
    }
    
    // Track key states for just-pressed detection
    updateKeyState(keyCode, isPressed) {
        this.previousKeyStates[keyCode] = this.keyStates[keyCode] || false;
        this.keyStates[keyCode] = isPressed;
    }
    
    // Check if a key was just pressed this frame
    isKeyJustPressed(keyCode) {
        return this.keyStates[keyCode] && !this.previousKeyStates[keyCode];
    }
    
    // Check if a key is currently pressed
    isKeyPressed(keyCode) {
        return this.keyStates[keyCode] || false;
    }
    
    // Check if any key from a list was just pressed
    isAnyKeyJustPressed(keyCodes) {
        for (const keyCode of keyCodes) {
            if (this.isKeyJustPressed(keyCode)) {
                return true;
            }
        }
        return false;
    }
    
    // Check if any key from a list is currently pressed
    isAnyKeyPressed(keyCodes) {
        for (const keyCode of keyCodes) {
            if (this.isKeyPressed(keyCode)) {
                return true;
            }
        }
        return false;
    }
    
    // Common input mappings
    static get START_KEYS() {
        return ['Enter', 'Space'];
    }
    
    static get PAUSE_KEYS() {
        return ['Escape', 'KeyP'];
    }
    
    static get ACTION_KEYS() {
        return ['Space', 'KeyZ', 'KeyX'];
    }
    
    static get GAMEOVER_KEYS() {
        return ['Semicolon'];
    }
    
    static get MOVEMENT_KEYS() {
        return {
            UP: ['KeyW', 'ArrowUp'],
            DOWN: ['KeyS', 'ArrowDown'],
            LEFT: ['KeyA', 'ArrowLeft'],
            RIGHT: ['KeyD', 'ArrowRight']
        };
    }
}
