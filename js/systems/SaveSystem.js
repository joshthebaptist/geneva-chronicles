const SaveSystem = {
    SAVE_KEY: 'geneva_chronicles_save',

    save(data) {
        try {
            const saveData = {
                version: 1,
                timestamp: Date.now(),
                chapter: data.chapter || 1,
                playerName: data.playerName || '',
                character: data.character || null,
                background: data.background || null,
                trait: data.trait || null,
                cluesFound: data.cluesFound || [],
                completedMissions: data.completedMissions || [],
                relationshipCalvin: data.relationshipCalvin || 0,
                relationshipJoshua: data.relationshipJoshua || 0,
                currentScene: data.currentScene || 'MenuScene'
            };
            localStorage.setItem(this.SAVE_KEY, JSON.stringify(saveData));
            return true;
        } catch (e) {
            console.warn('Save failed:', e);
            return false;
        }
    },

    load() {
        try {
            const raw = localStorage.getItem(this.SAVE_KEY);
            if (!raw) return null;
            const data = JSON.parse(raw);
            if (data.version !== 1) return null;
            return data;
        } catch (e) {
            console.warn('Load failed:', e);
            return null;
        }
    },

    hasSave() {
        return localStorage.getItem(this.SAVE_KEY) !== null;
    },

    deleteSave() {
        localStorage.removeItem(this.SAVE_KEY);
    },

    showSaveIndicator(scene) {
        const el = document.getElementById('save-indicator');
        if (el) {
            el.classList.add('visible');
            scene.time.delayedCall(1500, () => {
                el.classList.remove('visible');
            });
        }
    }
};
