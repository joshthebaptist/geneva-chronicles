class HeadquartersScene extends Phaser.Scene {
    constructor() {
        super({ key: 'HeadquartersScene' });
    }

    init(data) {
        this.firstVisit = data.firstVisit || false;
        this.character = data.character || null;
        this.background = data.background || 'scholar';
        this.trait = data.trait || 'observant';
        this.loadedSave = data.loadedSave || null;

        if (this.loadedSave) {
            this.character = this.loadedSave.character;
            this.background = this.loadedSave.background;
            this.trait = this.loadedSave.trait;
        }
    }

    create() {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        this.cameras.main.setBackgroundColor('#0a0a0a');

        this.drawRoom(w, h);

        this.add.text(w/2, 18, "Calvin's Study", {
            fontFamily: 'MedievalSharp, serif', fontSize: '20px', color: '#d4a574'
        }).setOrigin(0.5);

        this.add.text(w/2, h - 8, 'Geneva Chronicles — Chapter 1: The Vanishing Pages', {
            fontFamily: 'Crimson Text', fontSize: '10px', color: '#4a4a4a'
        }).setOrigin(0.5);

        this.calvinSprite = this.add.image(w/2 - 130, 280, 'calvin').setScale(5);
        this.joshuaSprite = this.add.image(w/2 + 130, 280, 'joshua').setScale(5);

        this.add.text(w/2 - 130, 370, 'John Calvin', {
            fontFamily: 'Crimson Text', fontSize: '13px', color: '#4a7ab5'
        }).setOrigin(0.5);
        this.add.text(w/2 + 130, 370, 'Joshua of Geneva', {
            fontFamily: 'Crimson Text', fontSize: '13px', color: '#5ca84a'
        }).setOrigin(0.5);

        this.playerSprite = this.add.image(w/2, 420, 'player').setScale(4).setAlpha(0);
        this.tweens.add({ targets: this.playerSprite, alpha: 1, duration: 800, delay: 300 });

        this.addClueBoard(w, h);

        this.drawInteractionZones(w, h);

        if (this.firstVisit) this.showIntroDialogue();
    }

    drawRoom(w, h) {
        const g = this.add.graphics();

        g.fillStyle(0x1a1410, 1);
        g.fillRect(0, 0, w, h);

        g.fillStyle(0x2a1f15, 1);
        g.fillRect(0, 380, w, 100);

        g.lineStyle(1, 0x3a2f25, 0.5);
        g.lineBetween(0, 380, w, 380);

        for (let i = 0; i < 8; i++) {
            const x = 30 + i * 80;
            g.fillStyle(0x3a2a1a, 0.6);
            g.fillRect(x, 50, 60, 90);
            g.lineStyle(1, 0x5a4a3a, 0.3);
            g.strokeRect(x, 50, 60, 90);
            g.fillStyle(0x1a1410, 0.8);
            g.fillRect(x + 5, 55, 50, 80);
        }

        g.fillStyle(0x3a2f25, 0.5);
        g.fillRect(w - 220, 60, 200, 250);
        g.lineStyle(1, 0x5a4a3a, 0.3);
        g.strokeRect(w - 220, 60, 200, 250);

        g.fillStyle(0x2a1f15, 0.8);
        g.fillCircle(w/2, 390, 60);
        g.fillStyle(0x1a1410, 0.8);
        g.fillCircle(w/2, 390, 45);

        g.fillStyle(0x3a2a1a, 0.4);
        for (let i = 0; i < 3; i++) {
            g.fillRect(100 + i * 200, 395, 120, 5);
        }
    }

    addClueBoard(w, h) {
        this.clueBoard = this.add.graphics();
        this.clueBoard.fillStyle(0x1a1410, 0.6);
        this.clueBoard.fillRoundedRect(w - 230, 68, 200, 235, 4);
        this.clueBoard.lineStyle(1, 0x5a4a3a, 0.4);
        this.clueBoard.strokeRoundedRect(w - 230, 68, 200, 235, 4);

        this.add.text(w - 130, 75, 'Clue Board', {
            fontFamily: 'MedievalSharp, serif', fontSize: '13px', color: '#8b6f47'
        }).setOrigin(0.5);

        this.clueTexts = [];
        this.updateClueBoard();
    }

    updateClueBoard() {
        if (this.clueTexts) this.clueTexts.forEach(t => t.destroy());

        const save = SaveSystem.load() || {};
        const clues = save.cluesFound || [];
        this.clueTexts = [];

        if (clues.length === 0) {
            const t = this.add.text(this.sys.game.config.width - 130, 100, 'No clues yet...', {
                fontFamily: 'Crimson Text', fontSize: '11px', color: '#4a4a4a', fontStyle: 'italic'
            }).setOrigin(0.5);
            this.clueTexts.push(t);
        } else {
            clues.forEach((clue, i) => {
                const t = this.add.text(this.sys.game.config.width - 220, 100 + i * 22, '\u2022 ' + clue, {
                    fontFamily: 'Crimson Text', fontSize: '11px', color: '#d4a574',
                    wordWrap: { width: 180 }
                });
                this.clueTexts.push(t);
            });
        }
    }

    drawInteractionZones(w, h) {
        const calvinZone = this.add.graphics();
        calvinZone.fillStyle(0x4a7ab5, 0.08);
        calvinZone.fillRoundedRect(w/2 - 200, 220, 140, 170, 8);
        calvinZone.lineStyle(1, 0x4a7ab5, 0.3);
        calvinZone.strokeRoundedRect(w/2 - 200, 220, 140, 170, 8);
        calvinZone.setInteractive(new Phaser.Geom.Rectangle(w/2 - 200, 220, 140, 170), Phaser.Geom.Rectangle.Contains);
        calvinZone.on('pointerover', () => { calvinZone.clear(); calvinZone.fillStyle(0x4a7ab5, 0.15); calvinZone.fillRoundedRect(w/2 - 200, 220, 140, 170, 8); calvinZone.lineStyle(1, 0x4a7ab5, 0.6); calvinZone.strokeRoundedRect(w/2 - 200, 220, 140, 170, 8); });
        calvinZone.on('pointerout', () => { calvinZone.clear(); calvinZone.fillStyle(0x4a7ab5, 0.08); calvinZone.fillRoundedRect(w/2 - 200, 220, 140, 170, 8); calvinZone.lineStyle(1, 0x4a7ab5, 0.3); calvinZone.strokeRoundedRect(w/2 - 200, 220, 140, 170, 8); });
        calvinZone.on('pointerup', () => this.talkToCalvin());

        const joshuaZone = this.add.graphics();
        joshuaZone.fillStyle(0x5ca84a, 0.08);
        joshuaZone.fillRoundedRect(w/2 + 60, 220, 140, 170, 8);
        joshuaZone.lineStyle(1, 0x5ca84a, 0.3);
        joshuaZone.strokeRoundedRect(w/2 + 60, 220, 140, 170, 8);
        joshuaZone.setInteractive(new Phaser.Geom.Rectangle(w/2 + 60, 220, 140, 170), Phaser.Geom.Rectangle.Contains);
        joshuaZone.on('pointerover', () => { joshuaZone.clear(); joshuaZone.fillStyle(0x5ca84a, 0.15); joshuaZone.fillRoundedRect(w/2 + 60, 220, 140, 170, 8); joshuaZone.lineStyle(1, 0x5ca84a, 0.6); joshuaZone.strokeRoundedRect(w/2 + 60, 220, 140, 170, 8); });
        joshuaZone.on('pointerout', () => { joshuaZone.clear(); joshuaZone.fillStyle(0x5ca84a, 0.08); joshuaZone.fillRoundedRect(w/2 + 60, 220, 140, 170, 8); joshuaZone.lineStyle(1, 0x5ca84a, 0.3); joshuaZone.strokeRoundedRect(w/2 + 60, 220, 140, 170, 8); });
        joshuaZone.on('pointerup', () => this.talkToJoshua());

        const missionZone = this.add.graphics();
        missionZone.fillStyle(0xd4a574, 0.08);
        missionZone.fillRoundedRect(w/2 - 60, 140, 120, 50, 8);
        missionZone.lineStyle(1, 0xd4a574, 0.3);
        missionZone.strokeRoundedRect(w/2 - 60, 140, 120, 50, 8);
        missionZone.setInteractive(new Phaser.Geom.Rectangle(w/2 - 60, 140, 120, 50), Phaser.Geom.Rectangle.Contains);
        missionZone.on('pointerover', () => { missionZone.clear(); missionZone.fillStyle(0xd4a574, 0.15); missionZone.fillRoundedRect(w/2 - 60, 140, 120, 50, 8); missionZone.lineStyle(1, 0xd4a574, 0.6); missionZone.strokeRoundedRect(w/2 - 60, 140, 120, 50, 8); });
        missionZone.on('pointerout', () => { missionZone.clear(); missionZone.fillStyle(0xd4a574, 0.08); missionZone.fillRoundedRect(w/2 - 60, 140, 120, 50, 8); missionZone.lineStyle(1, 0xd4a574, 0.3); missionZone.strokeRoundedRect(w/2 - 60, 140, 120, 50, 8); });
        missionZone.on('pointerup', () => this.startInvestigation());

        this.add.text(w/2, 148, 'Current Mission', {
            fontFamily: 'Crimson Text', fontSize: '11px', color: '#d4a574'
        }).setOrigin(0.5);
        this.add.text(w/2, 168, 'The Vanishing Pages', {
            fontFamily: 'Crimson Text', fontSize: '13px', color: '#ffffff', fontStyle: 'italic'
        }).setOrigin(0.5);

        this.add.text(w/2 - 130, 405, '[ Talk ]', {
            fontFamily: 'Crimson Text', fontSize: '11px', color: '#4a7ab5'
        }).setOrigin(0.5);
        this.add.text(w/2 + 130, 405, '[ Talk ]', {
            fontFamily: 'Crimson Text', fontSize: '11px', color: '#5ca84a'
        }).setOrigin(0.5);

        this.addSaveButton(w, h);
    }

    addSaveButton(w, h) {
        const saveBtn = this.add.text(w - 10, h - 30, 'Save & Exit', {
            fontFamily: 'Crimson Text', fontSize: '12px', color: '#8b6f47',
            backgroundColor: '#1a1a1a', padding: { x: 8, y: 4 }
        }).setOrigin(1, 0.5).setInteractive({ useHandCursor: true });

        saveBtn.on('pointerover', () => saveBtn.setColor('#d4a574'));
        saveBtn.on('pointerout', () => saveBtn.setColor('#8b6f47'));
        saveBtn.on('pointerup', () => {
            const existing = SaveSystem.load() || {};
            SaveSystem.save({
                chapter: 1,
                playerName: existing.playerName || 'Seeker',
                character: this.character,
                background: this.background,
                trait: this.trait,
                cluesFound: existing.cluesFound || [],
                completedMissions: existing.completedMissions || [],
                relationshipCalvin: existing.relationshipCalvin || 10,
                relationshipJoshua: existing.relationshipJoshua || 10,
                currentScene: 'HeadquartersScene'
            });
            SaveSystem.showSaveIndicator(this);
            this.time.delayedCall(800, () => { this.scene.start('MenuScene'); });
        });
    }

    showIntroDialogue() {
        this.scene.pause();
        this.scene.launch('DialogueScene', {
            callbackScene: 'HeadquartersScene',
            speaker: 'narrator',
            lines: [
                { speaker: 'John Calvin', text: GAME_DATA.dialogues.intro.calvin[0] },
                { speaker: 'John Calvin', text: GAME_DATA.dialogues.intro.calvin[1] },
                { speaker: 'John Calvin', text: GAME_DATA.dialogues.intro.calvin[2] },
                { speaker: 'John Calvin', text: GAME_DATA.dialogues.intro.calvin[3] },
                { speaker: 'John Calvin', text: GAME_DATA.dialogues.intro.calvin[4] },
                { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.intro.joshua[0] },
                { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.intro.joshua[1] },
                { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.intro.joshua[2] },
                { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.intro.joshua[3] },
                { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.intro.joshua[4] },
                { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.intro.joshua[5] }
            ],
            onComplete: () => {
                this.scene.resume('HeadquartersScene');
            }
        });
    }

    talkToCalvin() {
        this.scene.pause();
        const save = SaveSystem.load() || {};
        const rel = save.relationshipCalvin || 10;
        const lines = [
            { speaker: 'John Calvin', text: GAME_DATA.dialogues.headquarters.calvin_greetings[Phaser.Math.Between(0, 3)] },
            { speaker: 'John Calvin', text: GAME_DATA.dialogues.headquarters.calvin_advice[Phaser.Math.Between(0, 3)] }
        ];
        if (rel > 15) {
            lines.push({ speaker: 'John Calvin', text: GAME_DATA.dialogues.headquarters.calvin_about_joshua[Phaser.Math.Between(0, 3)] });
        }
        this.scene.launch('DialogueScene', {
            callbackScene: 'HeadquartersScene',
            speaker: 'calvin',
            lines: lines,
            onComplete: () => { this.scene.resume('HeadquartersScene'); }
        });
    }

    talkToJoshua() {
        this.scene.pause();
        const save = SaveSystem.load() || {};
        const rel = save.relationshipJoshua || 10;
        const lines = [
            { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.headquarters.joshua_greetings[Phaser.Math.Between(0, 3)] },
            { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.headquarters.joshua_advice[Phaser.Math.Between(0, 3)] }
        ];
        if (rel > 15) {
            lines.push({ speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.headquarters.joshua_about_calvin[Phaser.Math.Between(0, 3)] });
        }
        this.scene.launch('DialogueScene', {
            callbackScene: 'HeadquartersScene',
            speaker: 'joshua',
            lines: lines,
            onComplete: () => { this.scene.resume('HeadquartersScene'); }
        });
    }

    startInvestigation() {
        this.scene.pause();
        this.scene.launch('DialogueScene', {
            callbackScene: 'HeadquartersScene',
            speaker: 'narrator',
            lines: [
                { speaker: 'John Calvin', text: GAME_DATA.dialogues.chapter1.mission_brief.calvin[0] },
                { speaker: 'John Calvin', text: GAME_DATA.dialogues.chapter1.mission_brief.calvin[1] },
                { speaker: 'John Calvin', text: GAME_DATA.dialogues.chapter1.mission_brief.calvin[2] },
                { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.chapter1.mission_brief.joshua[0] },
                { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.chapter1.mission_brief.joshua[1] },
                { speaker: 'Joshua of Geneva', text: GAME_DATA.dialogues.chapter1.mission_brief.joshua[2] }
            ],
            options: [
                { text: 'Search the printing district', action: () => this.goInvestigate() },
                { text: 'Examine the parchment symbol', action: () => this.goInvestigate() },
                { text: 'Question witnesses nearby', action: () => this.goInvestigate() }
            ],
            onComplete: () => { if (this.scene.isPaused('HeadquartersScene')) this.scene.resume('HeadquartersScene'); }
        });
    }

    goInvestigate() {
        const data = {
            character: this.character,
            background: this.background,
            trait: this.trait
        };
        this.scene.stop('DialogueScene');
        this.scene.start('InvestigationScene', data);
    }
}
