const PixelGenerator = {
    PX: 3,
    W: 16,
    H: 24,

    generatePlayerTexture(scene, options) {
        if (scene.textures.exists('player')) {
            scene.textures.remove('player');
        }
        const w = this.W * this.PX;
        const h = this.H * this.PX;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;

        const skin = options.skinColor || '#d4a574';
        const hair = options.hairColor || '#5c3a1e';
        const clothes = options.clothesColor || '#2c3e50';
        const cloak = options.cloakColor || null;
        const hairStyle = options.hairStyle || 'medium';
        const accessory = options.accessory || 'none';

        const skinDarker = this.darken(skin, 0.7);
        const hairDarker = this.darken(hair, 0.7);
        const clothesDarker = this.darken(clothes, 0.8);

        const px = this.PX;

        for (let y = 0; y < this.H; y++) {
            for (let x = 0; x < this.W; x++) {
                const color = this.getPixel(x, y, skin, skinDarker, hair, hairDarker, clothes, clothesDarker, hairStyle, cloak, accessory, options);
                if (color) {
                    ctx.fillStyle = color;
                    ctx.fillRect(x * px, y * px, px, px);
                }
            }
        }

        const tex = scene.textures.addCanvas('player', canvas);
        return tex;
    },

    generateNPCTexture(scene, id, skinColor, hairColor, clothesColor, hairStyle) {
        if (scene.textures.exists(id)) {
            scene.textures.remove(id);
        }
        const w = this.W * this.PX;
        const h = this.H * this.PX;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;

        const skin = skinColor || '#d4a574';
        const hair = hairColor || '#5c3a1e';
        const clothes = clothesColor || '#2c3e50';
        const skinDarker = this.darken(skin, 0.7);
        const hairDarker = this.darken(hair, 0.7);
        const clothesDarker = this.darken(clothes, 0.8);

        const px = this.PX;

        for (let y = 0; y < this.H; y++) {
            for (let x = 0; x < this.W; x++) {
                const color = this.getPixel(x, y, skin, skinDarker, hair, hairDarker, clothes, clothesDarker, hairStyle || 'medium', null, 'none', {});
                if (color) {
                    ctx.fillStyle = color;
                    ctx.fillRect(x * px, y * px, px, px);
                }
            }
        }

        const tex = scene.textures.addCanvas(id, canvas);
        return tex;
    },

    getPixel(x, y, skin, skinDark, hair, hairDark, cloth, clothDark, hairStyle, cloak, accessory, options) {
        const C = { x, y };

        const headTop = 2, headBottom = 10;
        const bodyTop = 10, bodyBottom = 18;
        const legTop = 18, legBottom = 24;

        if (C.y >= legTop && C.y < legBottom) return this.getLegPixel(C, cloth, clothDark, legTop);
        if (C.y >= bodyTop && C.y < bodyBottom) return this.getBodyPixel(C, cloth, clothDark, cloak);
        if (C.y >= headTop && C.y < headBottom) return this.getHeadPixel(C, skin, skinDark, hair, hairDark, hairStyle, accessory, options);

        return null;
    },

    getHeadPixel(C, skin, skinDark, hair, hairDark, hairStyle, accessory, options) {
        const cx = 7, cy = 5, cy2 = 6;

        const hairPixels = this.getHairPixels(C, hairStyle);
        if (hairPixels) return hairPixels;

        if (C.y === cy || C.y === cy2) {
            if (C.x === 5) return '#000'; // eye
            if (C.x === 9) return '#000'; // eye
        }

        if (C.y === cy2 + 2 && C.x >= 6 && C.x <= 9 && (C.x === 6 || C.x === 9)) return skinDark;

        if (C.x >= 4 && C.x <= 11 && C.y >= 2 && C.y <= 9) return skin;

        return null;
    },

    getHairPixels(C, hairStyle) {
        const hair = '#3e2723';

        switch (hairStyle) {
            case 'short':
                if ((C.y === 1 && C.x >= 5 && C.x <= 10) ||
                    (C.y === 2 && C.x >= 4 && C.x <= 11)) return hair;
                break;
            case 'medium':
                if ((C.y === 1 && C.x >= 4 && C.x <= 11) ||
                    (C.y === 2 && C.x >= 3 && C.x <= 12) ||
                    (C.y === 3 && C.x >= 3 && C.x <= 12 && (C.x <= 4 || C.x >= 11))) return hair;
                break;
            case 'long':
                if ((C.y >= 0 && C.y <= 2 && C.x >= 4 && C.x <= 11) ||
                    (C.y >= 3 && C.y <= 11 && (C.x === 3 || C.x === 12)) ||
                    (C.y === 10 && (C.x <= 4 || C.x >= 11))) return hair;
                break;
            case 'curly':
                if ((C.y === 1 && C.x >= 5 && C.x <= 10) ||
                    (C.y === 2 && C.x >= 3 && C.x <= 12) ||
                    (C.y === 3 && C.x >= 3 && C.x <= 12 && C.x % 2 === 0)) return hair;
                break;
            case 'tied':
                if ((C.y === 1 && C.x >= 5 && C.x <= 10) ||
                    (C.y === 2 && C.x >= 4 && C.x <= 11) ||
                    (C.y === 3 && (C.x <= 4 || C.x >= 11))) return hair;
                if (C.y >= 4 && C.y <= 8 && C.x === 12) return hair;
                break;
            case 'fluffy':
                if ((C.y === 0 && C.x >= 5 && C.x <= 10) ||
                    (C.y === 1 && C.x >= 3 && C.x <= 12) ||
                    (C.y === 2 && C.x >= 3 && C.x <= 12) ||
                    (C.y === 3 && (C.x <= 4 || C.x >= 11))) return hair;
                break;
        }
        return null;
    },

    getBodyPixel(C, cloth, clothDark, cloak) {
        if (C.y === 10) {
            if (C.x >= 5 && C.x <= 10) return cloth;
            return null;
        }
        if (C.y === 11 || C.y === 12) {
            if (C.x >= 4 && C.x <= 11) return cloth;
            return null;
        }
        if (C.y === 13 || C.y === 14) {
            if (C.x >= 4 && C.x <= 11) return C.x % 2 === 0 ? cloth : clothDark;
            return null;
        }
        if (C.y === 15 || C.y === 16) {
            if (C.x >= 5 && C.x <= 10) return cloth;
            return null;
        }
        if (C.y === 17) {
            if (C.x >= 6 && C.x <= 9) return cloth;
            return null;
        }

        if (cloak && C.y >= 9 && C.y <= 16 && (C.x <= 5 || C.x >= 10)) {
            if (C.y === 9 && (C.x === 5 || C.x === 10)) return cloak;
            if (C.y >= 10 && C.y <= 16 && (C.x <= 6 || C.x >= 9)) {
                if (C.x >= 3 && C.x <= 12) return cloak;
            }
        }

        return null;
    },

    getLegPixel(C, cloth, clothDark, legTop) {
        const relY = C.y - legTop;
        if (relY < 3) {
            if (C.x >= 5 && C.x <= 7) return clothDark;
            if (C.x >= 8 && C.x <= 10) return clothDark;
            return null;
        }
        if (relY >= 3 && relY < 6) {
            if (C.x >= 6 && C.x <= 7) return clothDark;
            if (C.x >= 8 && C.x <= 9) return clothDark;
            return null;
        }
        return null;
    },

    darken(hex, factor) {
        const r = parseInt(hex.slice(1,3), 16);
        const g = parseInt(hex.slice(3,5), 16);
        const b = parseInt(hex.slice(5,7), 16);
        return `#${Math.floor(r*factor).toString(16).padStart(2,'0')}${Math.floor(g*factor).toString(16).padStart(2,'0')}${Math.floor(b*factor).toString(16).padStart(2,'0')}`;
    },

    lighten(hex, factor) {
        const r = parseInt(hex.slice(1,3), 16);
        const g = parseInt(hex.slice(3,5), 16);
        const b = parseInt(hex.slice(5,7), 16);
        return `#${Math.min(255,Math.floor(r*factor)).toString(16).padStart(2,'0')}${Math.min(255,Math.floor(g*factor)).toString(16).padStart(2,'0')}${Math.min(255,Math.floor(b*factor)).toString(16).padStart(2,'0')}`;
    }
};
