class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        const bar = this.add.graphics();
        const bg = this.add.graphics();
        bg.fillStyle(0x0a0a0a, 1);
        bg.fillRect(0, 0, w, h);

        const loadText = this.add.text(w/2, h/2 - 40, 'Preparing Geneva...', {
            fontFamily: 'Crimson Text', fontSize: '20px', color: '#d4a574'
        }).setOrigin(0.5);

        const barBg = this.add.graphics();
        barBg.fillStyle(0x1a1a1a, 1);
        barBg.fillRect(w/2 - 150, h/2, 300, 20);

        this.load.on('progress', v => {
            bar.clear();
            bar.fillStyle(0xd4a574, 1);
            bar.fillRect(w/2 - 148, h/2 + 2, 296 * v, 16);
        });

        this.load.on('complete', () => { bar.destroy(); barBg.destroy(); loadText.destroy(); bg.destroy(); });

        this.load.image('pixel', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
    }

    create() {
        PixelGenerator.generateNPCTexture(this, 'calvin', '#f0d5b8', '#2a1a0a', '#1a1a2e', 'short');
        PixelGenerator.generateNPCTexture(this, 'joshua', '#d4a574', '#5c3a1e', '#2d5016', 'medium');

        this.time.delayedCall(600, () => {
            this.scene.start('MenuScene');
        });
    }
}
