class DialogueScene extends Phaser.Scene {
    constructor() {
        super({ key: 'DialogueScene' });
    }

    init(data) {
        this.dialogueData = data;
        this.callbackScene = data.callbackScene || null;
        this.speaker = data.speaker || 'narrator';
        this.lines = data.lines || [];
        this.options = data.options || null;
        this.onComplete = data.onComplete || null;
        this.currentLine = 0;
        this.textSpeed = data.textSpeed || 35;
        this.characterData = data.characterData || {};
    }

    create() {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        this.cameras.main.setBackgroundColor(0x000000, 0.7);

        this.dimBg = this.add.graphics();
        this.dimBg.fillStyle(0x000000, 0.7);
        this.dimBg.fillRect(0, 0, w, h);

        this.dialogBg = this.add.graphics();
        this.dialogBg.fillStyle(0x0d0d0d, 0.95);
        this.dialogBg.fillRoundedRect(40, h - 200, w - 80, 170, 10);
        this.dialogBg.lineStyle(2, 0xd4a574, 0.6);
        this.dialogBg.strokeRoundedRect(40, h - 200, w - 80, 170, 10);

        const speakerColors = {
            calvin: '#4a7ab5',
            joshua: '#5ca84a',
            narrator: '#8b6f47',
            player: '#d4a574'
        };

        this.speakerName = this.add.text(60, h - 190, '', {
            fontFamily: 'MedievalSharp, serif', fontSize: '18px',
            color: speakerColors[this.speaker] || '#8b6f47'
        });

        this.dialogueText = this.add.text(60, h - 160, '', {
            fontFamily: 'Crimson Text', fontSize: '16px',
            color: '#e0d5c0', wordWrap: { width: w - 140 }, lineSpacing: 4
        });

        this.continueHint = this.add.text(w - 60, h - 20, 'Click to continue', {
            fontFamily: 'Crimson Text', fontSize: '12px', color: '#4a4a4a', fontStyle: 'italic'
        }).setOrigin(1, 0.5);

        this.tweens.add({ targets: this.continueHint, alpha: 0.3, yoyo: true, repeat: -1, duration: 800 });

        this.typewriterTimer = null;
        this.charIndex = 0;
        this.isTyping = false;

        this.showLine();

        this.input.on('pointerdown', () => this.advance());
        this.input.keyboard.on('keydown-SPACE', () => this.advance());
        this.input.keyboard.on('keydown-ENTER', () => this.advance());
    }

    showLine() {
        if (this.currentLine >= this.lines.length) {
            if (this.options) {
                this.showOptions();
            } else {
                this.closeDialogue();
            }
            return;
        }

        const line = this.lines[this.currentLine];
        const speakerColors = {
            calvin: '#4a7ab5',
            joshua: '#5ca84a',
            narrator: '#8b6f47',
            player: '#d4a574'
        };

        if (typeof line === 'object') {
            this.speakerName.setText(line.speaker || '');
            this.speakerName.setColor(speakerColors[line.speaker] || '#8b6f47');
            this.currentText = line.text || '';
        } else {
            this.speakerName.setText('');
            this.currentText = line;
        }

        this.dialogueText.setText('');
        this.charIndex = 0;
        this.isTyping = true;

        if (this.typewriterTimer) this.typewriterTimer.remove();
        this.typewriterTimer = this.time.addEvent({
            delay: this.textSpeed,
            callback: () => {
                if (this.charIndex < this.currentText.length) {
                    this.dialogueText.setText(this.currentText.substring(0, this.charIndex + 1));
                    this.charIndex++;
                } else {
                    this.isTyping = false;
                    if (this.typewriterTimer) this.typewriterTimer.remove();
                }
            },
            repeat: this.currentText.length - 1
        });

        if (this.currentLine > 0 && this.lines.length > 1) {
            this.cameras.main.shake(50, 0.003);
        }
    }

    advance() {
        if (this.isTyping) {
            if (this.typewriterTimer) this.typewriterTimer.remove();
            this.dialogueText.setText(this.currentText);
            this.isTyping = false;
            return;
        }

        this.currentLine++;
        this.showLine();
    }

    showOptions() {
        const w = this.sys.game.config.width;
        const h = this.sys.game.config.height;

        this.dialogueText.setText('');
        this.speakerName.setText('What do you do?');
        this.speakerName.setColor('#d4a574');

        this.continueHint.setVisible(false);

        let yOffset = h - 160;
        this.optionButtons = [];

        this.options.forEach((opt, i) => {
            const btnBg = this.add.graphics();
            btnBg.fillStyle(0x1a1a1a, 0.9);
            btnBg.fillRoundedRect(60, yOffset, w - 130, 35, 5);
            btnBg.lineStyle(1, 0x333333, 1);
            btnBg.strokeRoundedRect(60, yOffset, w - 130, 35, 5);

            const btnText = this.add.text(80, yOffset + 17, opt.text, {
                fontFamily: 'Crimson Text', fontSize: '15px', color: '#e0d5c0'
            }).setOrigin(0, 0.5);

            btnBg.setInteractive(new Phaser.Geom.Rectangle(60, yOffset, w - 130, 35), Phaser.Geom.Rectangle.Contains);
            btnBg.on('pointerover', () => {
                btnBg.clear();
                btnBg.fillStyle(0x2a2a3e, 0.9);
                btnBg.fillRoundedRect(60, yOffset, w - 130, 35, 5);
                btnBg.lineStyle(1, 0xd4a574, 1);
                btnBg.strokeRoundedRect(60, yOffset, w - 130, 35, 5);
                btnText.setColor('#d4a574');
            });
            btnBg.on('pointerout', () => {
                btnBg.clear();
                btnBg.fillStyle(0x1a1a1a, 0.9);
                btnBg.fillRoundedRect(60, yOffset, w - 130, 35, 5);
                btnBg.lineStyle(1, 0x333333, 1);
                btnBg.strokeRoundedRect(60, yOffset, w - 130, 35, 5);
                btnText.setColor('#e0d5c0');
            });
            btnBg.on('pointerup', () => {
                this.cleanupOptions();
                if (opt.action) {
                    opt.action();
                } else {
                    this.closeDialogue();
                }
            });

            this.optionButtons.push(btnBg);
            this.optionButtons.push(btnText);

            yOffset += 40;
        });
    }

    cleanupOptions() {
        if (this.optionButtons) {
            this.optionButtons.forEach(b => b.destroy());
            this.optionButtons = [];
        }
    }

    closeDialogue() {
        this.cleanupOptions();
        if (this.typewriterTimer) this.typewriterTimer.remove();

        if (this.onComplete) {
            this.onComplete();
        }

        if (this.callbackScene) {
            this.scene.resume(this.callbackScene);
            this.scene.stop();
        } else {
            this.scene.resume('HeadquartersScene');
            this.scene.stop();
        }

        if (this.dialogueData && this.dialogueData.saveData) {
            SaveSystem.save({ ...this.dialogueData.saveData, currentScene: 'HeadquartersScene' });
        }
    }
}
