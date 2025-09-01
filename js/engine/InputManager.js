class InputManager {
    constructor() {
        this.keys = {};
        this.previousKeys = {};
        this.mouse = {
            x: 0,
            y: 0,
            buttons: {},
            previousButtons: {}
        };
        
        // Gamepad support
        this.gamepads = {};
        this.previousGamepads = {};
        this.gamepadConnected = false;
        
        // Input mapping
        this.bindings = {
            // Keyboard mappings
            UP: ['KeyW', 'ArrowUp'],
            DOWN: ['KeyS', 'ArrowDown'],
            LEFT: ['KeyA', 'ArrowLeft'],
            RIGHT: ['KeyD', 'ArrowRight'],
            START: ['Enter', 'Space'],
            PAUSE: ['Escape', 'KeyP'],
            MENU: ['Enter'],
            ACTION: ['Space', 'KeyZ', 'KeyX'],
            GAMEOVER: ['Semicolon'],
            SELECT: ['Semicolon'],
            
            // Gamepad mappings
            GAMEPAD_UP: ['dpad-up', 'left-stick-up'],
            GAMEPAD_DOWN: ['dpad-down', 'left-stick-down'],
            GAMEPAD_LEFT: ['dpad-left', 'left-stick-left'],
            GAMEPAD_RIGHT: ['dpad-right', 'left-stick-right'],
            GAMEPAD_START: ['start'],
            GAMEPAD_PAUSE: ['select', 'back'],
            GAMEPAD_ACTION: ['a', 'b', 'x', 'y']
        };
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Keyboard events
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
        
        // Mouse events
        document.addEventListener('mousemove', (e) => {
            const rect = e.target.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });
        
        document.addEventListener('mousedown', (e) => {
            this.mouse.buttons[e.button] = true;
        });
        
        document.addEventListener('mouseup', (e) => {
            this.mouse.buttons[e.button] = false;
        });
        
        // Gamepad events
        window.addEventListener('gamepadconnected', (e) => {
            console.log('Gamepad connected:', e.gamepad);
            this.gamepadConnected = true;
            this.gamepads[e.gamepad.index] = e.gamepad;
        });
        
        window.addEventListener('gamepaddisconnected', (e) => {
            console.log('Gamepad disconnected:', e.gamepad);
            delete this.gamepads[e.gamepad.index];
            this.gamepadConnected = Object.keys(this.gamepads).length > 0;
        });
    }
    
    update() {
        // Store previous key states - use proper deep copy
        this.previousKeys = {};
        for (const key in this.keys) {
            this.previousKeys[key] = this.keys[key];
        }
        
        this.mouse.previousButtons = { ...this.mouse.buttons };
        this.previousGamepads = { ...this.gamepads };
        
        // Update gamepad states
        const gamepads = navigator.getGamepads();
        for (let i = 0; i < gamepads.length; i++) {
            if (gamepads[i]) {
                this.gamepads[i] = gamepads[i];
            }
        }
    }
    
    isPressed(action) {
        const bindings = this.bindings[action];
        if (!bindings) return false;
        
        // Check keyboard
        for (const key of bindings) {
            if (this.keys[key]) return true;
        }
        
        // Check gamepad
        for (const gamepadIndex in this.gamepads) {
            const gamepad = this.gamepads[gamepadIndex];
            if (this.isGamepadButtonPressed(gamepad, action)) return true;
        }
        
        return false;
    }
    
    isJustPressed(action) {
        const bindings = this.bindings[action];
        if (!bindings) return false;
        
        // Check keyboard
        for (const key of bindings) {
            if (this.keys[key] && !this.previousKeys[key]) {
                return true;
            }
        }
        
        // Check gamepad
        for (const gamepadIndex in this.gamepads) {
            const gamepad = this.gamepads[gamepadIndex];
            const previousGamepad = this.previousGamepads[gamepadIndex];
            if (this.isGamepadButtonPressed(gamepad, action) && 
                !this.isGamepadButtonPressed(previousGamepad, action)) {
                return true;
            }
        }
        
        return false;
    }
    
    isGamepadButtonPressed(gamepad, action) {
        if (!gamepad) return false;
        
        const bindings = this.bindings[action];
        if (!bindings) return false;
        
        for (const binding of bindings) {
            switch (binding) {
                case 'a': return gamepad.buttons[0]?.pressed;
                case 'b': return gamepad.buttons[1]?.pressed;
                case 'x': return gamepad.buttons[2]?.pressed;
                case 'y': return gamepad.buttons[3]?.pressed;
                case 'start': return gamepad.buttons[9]?.pressed;
                case 'select':
                case 'back': return gamepad.buttons[8]?.pressed;
                case 'dpad-up': return gamepad.buttons[12]?.pressed;
                case 'dpad-down': return gamepad.buttons[13]?.pressed;
                case 'dpad-left': return gamepad.buttons[14]?.pressed;
                case 'dpad-right': return gamepad.buttons[15]?.pressed;
                case 'left-stick-up': return gamepad.axes[1] < -0.5;
                case 'left-stick-down': return gamepad.axes[1] > 0.5;
                case 'left-stick-left': return gamepad.axes[0] < -0.5;
                case 'left-stick-right': return gamepad.axes[0] > 0.5;
            }
        }
        
        return false;
    }
    
    getGamepadAxis(axis) {
        for (const gamepadIndex in this.gamepads) {
            const gamepad = this.gamepads[gamepadIndex];
            if (gamepad && gamepad.axes[axis] !== undefined) {
                return gamepad.axes[axis];
            }
        }
        return 0;
    }
    
    getMousePosition() {
        return { x: this.mouse.x, y: this.mouse.y };
    }
    
    isMousePressed(button = 0) {
        return this.mouse.buttons[button] || false;
    }
    
    isMouseJustPressed(button = 0) {
        return this.mouse.buttons[button] && !this.mouse.previousButtons[button];
    }
    
    isGamepadConnected() {
        return this.gamepadConnected;
    }
    
    getConnectedGamepads() {
        return Object.keys(this.gamepads);
    }
}
