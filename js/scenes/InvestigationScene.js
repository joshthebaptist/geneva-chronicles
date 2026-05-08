class InvestigationScene extends Phaser.Scene {
    constructor() {
        super({ key: 'InvestigationScene' });
    }

    init(data) {
        this.character = data.character || null;
        this.background = data.background || 'scholar';
        this.trait = data.trait || 'observant';
    }

    create() {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        this.cameras.main.setBackgroundColor('#0a0a0a');
        this.cluesFoundHere = [];

        this.drawCityScene(w, h);

        this.add.text(w/2, 15, 'Geneva — Printing District', {
            fontFamily: 'MedievalSharp, serif', fontSize: '18px', color: '#d4a574'
        }).setOrigin(0.5);

        if (this.trait === 'observant') {
            this.add.text(w/2, 40, 'Your observant eye notices details others miss.', {
                fontFamily: 'Crimson Text', fontSize: '12px', color: '#8b6f47', fontStyle: 'italic'
            }).setOrigin(0.5);
        }

        this.createInvestigationAreas(w, h);

        this.addInstructions(w, h);

        this.addBackButton(w, h);

        this.foundCluesDisplay = [];
    }

    drawCityScene(w, h) {
        const g = this.add.graphics();

        g.fillStyle(0x1a1410, 1);
        g.fillRect(0, 0, w, h);

        g.fillStyle(0x2a1f15, 1);
        g.fillRect(0, 280, w, h - 280);

        g.lineStyle(1, 0x3a2f25, 0.5);
        g.lineBetween(0, 280, w, 280);

        const buildings = [
            { x: 30, w: 100, h: 140 }, { x: 160, w: 80, h: 170 },
            { x: 270, w: 90, h: 150 }, { x: 390, w: 110, h: 180 },
            { x: 530, w: 70, h: 130 }, { x: 630, w: 100, h: 160 }
        ];

        buildings.forEach(b => {
            g.fillStyle(0x2a2018, 0.9);
            g.fillRect(b.x, 280 - b.h, b.w, b.h);
            g.lineStyle(1, 0x3a3028, 0.5);
            g.strokeRect(b.x, 280 - b.h, b.w, b.h);

            for (let wy = 280 - b.h + 15; wy < 270; wy += 25) {
                g.fillStyle(0x3a2a1a, 0.4);
                g.fillRect(b.x + 8, wy, 15, 18);
                g.fillRect(b.x + b.w - 23, wy, 15, 18);
            }
        });

        this.add.text(80, 290, 'Printing\nHouse', {
            fontFamily: 'Crimson Text', fontSize: '11px', color: '#8b6f47', align: 'center'
        }).setOrigin(0.5, 0);
        this.add.text(420, 285, 'Cathedral', {
            fontFamily: 'Crimson Text', fontSize: '11px', color: '#8b6f47'
        }).setOrigin(0.5, 0);
        this.add.text(660, 290, 'Market\nSquare', {
            fontFamily: 'Crimson Text', fontSize: '11px', color: '#8b6f47', align: 'center'
        }).setOrigin(0.5, 0);
    }

    createInvestigationAreas(w, h) {
        GAME_DATA.investigation_areas.forEach(area => {
            const adjustedY = Math.min(area.y, 240);
            const zone = this.add.graphics();
            zone.fillStyle(0xd4a574, 0.06);
            zone.fillRoundedRect(area.x - 50, adjustedY - 30, 100, 60, 6);
            zone.lineStyle(1, 0xd4a574, 0.2);
            zone.strokeRoundedRect(area.x - 50, adjustedY - 30, 100, 60, 6);
            zone.setInteractive(new Phaser.Geom.Rectangle(area.x - 50, adjustedY - 30, 100, 60), Phaser.Geom.Rectangle.Contains);

            zone.on('pointerover', () => {
                zone.clear();
                zone.fillStyle(0xd4a574, 0.12);
                zone.fillRoundedRect(area.x - 50, adjustedY - 30, 100, 60, 6);
                zone.lineStyle(1, 0xd4a574, 0.5);
                zone.strokeRoundedRect(area.x - 50, adjustedY - 30, 100, 60, 6);
            });
            zone.on('pointerout', () => {
                zone.clear();
                zone.fillStyle(0xd4a574, 0.06);
                zone.fillRoundedRect(area.x - 50, adjustedY - 30, 100, 60, 6);
                zone.lineStyle(1, 0xd4a574, 0.2);
                zone.strokeRoundedRect(area.x - 50, adjustedY - 30, 100, 60, 6);
            });
            zone.on('pointerup', () => this.searchArea(area));

            const icon = area.id === 'printing_house' ? '\u{1F4D6}' : area.id === 'back_alley' ? '\u{1F303}' : '\u{26EA}';
            this.add.text(area.x, adjustedY - 15, icon, {
                fontFamily: 'Arial', fontSize: '18px'
            }).setOrigin(0.5);
            this.add.text(area.x, adjustedY + 8, area.name, {
                fontFamily: 'Crimson Text', fontSize: '10px', color: '#8b6f47'
            }).setOrigin(0.5);
        });
    }

    searchArea(area) {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        const undiscovered = area.clues.filter(c => !c.found);
        if (undiscovered.length === 0) {
            this.showMessage('No more clues here.', '#8b6f47');
            return;
        }

        const clueIndex = Phaser.Math.Between(0, undiscovered.length - 1);
        const clue = undiscovered[clueIndex];
        clue.found = true;

        this.cluesFoundHere.push(clue.text);

        const save = SaveSystem.load() || {};
        const clues = save.cluesFound || [];
        if (!clues.includes(clue.text)) clues.push(clue.text);
        SaveSystem.save({
            ...save,
            cluesFound: clues,
            currentScene: 'HeadquartersScene'
        });

        if (this.trait === 'observant' && Math.random() < 0.3) {
            this.time.delayedCall(500, () => {
                const extraClues = area.clues.filter(c => !c.found);
                if (extraClues.length > 0) {
                    this.showMessage('Your keen observation reveals an additional detail!', '#d4a574');
                }
            });
        }

        if (this.cluesFoundHere.length >= 3) {
            this.time.delayedCall(1500, () => this.showReturnOption());
        }

        this.updateFoundClues();
    }

    showClueFound(clue) {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        const overlay = this.add.graphics();
        overlay.fillStyle(0x000000, 0.6);
        overlay.fillRect(0, h/2 - 50, w, 100);

        const text = this.add.text(w/2, h/2, 'Clue Found!', {
            fontFamily: 'MedievalSharp, serif', fontSize: '18px', color: '#d4a574'
        }).setOrigin(0.5, 0.8);

        const desc = this.add.text(w/2, h/2 + 15, clue.text, {
            fontFamily: 'Crimson Text', fontSize: '14px', color: '#e0d5c0',
            wordWrap: { width: w - 100 }, align: 'center'
        }).setOrigin(0.5, 0);

        this.time.delayedCall(2500, () => {
            overlay.destroy();
            text.destroy();
            desc.destroy();
        });
    }

    showMessage(msg, color) {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        const t = this.add.text(w/2, h/2, msg, {
            fontFamily: 'Crimson Text', fontSize: '14px', color: color || '#e0d5c0',
            backgroundColor: '#000000aa', padding: { x: 15, y: 8 }
        }).setOrigin(0.5);

        this.tweens.add({
            targets: t, alpha: 0, y: h/2 - 30, duration: 2000, delay: 1500,
            onComplete: () => t.destroy()
        });
    }

    showReturnOption() {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        const btn = this.add.text(w/2, h/2 + 60, 'Return to Headquarters', {
            fontFamily: 'Crimson Text', fontSize: '16px', color: '#ffffff',
            backgroundColor: '#2a2a3e', padding: { x: 20, y: 10 },
            stroke: '#d4a574', strokeThickness: 1
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        this.tweens.add({ targets: btn, alpha: { from: 0, to: 1 }, duration: 500 });

        btn.on('pointerover', () => btn.setBackgroundColor('#3a3a4e').setColor('#d4a574'));
        btn.on('pointerout', () => btn.setBackgroundColor('#2a2a3e').setColor('#ffffff'));
        btn.on('pointerup', () => {
            this.scene.start('HeadquartersScene', {
                character: this.character,
                background: this.background,
                trait: this.trait
            });
        });
    }

    updateFoundClues() {
        if (this.foundCluesDisplay) this.foundCluesDisplay.forEach(t => t.destroy());

        const w = this.sys.game.config.width;
        this.foundCluesDisplay = [];

        const header = this.add.text(w - 10, 60, 'Found:', {
            fontFamily: 'Crimson Text', fontSize: '11px', color: '#d4a574', fontStyle: 'italic'
        }).setOrigin(1, 0);
        this.foundCluesDisplay.push(header);

        this.cluesFoundHere.forEach((clue, i) => {
            const t = this.add.text(w - 10, 78 + i * 18, '\u2022', {
                fontFamily: 'Crimson Text', fontSize: '10px', color: '#5ca84a'
            }).setOrigin(1, 0);
            this.foundCluesDisplay.push(t);
        });
    }

    addInstructions(w, h) {
        this.add.text(w/2, 60, 'Click on locations to search for clues', {
            fontFamily: 'Crimson Text', fontSize: '11px', color: '#4a4a4a', fontStyle: 'italic'
        }).setOrigin(0.5);
    }

    addBackButton(w, h) {
        const backBtn = this.add.text(10, h - 10, '< Return to Study', {
            fontFamily: 'Crimson Text', fontSize: '13px', color: '#8b6f47',
            backgroundColor: '#1a1a1a', padding: { x: 8, y: 4 }
        }).setOrigin(0, 1).setInteractive({ useHandCursor: true });

        backBtn.on('pointerover', () => backBtn.setColor('#d4a574'));
        backBtn.on('pointerout', () => backBtn.setColor('#8b6f47'));
        backBtn.on('pointerup', () => {
            this.scene.start('HeadquartersScene', {
                character: this.character,
                background: this.background,
                trait: this.trait
            });
        });
    }
}
