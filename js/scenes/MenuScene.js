class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        this.cameras.main.setBackgroundColor('#0a0a0a');

        const particles = [];
        for (let i = 0; i < 30; i++) {
            const p = this.add.circle(
                Phaser.Math.Between(0, w),
                Phaser.Math.Between(0, h),
                Phaser.Math.Between(1, 3),
                0xd4a574, 0.3
            );
            p.alpha = Phaser.Math.FloatBetween(0.1, 0.4);
            particles.push({ obj: p, speed: Phaser.Math.FloatBetween(0.1, 0.3), drift: Phaser.Math.FloatBetween(-0.2, 0.2) });
        }

        this.add.text(w/2, 100, 'GENEVA CHRONICLES', {
            fontFamily: 'MedievalSharp, serif', fontSize: '48px', color: '#d4a574',
            stroke: '#000', strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(w/2, 155, 'Seekers of Truth', {
            fontFamily: 'Crimson Text', fontSize: '24px', color: '#8b6f47',
            fontStyle: 'italic'
        }).setOrigin(0.5);

        const line = this.add.graphics();
        line.lineStyle(1, 0xd4a574, 0.5);
        line.lineBetween(w/2 - 150, 180, w/2 + 150, 180);

        this.add.text(w/2, 210, '"In seeking truth, we find more than answers — we find ourselves."', {
            fontFamily: 'Crimson Text', fontSize: '15px', color: '#8b6f47',
            fontStyle: 'italic', wordWrap: { width: 500 }, align: 'center'
        }).setOrigin(0.5);

        const calvinSprite = this.add.image(w/2 - 120, 350, 'calvin').setScale(4).setAlpha(0);
        const joshuaSprite = this.add.image(w/2 + 120, 350, 'joshua').setScale(4).setAlpha(0);

        this.tweens.add({ targets: calvinSprite, alpha: 1, duration: 1000, delay: 300 });
        this.tweens.add({ targets: joshuaSprite, alpha: 1, duration: 1000, delay: 500 });

        this.add.text(w/2 - 120, 420, 'John Calvin', {
            fontFamily: 'Crimson Text', fontSize: '14px', color: '#8b6f47'
        }).setOrigin(0.5).setAlpha(0);
        this.tweens.add({ targets: this.children.list[this.children.list.length-1], alpha: 1, duration: 800, delay: 600 });

        this.add.text(w/2 + 120, 420, 'Joshua of Geneva', {
            fontFamily: 'Crimson Text', fontSize: '14px', color: '#8b6f47'
        }).setOrigin(0.5).setAlpha(0);
        this.tweens.add({ targets: this.children.list[this.children.list.length-1], alpha: 1, duration: 800, delay: 700 });

        const menuItems = [];
        if (SaveSystem.hasSave()) {
            menuItems.push({ text: 'Continue', action: () => this.continueGame() });
        }
        menuItems.push({ text: 'New Game', action: () => this.startNewGame() });
        if (SaveSystem.hasSave()) {
            menuItems.push({ text: 'Delete Save', action: () => this.confirmDelete() });
        }

        const startY = 490;
        menuItems.forEach((item, i) => {
            const yPos = startY + i * 50;
            const btn = this.add.text(w/2, yPos, item.text, {
                fontFamily: 'Crimson Text', fontSize: '22px', color: '#ffffff',
                backgroundColor: '#1a1a2e', padding: { x: 30, y: 10 }
            }).setOrigin(0.5).setInteractive({ useHandCursor: true });

            btn.on('pointerover', () => {
                btn.setColor('#d4a574');
                btn.setBackgroundColor('#2a2a3e');
            });
            btn.on('pointerout', () => {
                btn.setColor('#ffffff');
                btn.setBackgroundColor('#1a1a2e');
            });
            btn.on('pointerdown', () => {
                btn.setScale(0.95);
            });
            btn.on('pointerup', () => {
                btn.setScale(1);
                item.action();
            });
        });

        this.add.text(w/2, h - 30, 'A pixel-art story mystery', {
            fontFamily: 'Crimson Text', fontSize: '12px', color: '#4a4a4a'
        }).setOrigin(0.5);

        this.updateParticles = () => {
            particles.forEach(p => {
                p.obj.y -= p.speed;
                p.obj.x += p.drift;
                if (p.obj.y < -5) { p.obj.y = h + 5; p.obj.x = Phaser.Math.Between(0, w); }
            });
        };
    }

    update() { if (this.updateParticles) this.updateParticles(); }

    startNewGame() {
        SaveSystem.deleteSave();
        this.scene.start('CharacterCreatorScene');
    }

    continueGame() {
        const save = SaveSystem.load();
        if (save && save.currentScene) {
            this.scene.start(save.currentScene, { loadedSave: save });
        } else {
            this.scene.start('CharacterCreatorScene');
        }
    }

    confirmDelete() {
        SaveSystem.deleteSave();
        this.scene.recreate();
    }
}
