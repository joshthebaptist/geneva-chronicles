class CharacterCreatorScene extends Phaser.Scene {
    constructor() {
        super({ key: 'CharacterCreatorScene' });
    }

    create() {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        this.cameras.main.setBackgroundColor('#0a0a0a');

        this.state = {
            name: '',
            skinTone: GAME_DATA.skinTones[3],
            hairStyle: GAME_DATA.hairStyles[3],
            hairColor: GAME_DATA.hairColors[0],
            clothes: GAME_DATA.clothesColors[0],
            cloak: GAME_DATA.cloakColors[0],
            accessory: GAME_DATA.accessories[0],
            background: null,
            trait: null
        };

        this.step = 0;
        this.totalSteps = 3;

        this.createUI();
        this.showStep(0);
    }

    createUI() {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        this.titleText = this.add.text(w/2, 30, 'CREATE YOUR CHARACTER', {
            fontFamily: 'MedievalSharp, serif', fontSize: '28px', color: '#d4a574'
        }).setOrigin(0.5);

        this.stepText = this.add.text(w/2, 65, '', {
            fontFamily: 'Crimson Text', fontSize: '16px', color: '#8b6f47'
        }).setOrigin(0.5);

        this.previewContainer = this.add.container(w - 80, 160);

        this.previewBg = this.add.graphics();
        this.previewBg.fillStyle(0x1a1a1a, 0.5);
        this.previewBg.fillRoundedRect(-45, -55, 90, 110, 8);
        this.previewBg.lineStyle(1, 0xd4a574, 0.3);
        this.previewBg.strokeRoundedRect(-45, -55, 90, 110, 8);
        this.previewContainer.add(this.previewBg);

        this.previewSprite = this.add.image(0, 5, 'player').setScale(3);
        this.previewContainer.add(this.previewSprite);

        this.prevBtn = this.add.text(20, h - 30, '< Back', {
            fontFamily: 'Crimson Text', fontSize: '18px', color: '#8b6f47',
            backgroundColor: '#1a1a1a', padding: { x: 15, y: 8 }
        }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true }).setAlpha(0.3);

        this.nextBtn = this.add.text(w - 20, h - 30, 'Next >', {
            fontFamily: 'Crimson Text', fontSize: '18px', color: '#d4a574',
            backgroundColor: '#1a1a1a', padding: { x: 15, y: 8 }
        }).setOrigin(1, 0.5).setInteractive({ useHandCursor: true });

        this.prevBtn.on('pointerup', () => { if (this.step > 0) this.showStep(this.step - 1); });
        this.nextBtn.on('pointerup', () => { if (this.step < this.totalSteps - 1) this.showStep(this.step + 1); else this.finishCreation(); });

        this.optionsContainer = this.add.container(20, 90);
    }

    showStep(step) {
        this.step = step;
        this.optionsContainer.removeAll(true);
        this.stepText.setText(`Step ${step + 1} of ${this.totalSteps}`);

        this.prevBtn.setAlpha(step > 0 ? 1 : 0.3);
        this.nextBtn.setText(step < this.totalSteps - 1 ? 'Next >' : 'Begin Adventure');

        const w = this.sys.game.config.width;

        switch (step) {
            case 0: this.showAppearanceOptions(); break;
            case 1: this.showBackgroundOptions(); break;
            case 2: this.showTraitOptions(); break;
        }

        this.updatePreview();

        if (step >= 1 && !this.state.background) {
            this.nextBtn.setAlpha(0.3);
        } else if (step >= 2 && !this.state.trait) {
            this.nextBtn.setAlpha(0.3);
        } else {
            this.nextBtn.setAlpha(1);
        }
    }

    showAppearanceOptions() {
        this.addSection('Skin Tone', GAME_DATA.skinTones, 'skinTone', 0);
        this.addSection('Hair Style', GAME_DATA.hairStyles, 'hairStyle', 55);
        this.addSection('Hair Color', GAME_DATA.hairColors, 'hairColor', 110);
        this.addSection('Clothes', GAME_DATA.clothesColors, 'clothes', 165);
        this.addSection('Cloak', GAME_DATA.cloakColors, 'cloak', 220);
        this.addSection('Accessory', GAME_DATA.accessories, 'accessory', 275);
    }

    showBackgroundOptions() {
        this.addSection('Choose Your Background', GAME_DATA.backgrounds, 'background', 0, true);
    }

    showTraitOptions() {
        this.addSection('Choose Your Trait', GAME_DATA.traits, 'trait', 0, true);
    }

    addSection(label, items, stateKey, startY, isCard) {
        const w = this.sys.game.config.width - 200;

        if (!isCard) {
            const lbl = this.add.text(0, startY, label, {
                fontFamily: 'Crimson Text', fontSize: '14px', color: '#8b6f47',
                fontStyle: 'italic'
            });
            this.optionsContainer.add(lbl);
        }

        const optionsW = w;
        const itemH = isCard ? 60 : 28;

        items.forEach((item, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            const x = isCard ? 0 : col * 85;
            const y = (isCard ? 0 : startY + 22) + row * (itemH + 5);

            if (isCard) {
                const card = this.add.graphics();
                const cardW = Math.min(optionsW - 20, 500);
                const cardX = 0;
                const cardY = y + (i * (itemH + 8));

                card.fillStyle(0x1a1a1a, 0.8);
                card.fillRoundedRect(cardX, cardY, cardW, itemH, 6);
                card.lineStyle(1, 0x333333, 1);
                card.strokeRoundedRect(cardX, cardY, cardW, itemH, 6);

                const isSelected = this.state[stateKey] && this.state[stateKey].id === item.id;
                if (isSelected) {
                    card.clear();
                    card.fillStyle(0x2a2a3e, 0.9);
                    card.fillRoundedRect(cardX, cardY, cardW, itemH, 6);
                    card.lineStyle(2, 0xd4a574, 1);
                    card.strokeRoundedRect(cardX, cardY, cardW, itemH, 6);
                }

                const nameText = this.add.text(cardX + 12, cardY + 8, item.name, {
                    fontFamily: 'Crimson Text', fontSize: '17px', color: '#ffffff'
                });
                const descText = this.add.text(cardX + 12, cardY + 30, item.desc || '', {
                    fontFamily: 'Crimson Text', fontSize: '13px', color: '#8b6f47'
                });

                card.setInteractive(new Phaser.Geom.Rectangle(cardX, cardY, cardW, itemH), Phaser.Geom.Rectangle.Contains);
                card.on('pointerup', () => {
                    this.state[stateKey] = item;
                    this.showStep(this.step);
                });

                this.optionsContainer.add(card);
                this.optionsContainer.add(nameText);
                this.optionsContainer.add(descText);
            } else {
                const btnX = x;
                const btnY = y;
                const btnW = 80;
                const btnH = 22;

                const btn = this.add.graphics();
                const isSelected = this.state[stateKey] && this.state[stateKey].id === item.id;

                if (isSelected) {
                    btn.fillStyle(0x2a2a3e, 1);
                    btn.fillRoundedRect(btnX, btnY, btnW, btnH, 4);
                    btn.lineStyle(1, 0xd4a574, 1);
                    btn.strokeRoundedRect(btnX, btnY, btnW, btnH, 4);
                } else {
                    btn.fillStyle(0x1a1a1a, 0.8);
                    btn.fillRoundedRect(btnX, btnY, btnW, btnH, 4);
                    btn.lineStyle(1, 0x333333, 1);
                    btn.strokeRoundedRect(btnX, btnY, btnW, btnH, 4);
                }

                const txt = this.add.text(btnX + btnW/2, btnY + btnH/2, item.name, {
                    fontFamily: 'Crimson Text', fontSize: '11px', color: item.color || '#ffffff'
                }).setOrigin(0.5);

                if (item.color) {
                    const colorDot = this.add.circle(btnX + 12, btnY + btnH/2, 5, parseInt(item.color.slice(1), 16));
                    this.optionsContainer.add(colorDot);
                }

                btn.setInteractive(new Phaser.Geom.Rectangle(btnX, btnY, btnW, btnH), Phaser.Geom.Rectangle.Contains);
                btn.on('pointerup', () => {
                    this.state[stateKey] = item;
                    this.showStep(this.step);
                });

                this.optionsContainer.add(btn);
                this.optionsContainer.add(txt);
            }
        });
    }

    updatePreview() {
        const s = this.state;
        PixelGenerator.generatePlayerTexture(this, {
            skinColor: s.skinTone.color,
            hairColor: s.hairColor.color,
            clothesColor: s.clothes.color,
            cloakColor: s.cloak.color,
            hairStyle: s.hairStyle.id,
            accessory: s.accessory.id
        });
        if (this.previewSprite) this.previewSprite.setTexture('player');
    }

    finishCreation() {
        const s = this.state;
        const charData = {
            skinTone: s.skinTone.id,
            skinColor: s.skinTone.color,
            hairStyle: s.hairStyle.id,
            hairColor: s.hairColor.id,
            hairColorValue: s.hairColor.color,
            clothes: s.clothes.id,
            clothesColor: s.clothes.color,
            cloak: s.cloak.id,
            cloakColor: s.cloak.color,
            accessory: s.accessory.id
        };

        SaveSystem.save({
            chapter: 1,
            playerName: s.name || 'Seeker',
            character: charData,
            background: s.background ? s.background.id : 'scholar',
            trait: s.trait ? s.trait.id : 'observant',
            cluesFound: [],
            completedMissions: [],
            relationshipCalvin: 10,
            relationshipJoshua: 10,
            currentScene: 'HeadquartersScene'
        });

        this.scene.start('HeadquartersScene', {
            firstVisit: true,
            character: charData,
            background: s.background ? s.background.id : 'scholar',
            trait: s.trait ? s.trait.id : 'observant'
        });
    }
}
