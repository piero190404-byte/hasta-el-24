(() => {
    "use strict";

    /* =========================================================
       SURIMUNDO V10.1
       CASITA ILUSTRADA + ESTADOS DE SURICATIN
    ========================================================= */

    const STORAGE_KEY = "surimundo-2026-v1";

    const ASSETS = {
        portada: "stickers/PORTADA.png",
        pareja: "stickers/PAREJA.png",
        abrazo: "stickers/Abrazo navideño entre amigos-2.png",
        besitos: "stickers/Suricata y tamalito celebran la Navidad-4.png",
        dormir: "stickers/Sueños navideños junto a la ventana-5.png",
        regalos: "stickers/Regalos navideños bajo el árbol-1.png",
        arbol: "stickers/Navidad acogedora junto al árbol-3.png",

        rooms: {
            sala: "surimundo/rooms/sala.png",
            cocina: "surimundo/rooms/cocina.png",
            dormitorio: "surimundo/rooms/dormitorio.png",
            bano: "surimundo/rooms/bano.png",
            juegos: "surimundo/rooms/juegos.png",
            amor: "surimundo/rooms/amor.png"
        },

        character: {
            feliz: "surimundo/personaje/feliz.png",
            comiendo: "surimundo/personaje/comiendo.png",
            durmiendo: "surimundo/personaje/durmiendo.png",
            bano: "surimundo/personaje/bano.png",
            beso: "surimundo/personaje/beso.png",
            jugando: "surimundo/personaje/jugando.png"
        }
    };

    const FALLBACK_ROOM = {
        sala: ASSETS.pareja,
        cocina: ASSETS.pareja,
        dormitorio: ASSETS.dormir,
        bano: ASSETS.pareja,
        juegos: ASSETS.regalos,
        amor: ASSETS.besitos
    };

    const FALLBACK_CHARACTER = {
        feliz: ASSETS.pareja,
        comiendo: ASSETS.regalos,
        durmiendo: ASSETS.dormir,
        bano: ASSETS.pareja,
        beso: ASSETS.besitos,
        jugando: ASSETS.abrazo
    };

    const FOODS = [
        { id: "pizza", emoji: "🍕", name: "Pizza", price: 15, value: 26 },
        { id: "tamal", emoji: "🫔", name: "Tamalito", price: 10, value: 22 },
        { id: "chocolate", emoji: "🍫", name: "Chocolate", price: 12, value: 18 },
        { id: "galleta", emoji: "🍪", name: "Galletitas", price: 5, value: 12 },
        { id: "leche", emoji: "🥛", name: "Lechita", price: 6, value: 14 },
        { id: "fresa", emoji: "🍓", name: "Fresitas", price: 8, value: 16 }
    ];

    const DECORATIONS = [
        { id: "arbol", emoji: "🎄", name: "Arbolito navideño", price: 40 },
        { id: "oso", emoji: "🧸", name: "Osito de peluche", price: 25 },
        { id: "planta", emoji: "🪴", name: "Plantita", price: 20 },
        { id: "cuadro", emoji: "🖼️", name: "Nuestro retrato", price: 35 },
        { id: "estrella", emoji: "🌟", name: "Estrella dorada", price: 50 },
        { id: "regalo", emoji: "🎁", name: "Regalo decorativo", price: 30 },
        { id: "luna", emoji: "🌙", name: "Lamparita lunar", price: 45 },
        { id: "flores", emoji: "💐", name: "Flores para Tamalito", price: 30 }
    ];

    const REWARDS = [
        { id: "besos", emoji: "😘", name: "20 besitos", price: 20 },
        { id: "abrazo", emoji: "🫂", name: "Abrazo infinito", price: 30 },
        { id: "choco", emoji: "🍫", name: "Chocolate favorito", price: 50 },
        { id: "pelicula", emoji: "🎬", name: "Tarde de películas", price: 80 },
        { id: "pizza", emoji: "🍕", name: "Cita con pizza", price: 100 },
        { id: "sorpresa", emoji: "🎁", name: "Regalo misterioso", price: 200 }
    ];

    const ACHIEVEMENTS = [
        { id: "inicio", emoji: "🌱", name: "Primer día en Surimundo", coins: 10, test: s => s.visits >= 1 },
        { id: "chef", emoji: "🍳", name: "Chef del amor", coins: 25, test: s => s.actions.feed >= 5 },
        { id: "mimitos", emoji: "💋", name: "Besitos infinitos", coins: 25, test: s => s.actions.kiss >= 10 },
        { id: "limpio", emoji: "🫧", name: "Suricatin limpito", coins: 20, test: s => s.actions.bath >= 5 },
        { id: "dormilon", emoji: "🌙", name: "Dulces sueños", coins: 20, test: s => s.actions.sleep >= 5 },
        { id: "decorador", emoji: "🏠", name: "Nuestro hogar", coins: 50, test: s => s.decorations.length >= 4 },
        { id: "comprador", emoji: "🎫", name: "Coleccionista de vales", coins: 30, test: s => s.claims.length >= 3 },
        { id: "semana", emoji: "📅", name: "Una semanita juntos", coins: 50, test: s => s.visits >= 7 },
        { id: "nivel5", emoji: "👑", name: "Maestro del cariño", coins: 75, test: s => s.xp >= 400 },
        { id: "navidad", emoji: "⭐", name: "Nuestra Navidad completa", coins: 500, test: s => s.rewards.filter(x => x.startsWith("gift-")).length === 24 }
    ];

    const ROOMS = {
        sala: {
            label: "Salita",
            emoji: "🏠",
            state: "feliz",
            welcome: "¡Bienvenida a nuestra salita, mi Tamalito!"
        },
        cocina: {
            label: "Cocina",
            emoji: "🍕",
            state: "comiendo",
            welcome: "¿Qué comidita preparamos hoy?"
        },
        dormitorio: {
            label: "Dormitorio",
            emoji: "🛏️",
            state: "durmiendo",
            welcome: "Aquí descansamos juntitos."
        },
        bano: {
            label: "Baño",
            emoji: "🛁",
            state: "bano",
            welcome: "¡Hora de las burbujitas!"
        },
        juegos: {
            label: "Juegos",
            emoji: "🧸",
            state: "jugando",
            welcome: "¡Vamos a divertirnos!"
        },
        amor: {
            label: "Amor",
            emoji: "💋",
            state: "beso",
            welcome: "Tengo mimitos y besitos para ti."
        }
    };

    /* =========================================================
       UTILIDADES
    ========================================================= */

    function safePath(path) {
        return String(path || "")
            .split("/")
            .map(encodeURIComponent)
            .join("/");
    }

    function clamp(v) {
        return Math.max(0, Math.min(100, v));
    }

    function levelOf(xp) {
        return 1 + Math.floor(xp / 100);
    }

    function nowPeruDate() {
        const parts = new Intl.DateTimeFormat("en-CA", {
            timeZone: "America/Lima",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).formatToParts(new Date());

        const o = {};
        parts.forEach(p => {
            if (p.type !== "literal") o[p.type] = p.value;
        });

        return `${o.year}-${o.month}-${o.day}`;
    }

    function showHearts(n = 25) {
        if (typeof lanzarCorazones === "function") {
            lanzarCorazones(n);
        }
    }

    function uid() {
        return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    }

    /* =========================================================
       ESTADO
    ========================================================= */

    const initialState = {
        coins: 100,
        xp: 0,
        hunger: 76,
        happiness: 84,
        hygiene: 85,
        energy: 90,
        love: 88,

        visits: 0,
        lastVisit: "",
        lastCare: "",
        lastDecay: Date.now(),

        room: "sala",
        charState: "feliz",
        message: "¡Hola, mi Tamalito! Te estaba esperando.",

        inventory: {
            galleta: 2,
            leche: 1,
            tamal: 1
        },

        decorations: [],
        achievements: [],
        claims: [],
        rewards: [],
        history: [],

        actions: {
            feed: 0,
            kiss: 0,
            bath: 0,
            sleep: 0,
            play: 0,
            pet: 0
        }
    };

    let state;

    try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
        state = raw
            ? {
                ...initialState,
                ...raw,
                inventory: { ...initialState.inventory, ...(raw.inventory || {}) },
                actions: { ...initialState.actions, ...(raw.actions || {}) }
            }
            : { ...initialState };
    } catch {
        state = { ...initialState };
    }

    function save() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {}
    }

    function logMovement(text) {
        state.history.unshift({
            id: uid(),
            text,
            at: new Date().toISOString()
        });
        state.history = state.history.slice(0, 100);
    }

    function gainCoins(amount, reason, rewardId) {
        if (rewardId && state.rewards.includes(rewardId)) return false;
        if (rewardId) state.rewards.push(rewardId);
        state.coins += amount;
        logMovement(`+${amount} SC · ${reason}`);
        save();
        return true;
    }

    function spendCoins(amount, reason) {
        if (state.coins < amount) return false;
        state.coins -= amount;
        logMovement(`-${amount} SC · ${reason}`);
        save();
        return true;
    }

    function dailyDecay() {
        const hours = Math.floor((Date.now() - state.lastDecay) / 3600000);
        if (hours < 1) return;

        const step = Math.min(hours, 24);

        state.hunger = Math.max(35, state.hunger - step * 2);
        state.hygiene = Math.max(40, state.hygiene - step * 1);
        state.happiness = Math.max(48, state.happiness - step * 1);
        state.energy = Math.max(45, state.energy - step * 1);

        state.lastDecay = Date.now();
        save();
    }

    function rewardDailyVisit() {
        const today = nowPeruDate();

        if (state.lastVisit !== today) {
            state.lastVisit = today;
            state.visits += 1;
            gainCoins(40, "Visita diaria", `visit-${today}`);
        }

        if (today === "2026-12-14") {
            gainCoins(100, "Nuestro aniversario", "anniversary-2026-12-14");
        }
    }

    function syncCalendarRewards() {
        if (typeof estaAbierto === "function") {
            for (let day = 1; day <= 24; day++) {
                if (estaAbierto(day)) {
                    gainCoins(30, `Regalo del día ${day}`, `gift-${day}`);
                }
            }
        }

        try {
            const prizes = JSON.parse(localStorage.getItem("tamalito-premios-2026") || "[]");
            if (Array.isArray(prizes)) {
                prizes.forEach(item => {
                    const day = Number(item.dia);
                    if (day >= 1 && day <= 24) {
                        gainCoins(40, `Minijuego del día ${day}`, `game-${day}`);
                    }
                });
            }
        } catch {}
    }

    function unlockAchievements() {
        ACHIEVEMENTS.forEach(a => {
            if (!state.achievements.includes(a.id) && a.test(state)) {
                state.achievements.push(a.id);
                gainCoins(a.coins, `Logro: ${a.name}`, `achievement-${a.id}`);
            }
        });
        save();
    }

    function careReward() {
        const today = nowPeruDate();
        if (state.lastCare !== today) {
            state.lastCare = today;
            gainCoins(50, "Cuidaste a Suricatin", `care-${today}`);
        }
    }

    function bootstrapRewards() {
        syncCalendarRewards();
        rewardDailyVisit();
        dailyDecay();
        unlockAchievements();
    }

    /* =========================================================
       CSS
    ========================================================= */

    const style = document.createElement("style");
    style.textContent = `
        .sw-photo-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding:10px}
        .sw-photo-dialog{box-sizing:border-box;width:min(92vw,490px);max-height:90vh;overflow:auto;padding:16px;border:2px solid #ffb0c8;border-radius:20px;background:#18382a;color:#fff5dc;text-align:center}
        .sw-photo-dialog::backdrop{background:#101811c9}
        .sw-photo-dialog form{text-align:right}
        .sw-photo-dialog h2{margin:8px 0 12px}
        .sw-photo-dialog video,.sw-photo-dialog img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;margin:0 auto 8px}
        .sw-photo-dialog video{transform:scaleX(-1)}
        .sw-photo-dialog [hidden]{display:none!important}
        .sw-photo-dialog article{margin:10px auto 16px;padding:8px;border:1px solid #c8a860;border-radius:12px}
        .sw-photo-dialog .sw-btn{margin:3px;background:#fff0ce;color:#563326;border:0;border-radius:999px;padding:8px 12px;cursor:pointer}
        .sw-photo-dialog .sw-btn:disabled{opacity:.55;cursor:default}

        .sw-entry{
            max-width:1100px;
            margin:18px auto;
            padding:22px;
            border:2px solid #c8a860;
            border-radius:22px;
            background:linear-gradient(135deg,#284932,#173025);
            color:#f5e7cf;
            text-align:center;
            box-shadow:0 10px 30px #0003;
        }
        .sw-entry h2{
            margin:10px 0;
            color:#efd39a;
            font-family:Georgia,serif;
            font-size:clamp(26px,5vw,40px);
        }
        .sw-btn{
            border:1px solid #d2b472;
            background:#a62c22;
            color:#fff1d7;
            border-radius:24px;
            padding:11px 16px;
            font-family:inherit;
            cursor:pointer;
            margin:5px;
        }
        .sw-app{
            position:fixed;
            inset:0;
            z-index:35000;
            background:#13271d;
            color:#f5e7cf;
            overflow:auto;
            font-family:Georgia,serif;
        }
        .sw-app *{ box-sizing:border-box; }

        .sw-top{
            position:sticky;
            top:0;
            z-index:20;
            display:flex;
            gap:12px;
            align-items:center;
            padding:12px 14px;
            border-bottom:1px solid #b99652;
            background:#20372af2;
            backdrop-filter:blur(10px);
        }
        .sw-top-title{
            flex:1;
        }
        .sw-top-title h2{
            margin:0;
            font-size:20px;
            color:#efd396;
        }
        .sw-top-title small{
            font-size:11px;
        }
        .sw-pill{
            padding:10px 14px;
            border-radius:999px;
            background:#ecd08e;
            color:#6d4b21;
            font-weight:bold;
            white-space:nowrap;
            font-size:13px;
        }
        .sw-close{
            width:38px;
            height:38px;
            border-radius:50%;
            background:transparent;
            color:#fff;
            border:1px solid #d8bd88;
            font-size:22px;
            cursor:pointer;
        }

        .sw-main{
            max-width:1180px;
            margin:auto;
            padding:18px 14px 110px;
        }

        .sw-tabs{
            display:flex;
            gap:8px;
            flex-wrap:wrap;
            justify-content:center;
            margin-bottom:16px;
        }
        .sw-tab{
            border:1px solid #d0b276;
            background:#ffffff0d;
            color:#f5e7cf;
            border-radius:18px;
            padding:10px 12px;
            cursor:pointer;
            font-family:inherit;
            font-size:13px;
        }
        .sw-tab.active{
            background:#a62d22;
        }

        .sw-room-tabs{
            display:flex;
            gap:8px;
            flex-wrap:wrap;
            justify-content:center;
            margin-bottom:14px;
        }
        .sw-room{
            border:1px solid #d0b276;
            background:#ffffff0d;
            color:#f5e7cf;
            border-radius:18px;
            padding:10px 12px;
            cursor:pointer;
            font-family:inherit;
            font-size:13px;
        }
        .sw-room.active{
            background:#7f2c23;
        }

        .sw-stage-card{
            border:2px solid #caa75b;
            border-radius:24px;
            overflow:hidden;
            background:#26392d;
            box-shadow:0 10px 25px #0003;
            margin-bottom:18px;
        }
        .sw-stage{
            position:relative;
            min-height:420px;
            background:#dcc7a4;
            overflow:hidden;
        }
        .sw-stage-bg{
            position:absolute;
            inset:0;
            width:100%;
            height:100%;
            object-fit:cover;
            background:#e8dcc8;
        }
        .sw-stage-overlay{
            position:absolute;
            inset:0;
            background:linear-gradient(to bottom,transparent 40%, rgba(0,0,0,.14));
            pointer-events:none;
        }
        .sw-room-label{
            position:absolute;
            top:14px;
            left:14px;
            background:#1a3626e6;
            color:#fff2d8;
            border-radius:18px;
            padding:8px 12px;
            font-size:12px;
            z-index:3;
        }
        .sw-character{
            position:absolute;
            left:50%;
            bottom:18px;
            transform:translateX(-50%);
            width:min(300px,68%);
            max-height:74%;
            object-fit:contain;
            z-index:2;
            filter:drop-shadow(0 10px 12px rgba(0,0,0,.25));
        }
        .sw-character.animate{
            animation:swBounce .6s ease;
        }
        @keyframes swBounce{
            0%,100%{ transform:translateX(-50%) translateY(0); }
            50%{ transform:translateX(-50%) translateY(-10px) scale(1.03); }
        }
        .sw-decor-row{
            display:flex;
            flex-wrap:wrap;
            gap:8px;
            justify-content:center;
            padding:12px;
            background:#3e3327;
            font-size:28px;
            min-height:58px;
        }
        .sw-dialog{
            background:#f5e5c8;
            color:#7a3024;
            border:1px solid #d4b377;
            border-radius:18px;
            padding:16px;
            margin:16px 0;
            font-size:17px;
            line-height:1.6;
        }

        .sw-grid{
            display:grid;
            grid-template-columns:repeat(3,1fr);
            gap:12px;
        }
        .sw-card{
            background:#f7ead3;
            color:#7b2f23;
            border:1px solid #d7b979;
            border-radius:18px;
            padding:16px 12px;
            text-align:center;
        }
        .sw-card h3{
            margin:10px 0 8px;
            font-size:17px;
        }
        .sw-card p{
            font-size:13px;
            line-height:1.5;
            margin:6px 0;
        }
        .sw-emoji{
            display:block;
            font-size:40px;
            margin:8px 0;
        }

        .sw-stats{
            display:grid;
            grid-template-columns:repeat(2,1fr);
            gap:10px;
            margin:18px 0;
        }
        .sw-stat{
            background:#ffffff0b;
            border:1px solid #ffffff16;
            border-radius:14px;
            padding:11px;
        }
        .sw-stat-top{
            display:flex;
            justify-content:space-between;
            font-size:12px;
            margin-bottom:8px;
        }
        .sw-bar{
            height:8px;
            border-radius:999px;
            background:#ffffff23;
            overflow:hidden;
        }
        .sw-bar > div{
            height:100%;
            background:#dcc27f;
            border-radius:999px;
        }

        .sw-title{
            text-align:center;
            color:#eed194;
            font-size:28px;
            margin:14px 0;
        }

        .sw-history-item{
            background:#ffffff0d;
            border:1px solid #ffffff14;
            border-radius:14px;
            padding:12px;
            margin:8px 0;
        }

        .sw-ach.locked{
            opacity:.45;
        }
        .sw-ach.unlocked{
            background:linear-gradient(#fff1cb,#e0c07d);
        }

        .sw-toast{
            position:fixed;
            left:50%;
            bottom:95px;
            transform:translateX(-50%);
            background:#f2d89f;
            color:#722d23;
            padding:14px 20px;
            border-radius:16px;
            box-shadow:0 10px 25px #0004;
            z-index:36000;
            max-width:90%;
            text-align:center;
            font-weight:bold;
        }

        .sw-menu{
            position:sticky;
            bottom:0;
            z-index:15;
            display:flex;
            justify-content:center;
            gap:6px;
            overflow:auto;
            padding:10px 8px;
            border-top:1px solid #c7a866;
            background:#20372af0;
            backdrop-filter:blur(8px);
        }
        .sw-menu button{
            min-width:66px;
            padding:9px 8px;
            border:0;
            background:transparent;
            color:#f4e7cf;
            border-radius:14px;
            cursor:pointer;
            font-family:inherit;
            font-size:11px;
        }
        .sw-menu button.active{
            background:#a42d22;
        }
        .sw-menu button span{
            display:block;
            font-size:20px;
            margin-bottom:4px;
        }

        .sw-subactions{
            display:flex;
            gap:10px;
            flex-wrap:wrap;
            justify-content:center;
            margin:12px 0;
        }

        .sw-mini-note{
            text-align:center;
            color:#e7cd96;
            font-size:12px;
            margin-top:8px;
        }

        @media(max-width:780px){
            .sw-grid{
                grid-template-columns:repeat(2,1fr);
                gap:8px;
            }
            .sw-stage{
                min-height:320px;
            }
            .sw-character{
                width:min(250px,72%);
            }
            .sw-stats{
                grid-template-columns:1fr;
            }
            .sw-top{
                gap:8px;
                padding:10px;
            }
            .sw-top-title h2{
                font-size:17px;
            }
            .sw-pill{
                padding:8px 10px;
                font-size:12px;
            }
            .sw-entry{
                margin:15px 10px;
                padding:18px 12px;
            }
        }

        @media(prefers-reduced-motion:reduce){
            .sw-character.animate{
                animation:none;
            }
        }
    `;
    document.head.appendChild(style);

    /* =========================================================
       UI
    ========================================================= */

    let app = null;
    let main = null;
    let currentPage = "casita";
    let currentRoom = state.room || "sala";
    let previousOverflow = "";
    let toastTimer = null;

    function showToast(text) {
        document.querySelector(".sw-toast")?.remove();
        clearTimeout(toastTimer);

        const el = document.createElement("div");
        el.className = "sw-toast";
        el.textContent = text;
        document.body.appendChild(el);

        toastTimer = setTimeout(() => el.remove(), 2800);
    }

    function particleAction(emoji = "❤️") {
        showToast(`${emoji} ${state.message}`);
        const stageChar = app?.querySelector(".sw-character");
        if (!stageChar) return;

        stageChar.classList.remove("animate");
        void stageChar.offsetWidth;
        stageChar.classList.add("animate");
    }

    function currentRoomData() {
        return ROOMS[currentRoom] || ROOMS.sala;
    }

    function currentCharacterPath() {
        const key = state.charState || currentRoomData().state;
        return safePath(ASSETS.character[key] || FALLBACK_CHARACTER[key] || ASSETS.pareja);
    }

    function currentRoomBackground() {
        return safePath(ASSETS.rooms[currentRoom] || FALLBACK_ROOM[currentRoom] || ASSETS.portada);
    }

    function setMessage(text) {
        state.message = text;
        save();
    }

    function updateTopInfo() {
        if (!app) return;

        const coinEl = app.querySelector(".sw-pill.coins");
        const levelEl = app.querySelector(".sw-pill.level");

        if (coinEl) coinEl.textContent = `🪙 ${state.coins} SC`;
        if (levelEl) levelEl.textContent = `⭐ Nivel ${levelOf(state.xp)} · ${state.xp} XP`;

        const entryCoins = document.getElementById("swEntryCoins");
        if (entryCoins) entryCoins.textContent = state.coins;
    }

    /* =========================================================
       ACCIONES DE CUIDADO
    ========================================================= */

    function giveXP(amount) {
        state.xp += amount;
    }

    function performPet() {
        state.charState = "feliz";
        state.happiness = clamp(state.happiness + 12);
        state.love = clamp(state.love + 8);
        state.actions.pet += 1;
        currentRoom = "sala";
        setMessage("¡Me encantan tus mimitos, mi Tamalito!");
        careReward();
        giveXP(5);
        unlockAchievements();
        save();
        render();
        particleAction("❤️");
    }

    function performKiss() {
        state.charState = "beso";
        state.happiness = clamp(state.happiness + 10);
        state.love = clamp(state.love + 15);
        state.actions.kiss += 1;
        currentRoom = "amor";
        setMessage("¡Muak, muak! Besitos para ti.");
        careReward();
        giveXP(5);
        unlockAchievements();
        save();
        render();
        showHearts(25);
        particleAction("💋");
    }

    function performPlay() {
        if (state.energy < 10) {
            showToast("⚡ Primero deja que Suricatin descanse un poquito.");
            return;
        }

        state.charState = "jugando";
        state.energy = clamp(state.energy - 10);
        state.happiness = clamp(state.happiness + 18);
        state.love = clamp(state.love + 5);
        state.actions.play += 1;
        currentRoom = "juegos";
        setMessage("¡Yupi! Quiero seguir jugando contigo.");
        careReward();
        giveXP(7);
        unlockAchievements();
        save();
        render();
        particleAction("🎉");
    }

    function performBath() {
        state.charState = "bano";
        state.hygiene = clamp(state.hygiene + 26);
        state.happiness = clamp(state.happiness + 6);
        state.actions.bath += 1;
        currentRoom = "bano";
        setMessage("¡Burbujitas! Ahora quedé limpito y feliz.");
        careReward();
        giveXP(6);
        unlockAchievements();
        save();
        render();
        particleAction("🫧");
    }

    function performSleep() {
        state.charState = "durmiendo";
        state.energy = clamp(state.energy + 30);
        state.happiness = clamp(state.happiness + 4);
        state.actions.sleep += 1;
        currentRoom = "dormitorio";
        setMessage("Zzz... estoy soñando contigo.");
        careReward();
        giveXP(6);
        unlockAchievements();
        save();
        render();
        particleAction("💤");
    }

    function buyFood(foodId) {
        const food = FOODS.find(f => f.id === foodId);
        if (!food) return;

        if (!spendCoins(food.price, food.name)) {
            showToast("🪙 No tienes suficientes Suricoins.");
            return;
        }

        state.inventory[food.id] = (state.inventory[food.id] || 0) + 1;
        save();
        render();
        showToast(`${food.emoji} Compraste ${food.name}.`);
    }

    function feed(foodId) {
        const food = FOODS.find(f => f.id === foodId);
        if (!food) return;

        if ((state.inventory[food.id] || 0) < 1) {
            showToast("🍽️ Primero compra esa comidita.");
            return;
        }

        if (state.hunger >= 100) {
            showToast("🍕 Suricatin ya está llenito.");
            return;
        }

        state.inventory[food.id] -= 1;
        state.charState = "comiendo";
        state.hunger = clamp(state.hunger + food.value);
        state.happiness = clamp(state.happiness + 5);
        state.actions.feed += 1;
        currentRoom = "cocina";
        setMessage(`¡Ñam ñam! Gracias por mi ${food.name.toLowerCase()}, mi amor.`);
        careReward();
        giveXP(7);
        unlockAchievements();
        save();
        render();
        particleAction(food.emoji);
    }

    function buyDecoration(id) {
        const deco = DECORATIONS.find(d => d.id === id);
        if (!deco) return;

        if (state.decorations.includes(id)) {
            showToast("🏠 Ya tienes esa decoración.");
            return;
        }

        if (!spendCoins(deco.price, deco.name)) {
            showToast("🪙 No alcanzan las monedas.");
            return;
        }

        state.decorations.push(id);
        giveXP(10);
        unlockAchievements();
        save();
        render();
        showToast(`${deco.emoji} Nueva decoración para nuestra casita.`);
    }

    function claimReward(id) {
        const item = REWARDS.find(r => r.id === id);
        if (!item) return;

        if (!spendCoins(item.price, item.name)) {
            showToast("🪙 No tienes suficientes Suricoins.");
            return;
        }

        state.claims.unshift({
            id: uid(),
            emoji: item.emoji,
            name: item.name,
            price: item.price,
            date: nowPeruDate()
        });

        unlockAchievements();
        save();
        render();
        showToast(`🎫 Guardaste el vale: ${item.name}`);
    }

    /* =========================================================
       RENDER
    ========================================================= */

    function statBar(label, value, icon) {
        return `
            <div class="sw-stat">
                <div class="sw-stat-top">
                    <span>${icon} ${label}</span>
                    <strong>${value}%</strong>
                </div>
                <div class="sw-bar">
                    <div style="width:${value}%"></div>
                </div>
            </div>
        `;
    }

    function renderStats() {
        return `
            <div class="sw-stats">
                ${statBar("Saciedad", state.hunger, "🍕")}
                ${statBar("Felicidad", state.happiness, "😊")}
                ${statBar("Higiene", state.hygiene, "🫧")}
                ${statBar("Energía", state.energy, "⚡")}
                ${statBar("Cariño", state.love, "❤️")}
                ${statBar("Experiencia", state.xp % 100, "⭐")}
            </div>
        `;
    }

    function renderRoomActions() {
        if (currentRoom === "cocina") {
            return `
                <h2 class="sw-title">Nuestra alacena</h2>
                <div class="sw-grid">
                    ${FOODS.map(food => `
                        <article class="sw-card">
                            <span class="sw-emoji">${food.emoji}</span>
                            <h3>${food.name}</h3>
                            <p>Disponibles: <strong>${state.inventory[food.id] || 0}</strong></p>
                            <p>+${food.value}% saciedad</p>
                            <button class="sw-btn" data-feed="${food.id}" ${(state.inventory[food.id] || 0) < 1 ? "disabled" : ""}>Alimentar</button>
                            <button class="sw-btn" data-buy-food="${food.id}" ${state.coins < food.price ? "disabled" : ""}>🪙 ${food.price}</button>
                        </article>
                    `).join("")}
                </div>
                <p class="sw-mini-note">Aquí puedes comprar y servir comidita a Suricatin.</p>
            `;
        }

        if (currentRoom === "dormitorio") {
            return `
                <div class="sw-card">
                    <span class="sw-emoji">🌙</span>
                    <h3>Hora de descansar</h3>
                    <p>Arropa a Suricatin y ayúdalo a recuperar energía.</p>
                    <div class="sw-subactions">
                        <button class="sw-btn" data-action="sleep">Dormir juntitos</button>
                        <button class="sw-btn" data-go="sala">Volver a la salita</button>
                    </div>
                </div>
            `;
        }

        if (currentRoom === "bano") {
            return `
                <div class="sw-card">
                    <span class="sw-emoji">🛁</span>
                    <h3>Baño con burbujitas</h3>
                    <p>Limpia a Suricatin para que quede fresquito y feliz.</p>
                    <div class="sw-subactions">
                        <button class="sw-btn" data-action="bath">Preparar bañito</button>
                        <button class="sw-btn" data-go="sala">Volver a la salita</button>
                    </div>
                </div>
            `;
        }

        if (currentRoom === "juegos") {
            return `
                <div class="sw-card">
                    <span class="sw-emoji">🧸</span>
                    <h3>Cuarto de juegos</h3>
                    <p>Hazlo jugar para aumentar su felicidad.</p>
                    <div class="sw-subactions">
                        <button class="sw-btn" data-action="play">Jugar juntitos</button>
                        <button class="sw-btn" data-go="sala">Volver a la salita</button>
                    </div>
                </div>
            `;
        }

        if (currentRoom === "amor") {
            return `
                <div class="sw-card">
                    <span class="sw-emoji">💋</span>
                    <h3>Rincón del amor</h3>
                    <p>Aquí se guardan los abracitos, mimitos y besitos.</p>
                    <div class="sw-subactions">
                        <button class="sw-btn" data-action="kiss">Muchos besitos</button>
                        <button class="sw-btn" data-action="pet">Dar abracito</button>
                    </div>
                </div>
            `;
        }

        return `
            <div class="sw-card">
                <span class="sw-emoji">🏠</span>
                <h3>Nuestra salita</h3>
                <p>Desde aquí puedes cuidar a Suricatin y moverte por la casita.</p>
                <div class="sw-subactions">
                    <button class="sw-btn" data-action="pet">Acariciar</button>
                    <button class="sw-btn" data-action="kiss">Dar besito</button>
                    <button class="sw-btn" data-go="cocina">Ir a cocina</button>
                    <button class="sw-btn" data-go="juegos">Ir a juegos</button>
                </div>
            </div>
        `;
    }

    let photoDialog = null;
    let photoStream = null;
    let albumDatabase = null;

    const PHOTO_FRAMES = {
        sala: ["#ffbb88", "♥"],
        cocina: ["#ffd589", "✿"],
        dormitorio: ["#cbb0ff", "★"],
        bano: ["#9ee6ff", "●"],
        juegos: ["#e5a6ff", "✦"],
        amor: ["#ff8ba9", "♥"]
    };

    function stopPhotoCamera() {
        photoStream?.getTracks().forEach(track => track.stop());
        photoStream = null;
    }

    function openAlbumDatabase() {
        if (!albumDatabase) {
            albumDatabase = new Promise((resolve, reject) => {
                const request = indexedDB.open("surimundo-album", 1);
                request.onupgradeneeded = () => {
                    request.result.createObjectStore("fotos", { keyPath: "id", autoIncrement: true });
                };
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            }).catch(error => {
                albumDatabase = null;
                throw error;
            });
        }
        return albumDatabase;
    }

    async function albumOperation(mode, action) {
        const db = await openAlbumDatabase();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction("fotos", mode);
            const request = action(transaction.objectStore("fotos"));
            transaction.oncomplete = () => resolve(request.result);
            transaction.onabort = () => reject(transaction.error);
        });
    }

    function showPhotoDialog(title) {
        if (photoDialog) return null;
        const dialog = document.createElement("dialog");
        dialog.className = "sw-photo-dialog";
        dialog.innerHTML = '<form method="dialog"><button class="sw-btn" aria-label="Cerrar">Cerrar</button></form>'
            + '<h2></h2><div class="sw-photo-body"></div><p role="status" class="sw-photo-status"></p>';
        dialog.querySelector("h2").textContent = title;
        dialog.setAttribute("aria-label", title);
        dialog.addEventListener("close", () => {
            stopPhotoCamera();
            dialog.querySelectorAll("[data-photo-url]").forEach(img => URL.revokeObjectURL(img.src));
            dialog.remove();
            photoDialog = null;
        }, { once: true });
        document.body.append(dialog);
        photoDialog = dialog;
        dialog.showModal();
        return dialog;
    }

    function downloadPhoto(url, filename) {
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.append(link);
        link.click();
        link.remove();
    }

    // Match the square mirrored preview, then add the room frame and sprite.
    function capturePhoto(video, sprite, room) {
        const canvas = document.createElement("canvas");
        const size = 900;
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext("2d");
        const crop = Math.min(video.videoWidth, video.videoHeight);
        ctx.save();
        ctx.translate(size, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, (video.videoWidth - crop) / 2, (video.videoHeight - crop) / 2, crop, crop, 0, 0, size, size);
        ctx.restore();

        const [color, decoration] = PHOTO_FRAMES[room] || PHOTO_FRAMES.sala;
        ctx.strokeStyle = color;
        ctx.lineWidth = 34;
        ctx.strokeRect(0, 0, size, size);
        ctx.fillStyle = color;
        ctx.font = "bold 58px sans-serif";
        ctx.fillText(decoration, 35, 82);
        ctx.fillText(decoration, 796, 82);
        if (sprite?.complete && sprite.naturalWidth) {
            const scale = 360 / Math.max(sprite.naturalWidth, sprite.naturalHeight);
            const width = sprite.naturalWidth * scale;
            const height = sprite.naturalHeight * scale;
            ctx.drawImage(sprite, 882 - width, 872 - height, width, height);
        }
        return new Promise((resolve, reject) => {
            canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("No se pudo guardar")), "image/jpeg", 0.9);
        });
    }

    async function openPhotoCamera() {
        const room = currentRoom;
        const sprite = main.querySelector("[data-role='char-img']");
        const dialog = showPhotoDialog("Foto con Suricatin");
        if (!dialog) return;
        const body = dialog.querySelector(".sw-photo-body");
        const status = dialog.querySelector("[role='status']");
        body.innerHTML = '<video autoplay muted playsinline hidden></video>'
            + '<img alt="Tu foto con Suricatin" data-photo-url hidden>'
            + '<button class="sw-btn" data-take disabled>Tomar foto</button>'
            + '<button class="sw-btn" data-save hidden>Guardar en el álbum</button>'
            + '<button class="sw-btn" data-download hidden>Descargar foto</button>';
        const video = body.querySelector("video");
        const preview = body.querySelector("img");
        const take = body.querySelector("[data-take]");
        const savePhoto = body.querySelector("[data-save]");
        const download = body.querySelector("[data-download]");
        status.textContent = "Permite el acceso a la cámara para tomar la foto.";

        try {
            if (!navigator.mediaDevices?.getUserMedia) {
                status.textContent = "Abre el calendario publicado con HTTPS desde un navegador compatible con la cámara.";
                return;
            }
            const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: "user" } });
            if (!dialog.open) {
                stream.getTracks().forEach(track => track.stop());
                return;
            }
            photoStream = stream;
            video.srcObject = stream;
            await video.play();
            if (!dialog.open) return;
            video.hidden = false;
            take.disabled = false;
            status.textContent = "Colócate en el centro. Suricatin aparecerá en la esquina.";
        } catch {
            if (dialog.open) {
                stopPhotoCamera();
                status.textContent = "No se pudo abrir la cámara. Revisa el permiso del sitio y vuelve a intentarlo.";
            }
            return;
        }

        take.onclick = async () => {
            if (video.readyState < 2) {
                status.textContent = "La cámara todavía se está preparando. Intenta otra vez.";
                return;
            }
            take.disabled = true;
            let photo;
            try {
                photo = await capturePhoto(video, sprite, room);
            } catch {
                take.disabled = false;
                status.textContent = "No se pudo tomar la foto. Intenta otra vez.";
                return;
            }
            if (!dialog.open) return;
            stopPhotoCamera();
            video.srcObject = null;
            video.hidden = true;
            take.hidden = true;
            preview.src = URL.createObjectURL(photo);
            preview.hidden = false;
            savePhoto.hidden = download.hidden = false;
            const filename = "surimundo-" + room + "-" + nowPeruDate() + ".jpg";
            status.textContent = "Puedes guardar la foto en este navegador o descargarla.";
            download.onclick = () => downloadPhoto(preview.src, filename);
            savePhoto.onclick = async () => {
                savePhoto.disabled = true;
                try {
                    await albumOperation("readwrite", store => store.add({ photo, filename, room, date: nowPeruDate() }));
                    status.textContent = "Foto guardada en tu álbum.";
                } catch {
                    savePhoto.disabled = false;
                    status.textContent = "No se pudo guardar en el álbum. Todavía puedes descargar la foto.";
                }
            };
        };
    }

    async function openPhotoAlbum() {
        const dialog = showPhotoDialog("Álbum de recuerdos");
        if (!dialog) return;
        const body = dialog.querySelector(".sw-photo-body");
        const status = dialog.querySelector("[role='status']");
        status.textContent = "Abriendo el álbum…";
        try {
            const photos = await albumOperation("readonly", store => store.getAll());
            if (!dialog.open) return;
            status.textContent = photos.length ? "Fotos guardadas en este navegador." : "Todavía no hay fotos guardadas.";
            photos.reverse().forEach(item => {
                const card = document.createElement("article");
                const img = document.createElement("img");
                img.dataset.photoUrl = "";
                img.src = URL.createObjectURL(item.photo);
                img.alt = "Foto con Suricatin";
                card.innerHTML = '<p></p><button class="sw-btn" data-download>Descargar</button>'
                    + '<button class="sw-btn" data-remove>Quitar foto</button>';
                card.prepend(img);
                card.querySelector("p").textContent = (ROOMS[item.room]?.label || "Surimundo") + " · " + item.date;
                card.querySelector("[data-download]").onclick = () => downloadPhoto(img.src, item.filename);
                const remove = card.querySelector("[data-remove]");
                remove.onclick = async () => {
                    if (!window.confirm("¿Quitar esta foto del álbum?")) return;
                    remove.disabled = true;
                    try {
                        await albumOperation("readwrite", store => store.delete(item.id));
                        URL.revokeObjectURL(img.src);
                        card.remove();
                        status.textContent = body.childElementCount ? "Foto quitada del álbum." : "Todavía no hay fotos guardadas.";
                    } catch {
                        remove.disabled = false;
                        status.textContent = "No se pudo quitar la foto.";
                    }
                };
                body.append(card);
            });
        } catch {
            status.textContent = "No se pudo abrir el álbum en este navegador.";
        }
    }

    function renderCasita() {
        const roomData = currentRoomData();

        main.innerHTML = `
            <div class="sw-tabs">
                <button class="sw-tab ${currentPage === "casita" ? "active" : ""}" data-page="casita">🏠 Casita</button>
                <button class="sw-tab ${currentPage === "tienda" ? "active" : ""}" data-page="tienda">🛍️ Tienda</button>
                <button class="sw-tab ${currentPage === "decorar" ? "active" : ""}" data-page="decorar">🪴 Decorar</button>
                <button class="sw-tab ${currentPage === "logros" ? "active" : ""}" data-page="logros">🏆 Logros</button>
                <button class="sw-tab ${currentPage === "vales" ? "active" : ""}" data-page="vales">🎫 Vales</button>
                <button class="sw-tab ${currentPage === "cartera" ? "active" : ""}" data-page="cartera">🪙 Cartera</button>
            </div>

            <div class="sw-room-tabs">
                ${Object.entries(ROOMS).map(([id, room]) => `
                    <button class="sw-room ${currentRoom === id ? "active" : ""}" data-room="${id}">
                        ${room.emoji} ${room.label}
                    </button>
                `).join("")}
            </div>

            <section class="sw-stage-card">
                <div class="sw-stage">
                    <img class="sw-stage-bg" src="${currentRoomBackground()}" alt="${roomData.label}" data-role="room-bg">
                    <div class="sw-stage-overlay"></div>
                    <span class="sw-room-label">${roomData.emoji} ${roomData.label}</span>
                    <img class="sw-character" src="${currentCharacterPath()}" alt="Suricatin" data-role="char-img">
                </div>

                <div class="sw-decor-row">
                    ${state.decorations.length
                        ? state.decorations.map(id => DECORATIONS.find(d => d.id === id)?.emoji || "").join(" ")
                        : "🏠 ❤️"}
                </div>
            </section>

            <div class="sw-photo-actions">
                <button class="sw-btn" data-open-camera>📷 Foto con Suricatin</button>
                <button class="sw-btn" data-open-album>🖼️ Álbum de recuerdos</button>
            </div>

            <div class="sw-dialog">${state.message}</div>

            ${renderStats()}

            ${renderRoomActions()}
        `;

        wireCommon();
        wireCasita();
        updateTopInfo();
    }

    function renderTienda() {
        main.innerHTML = `
            <div class="sw-tabs">
                <button class="sw-tab" data-page="casita">🏠 Casita</button>
                <button class="sw-tab active" data-page="tienda">🛍️ Tienda</button>
                <button class="sw-tab" data-page="decorar">🪴 Decorar</button>
                <button class="sw-tab" data-page="logros">🏆 Logros</button>
                <button class="sw-tab" data-page="vales">🎫 Vales</button>
                <button class="sw-tab" data-page="cartera">🪙 Cartera</button>
            </div>

            <h1 class="sw-title">Nuestra tiendita de amor</h1>
            <div class="sw-grid">
                ${REWARDS.map(item => `
                    <article class="sw-card">
                        <span class="sw-emoji">${item.emoji}</span>
                        <h3>${item.name}</h3>
                        <p>🪙 ${item.price} SC</p>
                        <button class="sw-btn" data-claim="${item.id}" ${state.coins < item.price ? "disabled" : ""}>Canjear</button>
                    </article>
                `).join("")}
            </div>
        `;
        wireCommon();
        main.querySelectorAll("[data-claim]").forEach(btn => {
            btn.onclick = () => claimReward(btn.dataset.claim);
        });
        updateTopInfo();
    }

    function renderDecorar() {
        main.innerHTML = `
            <div class="sw-tabs">
                <button class="sw-tab" data-page="casita">🏠 Casita</button>
                <button class="sw-tab" data-page="tienda">🛍️ Tienda</button>
                <button class="sw-tab active" data-page="decorar">🪴 Decorar</button>
                <button class="sw-tab" data-page="logros">🏆 Logros</button>
                <button class="sw-tab" data-page="vales">🎫 Vales</button>
                <button class="sw-tab" data-page="cartera">🪙 Cartera</button>
            </div>

            <h1 class="sw-title">Construyamos nuestro hogar</h1>
            <div class="sw-grid">
                ${DECORATIONS.map(item => {
                    const owned = state.decorations.includes(item.id);
                    return `
                        <article class="sw-card">
                            <span class="sw-emoji">${item.emoji}</span>
                            <h3>${item.name}</h3>
                            <p>🪙 ${item.price} SC</p>
                            <button class="sw-btn" data-deco="${item.id}" ${(owned || state.coins < item.price) ? "disabled" : ""}>
                                ${owned ? "En tu casita ✓" : "Comprar"}
                            </button>
                        </article>
                    `;
                }).join("")}
            </div>
        `;
        wireCommon();
        main.querySelectorAll("[data-deco]").forEach(btn => {
            btn.onclick = () => buyDecoration(btn.dataset.deco);
        });
        updateTopInfo();
    }

    function renderLogros() {
        main.innerHTML = `
            <div class="sw-tabs">
                <button class="sw-tab" data-page="casita">🏠 Casita</button>
                <button class="sw-tab" data-page="tienda">🛍️ Tienda</button>
                <button class="sw-tab" data-page="decorar">🪴 Decorar</button>
                <button class="sw-tab active" data-page="logros">🏆 Logros</button>
                <button class="sw-tab" data-page="vales">🎫 Vales</button>
                <button class="sw-tab" data-page="cartera">🪙 Cartera</button>
            </div>

            <h1 class="sw-title">Nuestros logros secretos</h1>
            <div class="sw-grid">
                ${ACHIEVEMENTS.map(item => {
                    const unlocked = state.achievements.includes(item.id);
                    return `
                        <article class="sw-card sw-ach ${unlocked ? "unlocked" : "locked"}">
                            <span class="sw-emoji">${unlocked ? item.emoji : "🔒"}</span>
                            <h3>${unlocked ? item.name : "Logro misterioso"}</h3>
                            <p>${unlocked ? `+${item.coins} SC` : "Sigue jugando"}</p>
                        </article>
                    `;
                }).join("")}
            </div>
        `;
        wireCommon();
        updateTopInfo();
    }

    function renderVales() {
        main.innerHTML = `
            <div class="sw-tabs">
                <button class="sw-tab" data-page="casita">🏠 Casita</button>
                <button class="sw-tab" data-page="tienda">🛍️ Tienda</button>
                <button class="sw-tab" data-page="decorar">🪴 Decorar</button>
                <button class="sw-tab" data-page="logros">🏆 Logros</button>
                <button class="sw-tab active" data-page="vales">🎫 Vales</button>
                <button class="sw-tab" data-page="cartera">🪙 Cartera</button>
            </div>

            <h1 class="sw-title">Mis vales de amor</h1>
            <div class="sw-grid" id="swClaimsGrid"></div>
        `;

        wireCommon();

        const grid = main.querySelector("#swClaimsGrid");

        if (!state.claims.length) {
            grid.innerHTML = `
                <article class="sw-card">
                    <span class="sw-emoji">💌</span>
                    <h3>Aún no tienes vales</h3>
                    <p>Ve a la tiendita y canjea alguno con tus Suricoins.</p>
                </article>
            `;
        } else {
            state.claims.forEach(item => {
                const card = document.createElement("article");
                card.className = "sw-card";
                card.innerHTML = `
                    <span class="sw-emoji">${item.emoji}</span>
                    <h3>${item.name}</h3>
                    <p>Canjeado: ${item.date}</p>
                    <button class="sw-btn">Compartir vale 💌</button>
                `;
                card.querySelector("button").onclick = () => {
                    const text = `VALE DE AMOR ❤️\n\n${item.name}\nCanjeado el ${item.date}\n\nDe Tamalito para Suricatin.`;
                    if (navigator.share) {
                        navigator.share({ text }).catch(() => {});
                    } else {
                        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
                    }
                };
                grid.appendChild(card);
            });
        }

        updateTopInfo();
    }

    function renderCartera() {
        main.innerHTML = `
            <div class="sw-tabs">
                <button class="sw-tab" data-page="casita">🏠 Casita</button>
                <button class="sw-tab" data-page="tienda">🛍️ Tienda</button>
                <button class="sw-tab" data-page="decorar">🪴 Decorar</button>
                <button class="sw-tab" data-page="logros">🏆 Logros</button>
                <button class="sw-tab" data-page="vales">🎫 Vales</button>
                <button class="sw-tab active" data-page="cartera">🪙 Cartera</button>
            </div>

            <h1 class="sw-title">Mi cartera de Suricoins</h1>

            <div class="sw-card" style="margin-bottom:18px;">
                <span class="sw-emoji">🪙</span>
                <h3>${state.coins} Suricoins</h3>
                <p>Nivel ${levelOf(state.xp)} · ${state.xp} XP</p>
                <p>${state.visits} visitas a Surimundo</p>
            </div>

            <h2 class="sw-title">Mis movimientos</h2>
            <div id="swHistoryList"></div>
        `;

        wireCommon();

        const list = main.querySelector("#swHistoryList");
        if (!state.history.length) {
            list.innerHTML = `<div class="sw-history-item">Aún no hay movimientos.</div>`;
        } else {
            state.history.forEach(item => {
                const row = document.createElement("div");
                row.className = "sw-history-item";
                row.textContent = item.text;
                list.appendChild(row);
            });
        }

        updateTopInfo();
    }

    function wireCommon() {
        main.querySelectorAll("[data-page]").forEach(btn => {
            btn.onclick = () => {
                currentPage = btn.dataset.page;
                render();
            };
        });
    }

    function wireCasita() {
        main.querySelector('[data-open-camera]').onclick = openPhotoCamera;
        main.querySelector('[data-open-album]').onclick = openPhotoAlbum;

        const bg = main.querySelector("[data-role='room-bg']");
        if (bg) {
            bg.onerror = function () {
                this.onerror = null;
                this.src = safePath(FALLBACK_ROOM[currentRoom] || ASSETS.portada);
            };
        }

        const charImg = main.querySelector("[data-role='char-img']");
        if (charImg) {
            charImg.onerror = function () {
                this.onerror = null;
                const key = state.charState || "feliz";
                this.src = safePath(FALLBACK_CHARACTER[key] || ASSETS.pareja);
            };
        }

        main.querySelectorAll("[data-room]").forEach(btn => {
            btn.onclick = () => {
                currentRoom = btn.dataset.room;
                state.room = currentRoom;
                state.charState = currentRoomData().state;
                setMessage(currentRoomData().welcome);
                save();
                render();
            };
        });

        main.querySelectorAll("[data-action]").forEach(btn => {
            btn.onclick = () => {
                const action = btn.dataset.action;
                if (action === "pet") performPet();
                if (action === "kiss") performKiss();
                if (action === "play") performPlay();
                if (action === "bath") performBath();
                if (action === "sleep") performSleep();
            };
        });

        main.querySelectorAll("[data-go]").forEach(btn => {
            btn.onclick = () => {
                currentRoom = btn.dataset.go;
                state.room = currentRoom;
                state.charState = currentRoomData().state;
                setMessage(currentRoomData().welcome);
                save();
                render();
            };
        });

        main.querySelectorAll("[data-buy-food]").forEach(btn => {
            btn.onclick = () => buyFood(btn.dataset.buyFood);
        });

        main.querySelectorAll("[data-feed]").forEach(btn => {
            btn.onclick = () => feed(btn.dataset.feed);
        });
    }

    function render() {
        if (!app || !main) return;

        if (currentPage === "casita") renderCasita();
        if (currentPage === "tienda") renderTienda();
        if (currentPage === "decorar") renderDecorar();
        if (currentPage === "logros") renderLogros();
        if (currentPage === "vales") renderVales();
        if (currentPage === "cartera") renderCartera();

        const menuButtons = app.querySelectorAll(".sw-menu button");
        menuButtons.forEach(btn => {
            btn.classList.toggle("active", btn.dataset.page === currentPage);
        });

        updateTopInfo();
    }

    /* =========================================================
       OPEN / CLOSE
    ========================================================= */

    function onEsc(e) {
        if (e.key === "Escape" && !photoDialog) closeApp();
    }

    function openApp() {
        if (app) return;

        bootstrapRewards();

        app = document.createElement("section");
        app.className = "sw-app";
        app.innerHTML = `
            <header class="sw-top">
                <div class="sw-top-title">
                    <h2>Surimundo</h2>
                    <small>La casita de Suricatin y Tamalito</small>
                </div>

                <div class="sw-pill level"></div>
                <div class="sw-pill coins"></div>

                <button class="sw-close" aria-label="Cerrar Surimundo">×</button>
            </header>

            <main class="sw-main"></main>

            <nav class="sw-menu">
                <button data-page="casita"><span>🏠</span>Casita</button>
                <button data-page="tienda"><span>🛍️</span>Tienda</button>
                <button data-page="decorar"><span>🪴</span>Decorar</button>
                <button data-page="logros"><span>🏆</span>Logros</button>
                <button data-page="vales"><span>🎫</span>Vales</button>
                <button data-page="cartera"><span>🪙</span>Cartera</button>
            </nav>
        `;

        document.body.appendChild(app);
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        main = app.querySelector(".sw-main");

        app.querySelector(".sw-close").onclick = closeApp;

        app.querySelectorAll(".sw-menu button").forEach(btn => {
            btn.onclick = () => {
                currentPage = btn.dataset.page;
                render();
                app.scrollTo({ top: 0, behavior: "smooth" });
            };
        });

        document.addEventListener("keydown", onEsc);

        render();
    }

    function closeApp() {
        if (!app) return;
        photoDialog?.close();
        save();
        app.remove();
        app = null;
        main = null;
        document.body.style.overflow = previousOverflow;
        document.removeEventListener("keydown", onEsc);
        updateTopInfo();
    }

    /* =========================================================
       ENTRADA
    ========================================================= */

    function installEntry() {
        if (document.getElementById("swEntry")) return;

        bootstrapRewards();

        const section = document.createElement("section");
        section.id = "swEntry";
        section.className = "sw-entry";
        section.innerHTML = `
            <small>NUEVA AVENTURA DESBLOQUEADA</small>
            <h2>🏠 Bienvenida a Surimundo</h2>
            <p>Cuida a tu Suricatin, gana monedas, canjea vales y construye nuestro hogar.</p>
            <p>🪙 <strong id="swEntryCoins">${state.coins}</strong> Suricoins</p>
            <button class="sw-btn" id="swOpenBtn">Entrar a nuestra casita ❤️</button>
        `;

        const nav = document.querySelector(".final-nav");
        if (nav) {
            nav.after(section);

            const navInner = nav.querySelector(".final-nav-interior");
            if (navInner) {
                const extraBtn = document.createElement("button");
                extraBtn.className = "final-nav-boton";
                extraBtn.textContent = "🏠 Surimundo";
                extraBtn.onclick = openApp;
                navInner.appendChild(extraBtn);
            }
        } else {
            const mainEl = document.querySelector("main");
            if (mainEl) {
                mainEl.before(section);
            } else {
                document.body.prepend(section);
            }
        }

        section.querySelector("#swOpenBtn").onclick = openApp;
    }

    /* =========================================================
       AUTO-INSTALACIÓN
    ========================================================= */

    window.addEventListener('pagehide', () => {
        photoDialog?.close();
        stopPhotoCamera();
    });
    
/* =========================================
   CONEXION SURIMUNDO - ARCADE
========================================= */

window.SurimundoArcadePremio = function(
    juego,
    cantidad
) {

    const permitidos = [
        "runner",
        "laberinto",
        "chef",
        "pesca"
    ];

    if (!permitidos.includes(juego)) {
        return 0;
    }

    cantidad = Math.min(
        30,
        Math.max(
            0,
            Math.floor(Number(cantidad) || 0)
        )
    );

    if (!cantidad) return 0;

    const hoy = nowPeruDate();

    if (
        !state.arcadeDiario ||
        state.arcadeDiario.fecha !== hoy
    ) {

        state.arcadeDiario = {
            fecha: hoy,
            juegos: {}
        };
    }

    const acumulado =
        state.arcadeDiario.juegos[juego] || 0;

    const premio = Math.min(
        cantidad,
        Math.max(0, 60 - acumulado)
    );

    if (!premio) return 0;

    state.arcadeDiario.juegos[juego] =
        acumulado + premio;

    gainCoins(
        premio,
        "Premio de Suricatin Arcade: " + juego
    );

    save();

    const saldo = document.getElementById(
        "swEntryCoins"
    );

    if (saldo) {

        saldo.textContent = state.coins;

    }

    updateTopInfo();

    return premio;
};
/* =========================================
   PUENTE SURIMUNDO - MODULOS EXTERNOS
========================================= */

function ensureWardrobeState() {
    if (!state.wardrobe) {
        state.wardrobe = {
            owned: ["navidad"],
            current: "navidad"
        };
    }

    if (!Array.isArray(state.wardrobe.owned)) {
        state.wardrobe.owned = ["navidad"];
    }

    if (!state.wardrobe.current) {
        state.wardrobe.current = state.wardrobe.owned[0] || "navidad";
    }
}

function notifyWardrobeChange() {
    try {
        window.dispatchEvent(
            new CustomEvent("surimundo:wardrobeChanged", {
                detail: {
                    coins: state.coins || 0,
                    wardrobe: JSON.parse(JSON.stringify(state.wardrobe || {}))
                }
            })
        );
    } catch {}
}

window.SurimundoAPI = {

    getCoins() {
        return Number(state.coins || 0);
    },

    spendCoins(amount, reason = "Compra") {
        amount = Math.max(0, Math.floor(Number(amount) || 0));

        if (!amount) return true;
        if ((state.coins || 0) < amount) return false;

        state.coins = Math.max(0, (state.coins || 0) - amount);

        try {
            if (Array.isArray(state.logs)) {
                state.logs.unshift({
                    type: "spend",
                    amount,
                    reason,
                    date: new Date().toISOString()
                });
            }
        } catch {}

        save();

        const saldo = document.getElementById("swEntryCoins");
        if (saldo) saldo.textContent = state.coins;

        if (typeof updateTopInfo === "function") {
            updateTopInfo();
        }

        notifyWardrobeChange();
        return true;
    },

    addCoins(amount, reason = "Premio") {
        amount = Math.max(0, Math.floor(Number(amount) || 0));

        if (!amount) return 0;

        if (typeof gainCoins === "function") {
            gainCoins(amount, reason);
        } else {
            state.coins = (state.coins || 0) + amount;
        }

        save();

        const saldo = document.getElementById("swEntryCoins");
        if (saldo) saldo.textContent = state.coins;

        if (typeof updateTopInfo === "function") {
            updateTopInfo();
        }

        notifyWardrobeChange();
        return amount;
    },

    getWardrobe() {
        ensureWardrobeState();
        return JSON.parse(JSON.stringify(state.wardrobe));
    },

    unlockOutfit(id) {
        ensureWardrobeState();

        if (!state.wardrobe.owned.includes(id)) {
            state.wardrobe.owned.push(id);
            save();
            notifyWardrobeChange();
        }

        return true;
    },

    equipOutfit(id) {
        ensureWardrobeState();

        if (!state.wardrobe.owned.includes(id)) {
            return false;
        }

        state.wardrobe.current = id;
        save();
        notifyWardrobeChange();
        return true;
    },

    getCurrentOutfit() {
        ensureWardrobeState();
        return state.wardrobe.current;
    }

};

ensureWardrobeState();
notifyWardrobeChange();
    
/* =========================================
   PREMIO UNICO DEL ANIVERSARIO
========================================= */

window.SurimundoAniversario = function () {

    if (nowPeruDate() < "2026-12-14") {
        return {
            ok: false,
            mensaje: "El aniversario todavía no comienza."
        };
    }

    const idPremio = "anniversary-2026-12-14";

    const nuevo = gainCoins(
        100,
        "Nuestro aniversario de nueve meses",
        idPremio
    );

    ensureWardrobeState();

    if (!state.wardrobe.owned.includes("aniversario9")) {
        state.wardrobe.owned.push("aniversario9");
    }

    state.wardrobe.current = "aniversario9";

    save();

    const saldo = document.getElementById("swEntryCoins");

    if (saldo) {
        saldo.textContent = state.coins;
    }

    updateTopInfo();

    notifyWardrobeChange();

    return {
        ok: true,
        monedas: nuevo ? 100 : 0,
        saldo: state.coins,
        vestuario: "aniversario9"
    };

};

/* ==========================================
   V15.0 - ECONOMIA GENEROSA DE SURIMUNDO
========================================== */

function actualizarSaldoV15() {

    save();

    const saldo = document.getElementById(
        "swEntryCoins"
    );

    if (saldo) {

        saldo.textContent = state.coins;

    }

    updateTopInfo();

    if (
        typeof notifyWardrobeChange === "function"
    ) {

        notifyWardrobeChange();

    }
}

/* REGALO EXTRAORDINARIO */

window.SurimundoRegaloEspecial = function() {

    const entregado = gainCoins(

        500,

        "Regalito extraordinario de tu Suricatin",

        "regalo-especial-v15"

    );

    actualizarSaldoV15();

    return {

        ok: entregado,

        monedas: entregado ? 500 : 0,

        saldo: state.coins

    };
};

/* COFRE DIARIO */

window.SurimundoCofreDiario = function() {

    const hoy = nowPeruDate();

    const entregado = gainCoins(

        50,

        "Cofre diario del amor",

        `cofre-amor-${hoy}`

    );

    actualizarSaldoV15();

    return {

        ok: entregado,

        monedas: entregado ? 50 : 0,

        saldo: state.coins

    };
};

/* ESTADO DE LOS PREMIOS */

window.SurimundoEstadoPremios = function() {

    const hoy = nowPeruDate();

    return {

        saldo: state.coins,

        especial: state.rewards.includes(
            "regalo-especial-v15"
        ),

        diario: state.rewards.includes(
            `cofre-amor-${hoy}`
        )

    };
};

/* PREMIOS POR REGALOS DEL CALENDARIO */

window.SurimundoPremiosV15 = function(dia) {

    syncCalendarRewards();

    if (
        Number.isInteger(dia) &&
        dia >= 1 &&
        dia <= 24 &&
        typeof estaAbierto === "function" &&
        estaAbierto(dia) &&
        fechaPeru() > fechaRegalo(dia)
    ) {

        gainCoins(

            25,

            `Recuperaste el regalo del día ${dia}`,

            `recuperacion-amor-${dia}`

        );
    }

    unlockAchievements();

    actualizarSaldoV15();

    return state.coins;
};

/* ==========================================
   PREMIOS MEJORADOS DEL ARCADE
========================================== */

window.SurimundoArcadePremio = function(
    juego,
    cantidad
) {

    const permitidos = [

        "runner",
        "laberinto",
        "chef",
        "pesca"

    ];

    if (!permitidos.includes(juego)) return 0;

    cantidad = Math.min(

        100,

        Math.max(
            0,
            Math.floor(Number(cantidad) || 0)
        )
    );

    if (!cantidad) return 0;

    const hoy = nowPeruDate();

    if (
        !state.arcadeDiario ||
        state.arcadeDiario.fecha !== hoy
    ) {

        state.arcadeDiario = {

            fecha: hoy,

            juegos: {}

        };
    }

    const acumulado = Number(

        state.arcadeDiario.juegos[juego] || 0

    );

    const premio = Math.min(

        cantidad,

        Math.max(0, 200 - acumulado)

    );

    if (!premio) return 0;

    state.arcadeDiario.juegos[juego] =
        acumulado + premio;

    gainCoins(

        premio,

        "Premio del Arcade: " + juego

    );

    actualizarSaldoV15();

    return premio;
};


    /* V16 - Nuestro hogar juntos: una sola cartera */
    for(const f of [{id:"helado",emoji:"🍦",name:"Heladito",price:8,value:18},{id:"choco-caliente",emoji:"☕",name:"Chocolatito caliente",price:8,value:16}]) if(!FOODS.some(x=>x.id===f.id)) FOODS.push(f);
    const homeFurniture=[
      ["sofa","🛋️","Sofacito",90,"sala"],["televisor","📺","Televisor",120,"sala"],["mesa","🪑","Mesita romántica",45,"sala"],["alfombra","🟫","Alfombrita",30,"sala"],["vela","🕯️","Velitas",20,"amor"],["cama","🛏️","Camita",100,"dormitorio"],["almohada","🛌","Almohadita",20,"dormitorio"],["refrigeradora","🧊","Refrigeradora",90,"cocina"],["cocinita","🍳","Cocinita",80,"cocina"],["cafetera","☕","Cafetera",45,"cocina"],["banera","🛁","Bañera",75,"bano"],["espejo","🪞","Espejito",35,"bano"],["ducha","🚿","Duchita",45,"bano"],["consola","🎮","Consola",120,"juegos"],["arcade","🕹️","Máquina Arcade",180,"juegos"],["pelota","⚽","Pelotita",20,"juegos"],["lampara","💡","Lamparita",25,"sala"],["biblioteca","📚","Biblioteca",65,"sala"],["corazon","💖","Corazón",25,"amor"],["reloj","🕰️","Reloj",45,"sala"],["cofre","🧰","Cofre",60,"amor"],["musica","🎵","Equipo de música",70,"sala"],["canasta","🧺","Canastita",20,"cocina"],["ventana","🪟","Ventanita",50,"dormitorio"]
    ].map(([id,emoji,name,price,room])=>({id,emoji,name,price,room}));
    const homeClothes=[["original","🎀","Original",0],["navidad","🎅","Navideño",35],["pijama","🌙","Pijamita",30],["princesa","👑","Princesita",90],["chef","👩‍🍳","Chef",50],["aventura","🧭","Aventurera",65],["aniversario","💖","Nueve meses",0]].map(([id,emoji,name,price])=>({id,emoji,name,price}));
    const homeReady=()=>nowPeruDate()>="2026-12-14";
    function homeState(){
      const h=state.homeV16 ||= {};
      h.arrived=!!h.arrived;
      h.room=Object.hasOwn(ROOMS,h.room)?h.room:"sala";
      h.owned=Array.isArray(h.owned)?h.owned:[];
      h.positions=h.positions&&typeof h.positions==="object"?h.positions:{};
      h.clothes=Array.isArray(h.clothes)?h.clothes:["original"];
      h.outfit=homeClothes.some(x=>x.id===h.outfit)&&h.clothes.includes(h.outfit)?h.outfit:"original";
      h.tamal={hunger:85,happiness:90,energy:95,hygiene:90,love:95,...h.tamal};
      h.day=h.day||"";h.tasks=Array.isArray(h.tasks)?h.tasks:[];
      if(typeof h.scene!=="string")h.scene="pareja";
      h.message=h.message||"Nuestro hogar está lleno de amor.";
      return h;
    }
    function homeRefresh(){save();const el=document.getElementById("swEntryCoins");if(el)el.textContent=state.coins;updateTopInfo();notifyWardrobeChange()}
    function homeCatalog(){return [...DECORATIONS.map(x=>({...x,room:"sala",original:true})),...homeFurniture]}
    function homeOwned(id){return state.decorations.includes(id)||homeState().owned.includes(id)}
    function homeActive(){return homeReady()&&homeState().arrived}
    function homeMission(type){const h=homeState(),today=nowPeruDate();if(h.day!==today){h.day=today;h.tasks=[]}if(!h.tasks.includes(type))h.tasks.push(type);return h.tasks.length>=3&&gainCoins(100,"Tres actividades juntos","hogar-pareja-"+today)}
    window.SurimundoHogar={
      snapshot(){const h=homeState();ensureWardrobeState();return JSON.parse(JSON.stringify({ready:homeReady(),home:h,coins:state.coins,suri:{hunger:state.hunger,happiness:state.happiness,energy:state.energy,hygiene:state.hygiene,love:state.love},catalog:homeCatalog().map(x=>({...x,owned:homeOwned(x.id)})),foods:FOODS.map(f=>({...f,count:state.inventory[f.id]||0})),clothes:homeClothes,wardrobe:state.wardrobe,tasks:h.day===nowPeruDate()?h.tasks:[],dailyPaid:state.rewards.includes("hogar-pareja-"+nowPeruDate())}))},
      arrive(){if(!homeReady())return false;const h=homeState();if(h.arrived)return true;h.arrived=true;for(const id of ["sofa","cama","mesa","lampara"])if(!h.owned.includes(id))h.owned.push(id);if(!h.clothes.includes("aniversario"))h.clothes.push("aniversario");h.outfit="aniversario";h.positions.sofa||={room:"sala",x:20,y:75,size:65,rotation:0};h.positions.cama||={room:"dormitorio",x:76,y:75,size:70,rotation:0};h.scene="abrazo";h.message="¡Por fin estamos juntitos!";gainCoins(300,"Bienvenida de Tamalito","hogar-bienvenida-tamalito-v16");homeRefresh();return true},
      buy(id){if(!homeActive())return false;const item=homeCatalog().find(x=>x.id===id);if(!item)return false;if(homeOwned(id))return true;if(item.exclusive)return false;if(!spendCoins(item.price,item.name))return false;if(item.original){state.decorations.push(id);giveXP(10);unlockAchievements()}else homeState().owned.push(id);homeRefresh();return true},
      place(id,pos){if(!homeActive()||!homeOwned(id))return false;const h=homeState();if(pos===null){delete h.positions[id];save();return true}if(!pos||!Object.hasOwn(ROOMS,pos.room))return false;const limit=(n,min,max,f)=>Number.isFinite(Number(n))?Math.max(min,Math.min(max,Number(n))):f;h.positions[id]={room:pos.room,x:limit(pos.x,8,92,25),y:limit(pos.y,12,90,70),size:limit(pos.size,25,110,55),rotation:limit(pos.rotation,-180,180,0)};save();return true},
      room(id){if(!homeActive()||!Object.hasOwn(ROOMS,id))return false;const h=homeState();h.room=id;h.scene="";save();return true},
      outfit(id){if(!homeActive())return false;const item=homeClothes.find(x=>x.id===id),h=homeState();if(!item)return false;if(!h.clothes.includes(id)){if(item.price&&!spendCoins(item.price,item.name))return false;h.clothes.push(id)}h.outfit=id;homeRefresh();return true},
      food(id,share){if(!homeActive())return false;const f=FOODS.find(x=>x.id===id),h=homeState();if(!f)return false;if(!share){if(!spendCoins(f.price,f.name))return false;state.inventory[id]=(state.inventory[id]||0)+1;homeRefresh();return true}if((state.inventory[id]||0)<1)return false;state.inventory[id]--;state.hunger=clamp(state.hunger+f.value);h.tamal.hunger=clamp(h.tamal.hunger+f.value);state.happiness=clamp(state.happiness+8);h.tamal.happiness=clamp(h.tamal.happiness+10);state.actions.feed++;h.room="cocina";h.scene="pareja";h.message="¡Ñam ñam! Compartimos "+f.name+".";careReward();giveXP(7);unlockAchievements();const reward=homeMission("comer");homeRefresh();return {reward}},
      activity(id){if(!homeActive())return false;const opts={abrazo:["amor","abrazo","¡Qué bonito tenerte a mi ladito!",{happiness:12,love:10},"pet"],beso:["amor","besitos","¡Muak, muak!",{happiness:10,love:15},"kiss"],dormir:["dormitorio","dormir","Dulces sueños, mi amor.",{energy:30,happiness:5},"sleep"],jugar:["juegos","regalos","¡Una aventura para los dos!",{energy:-5,happiness:18},"play"],bano:["bano","pareja","¡Limpitos y felices!",{hygiene:25,happiness:5},"bath"],pelicula:["sala","abrazo","Una peliculita y una mantita.",{happiness:12,love:5},"pet"],bailar:["sala","besitos","¿Me regalas este baile?",{energy:-5,happiness:15,love:8},"play"]};if(!Object.hasOwn(opts,id))return false;const [room,scene,message,delta,action]=opts[id],h=homeState();if(delta.energy<0&&(state.energy<5||h.tamal.energy<5))return false;for(const [k,v] of Object.entries(delta)){state[k]=clamp(state[k]+v);h.tamal[k]=clamp(h.tamal[k]+v)}h.room=room;h.scene=scene;h.message=message;state.actions[action]++;careReward();giveXP(5);unlockAchievements();const reward=homeMission(id);homeRefresh();return {reward}}
    };


    /* V17: Navidad, premios únicos y catálogo integrado */
    for(const [id,emoji,name,price,room] of [
      ["nav-corona","🎀","Corona navideña",25,"sala"],["nav-luces","✨","Luces navideñas",30,"sala"],
      ["nav-nieve","⛄","Muñeco de nieve",35,"sala"],["nav-calcetin","🧦","Calcetines navideños",20,"sala"],
      ["nav-campana","🔔","Campanitas",20,"sala"],["nav-regalos","🎁","Regalos bajo el árbol",35,"sala"],
      ["nav-galletas","🍪","Bandeja navideña",20,"cocina"],["nav-estrella","⭐","Estrella de Nochebuena",50,"amor"],
      ["nav-trineo","🛷","Trineo de Navidad",75,"juegos"],["nav-farol","🏮","Farol navideño",30,"sala"],
      ["nav-peluche","🧸","Peluche de Navidad",45,"dormitorio"]
    ]) if(!homeFurniture.some(x=>x.id===id))homeFurniture.push({id,emoji,name,price,room});
    const navDates=["2026-12-17","2026-12-18","2026-12-19","2026-12-20","2026-12-21","2026-12-22","2026-12-23","2026-12-24"];
    const navGameCaps={noel:150,nieve:100,galletas:100,regalos:150,besitos:100,trineo:150,puzzle:100};
    function navState(){
      const n=state.navidadV17 ||= {};
      n.ornaments=Array.isArray(n.ornaments)?n.ornaments:[];
      n.missions=Array.isArray(n.missions)?n.missions:[];
      n.steps=Array.isArray(n.steps)?n.steps:[];
      n.records=n.records&&typeof n.records==="object"?n.records:{};
      n.games=n.games&&typeof n.games==="object"?n.games:{};
      n.settings={lights:true,snow:true,night:false,...n.settings};
      return n;
    }
    window.SurimundoNavidad={
      snapshot(){const n=navState();return JSON.parse(JSON.stringify({today:nowPeruDate(),coins:state.coins,n,finalPaid:state.rewards.includes("navidad-v17-final"),arrived:homeState().arrived}))},
      setting(k,v){if(!["lights","snow","night"].includes(k))return false;navState().settings[k]=!!v;save();return true},
      ornament(i){if(!Number.isInteger(i)||i<1||i>24||nowPeruDate()<"2026-12-"+String(i).padStart(2,"0"))return false;const a=navState().ornaments;if(!a.includes(i)){a.push(i);gainCoins(5,"Adorno del árbol "+i,"nav-adorn-"+i);homeRefresh()}return true},
      mission(day){if(!Number.isInteger(day)||day<17||day>24||nowPeruDate()<navDates[day-17])return false;const n=navState();if(!n.missions.includes(day))n.missions.push(day);const paid=gainCoins(75,"Misión navideña "+day,"nav-mission-"+day);homeRefresh();return {paid}},
      game(id,score){if(!Object.hasOwn(navGameCaps,id)||!Number.isFinite(score)||score<0)return false;const n=navState(),today=nowPeruDate(),cap=navGameCaps[id];score=Math.floor(score);n.records[id]=Math.max(n.records[id]||0,score);if(n.gameDay!==today){n.gameDay=today;n.games={}}const remaining=Math.max(0,cap-(n.games[id]||0));const amount=Math.min(remaining,Math.floor(score));if(amount){n.games[id]=(n.games[id]||0)+amount;gainCoins(amount,"Juego navideño "+id)}homeRefresh();return amount},
      step(id){if(nowPeruDate()<"2026-12-24"||!["bienvenida","pelicula","cena","arbol","regalos","carta","fiesta","futuro"].includes(id))return false;const n=navState();if(!n.steps.includes(id))n.steps.push(id);save();return true},
      final(){if(nowPeruDate()<"2026-12-24"||navState().steps.length<8)return false;const paid=gainCoins(1000,"Nuestra gran Nochebuena","navidad-v17-final");const h=homeState();for(const id of ["nav-estrella","nav-trineo","nav-peluche"])if(!h.owned.includes(id))h.owned.push(id);homeRefresh();return {paid}},
      note(k,v){if(!["letter","wish","dinner","snowman"].includes(k))return false;navState()[k]=String(v).slice(0,2000);save();return true}
    };


    /* V17.2: persistent adventures in the same Suricoins account */
    const adventureCars=[["pie","🚶","A pie",0],["bici","🚲","Bicicleta para dos",90],["auto","🚗","Carrito de amor",250],["trineo","🛷","Trineo mágico",350]].map(([id,emoji,name,price])=>({id,emoji,name,price}));
    const adventurePets=[["perrito","🐶","Perrito",100],["gatito","🐱","Gatito",100],["conejo","🐰","Conejito",80]].map(([id,emoji,name,price])=>({id,emoji,name,price}));
    const adventureSeeds=[["rosa","🌹","Rosa",12,60,35],["tulipan","🌷","Tulipán",10,45,30],["girasol","🌻","Girasol",15,90,45]].map(([id,emoji,name,price,seconds,reward])=>({id,emoji,name,price,seconds,reward}));
    const adventureUpgrades=[["terraza","🌿","Terraza romántica",120],["cine","📽️","Cine en casa",160],["jardin","🌸","Jardín privado",180],["garaje","🚗","Garaje",140]].map(([id,emoji,name,price])=>({id,emoji,name,price}));
    const adventureRides=[["rueda","🎡","Rueda de la fortuna",10],["carrusel","🎠","Carrusel",8],["tren","🚂","Tren navideño",0]].map(([id,emoji,name,price])=>({id,emoji,name,price}));
    for(const f of [{id:"paneton",emoji:"🍞",name:"Panetón",price:12,value:20},{id:"jugo",emoji:"🧃",name:"Juguito",price:7,value:12},{id:"pastel",emoji:"🍰",name:"Pastelito",price:14,value:23}])if(!FOODS.some(x=>x.id===f.id))FOODS.push(f);
    for(const [id,emoji,name] of [["terraza","🌿","Rincón de terraza"],["cine","📽️","Proyector de cine"],["jardin","🌸","Jardín de flores"],["garaje","🚗","Carrito decorativo"]])if(!homeFurniture.some(x=>x.id==="exp-"+id))homeFurniture.push({id:"exp-"+id,emoji,name,price:999999,room:"sala",exclusive:true});
    function adventureState(){
      const a=state.adventureV172 ||= {};
      a.cars=Array.isArray(a.cars)?a.cars:["pie"];
      a.car=a.cars.includes(a.car)?a.car:"pie";
      a.pets=a.pets&&typeof a.pets==="object"?a.pets:{};
      a.plots=Array.isArray(a.plots)?a.plots:[null,null,null,null];
      a.upgrades=Array.isArray(a.upgrades)?a.upgrades:[];
      a.treasures=Array.isArray(a.treasures)?a.treasures:[];
      a.rides=Array.isArray(a.rides)?a.rides:[];
      a.flowers=Number(a.flowers)||0;
      const today=nowPeruDate();
      if(a.day!==today){a.day=today;a.treasures=[];a.rides=[];a.petCare=[]}
      a.petCare=Array.isArray(a.petCare)?a.petCare:[];
      return a;
    }
    window.SurimundoAventuras={
      snapshot(){const a=adventureState();return JSON.parse(JSON.stringify({a,coins:state.coins,today:nowPeruDate(),cars:adventureCars,pets:adventurePets,seeds:adventureSeeds,upgrades:adventureUpgrades,rides:adventureRides,foods:FOODS.map(f=>({...f,count:state.inventory[f.id]||0})),arrived:homeState().arrived}))},
      car(id){const a=adventureState(),c=adventureCars.find(x=>x.id===id);if(!c)return false;if(!a.cars.includes(id)){if(!spendCoins(c.price,c.name))return false;a.cars.push(id)}a.car=id;homeRefresh();return true},
      treasure(i){const a=adventureState();if(!Number.isInteger(i)||i<0||i>4||a.treasures.includes(i))return false;a.treasures.push(i);const amount=20+i*5;gainCoins(amount,"Tesoro del pueblito","v172-treasure-"+a.day+"-"+i);homeRefresh();return {amount}},
      adopt(id){const a=adventureState(),p=adventurePets.find(x=>x.id===id);if(!p)return false;if(a.pets[id])return true;if(!spendCoins(p.price,p.name))return false;a.pets[id]={name:p.name,hunger:75,happiness:80,energy:90};homeRefresh();return true},
      petName(id,name){const p=adventureState().pets[id];if(!p)return false;p.name=String(name).trim().slice(0,24)||"Mascotita";save();return true},
      petCare(id,kind){const a=adventureState(),p=a.pets[id];if(!p||!["feed","play","sleep"].includes(kind))return false;if(kind==="feed"){if(!spendCoins(3,"Comidita de mascota"))return false;p.hunger=clamp(p.hunger+25)}if(kind==="play"){if(p.energy<10)return false;p.energy=clamp(p.energy-10);p.happiness=clamp(p.happiness+20)}if(kind==="sleep")p.energy=clamp(p.energy+30);const k=id+"-"+kind;if(!a.petCare.includes(k))a.petCare.push(k);const paid=["feed","play","sleep"].every(x=>a.petCare.includes(id+"-"+x))&&gainCoins(25,"Cuidado de mascota","v172-pet-"+a.day+"-"+id);homeRefresh();return {paid}},
      plant(i,id){const a=adventureState(),f=adventureSeeds.find(x=>x.id===id);if(!Number.isInteger(i)||i<0||i>=4||a.plots[i]||!f)return false;if(!spendCoins(f.price,"Semilla de "+f.name))return false;a.plots[i]={id,planted:Date.now(),ready:Date.now()+f.seconds*1000,watered:false};homeRefresh();return true},
      water(i){const p=adventureState().plots[i];if(!p||p.watered)return false;p.watered=true;p.ready=Math.max(Date.now(),p.ready-15000);save();return true},
      harvest(i){const a=adventureState(),p=a.plots[i];if(!p||Date.now()<p.ready)return false;const f=adventureSeeds.find(x=>x.id===p.id);if(!f)return false;a.plots[i]=null;a.flowers++;gainCoins(f.reward,"Cosecha de "+f.name);homeRefresh();return {amount:f.reward}},
      ride(id){const a=adventureState(),r=adventureRides.find(x=>x.id===id);if(!r)return false;if(r.price&&!spendCoins(r.price,r.name))return false;if(!a.rides.includes(id))a.rides.push(id);const paid=a.rides.length===3&&gainCoins(50,"Paseo completo","v172-rides-"+a.day);homeRefresh();return {paid}},
      grocery(id){const f=FOODS.find(x=>x.id===id);if(!f||!spendCoins(f.price,f.name))return false;state.inventory[id]=(state.inventory[id]||0)+1;homeRefresh();return true},
      upgrade(id){const a=adventureState(),u=adventureUpgrades.find(x=>x.id===id);if(!u||!homeState().arrived)return false;if(a.upgrades.includes(id))return true;if(!spendCoins(u.price,u.name))return false;a.upgrades.push(id);const h=homeState(),item="exp-"+id;if(!h.owned.includes(item))h.owned.push(item);homeRefresh();return true}
    };


    window.SurimundoFinal18={
      reward(id){
        const rules={date:[21,150],museum:[22,150],story:[23,500],events:[24,300]};
        if(!Object.hasOwn(rules,id))return false;
        const [day,amount]=rules[id];
        if(nowPeruDate()<"2026-12-"+day)return false;
        if(id==="events"&&Date.now()<Date.parse("2026-12-24T23:59:00-05:00"))return false;
        const paid=gainCoins(amount,"Cuatro días, un pequeño infinito: "+id,"navidad-final-18-"+id);
        if(id==="story"){
          const h=homeState(),item="final18-star";
          if(!h.owned.includes(item))h.owned.push(item);
        }
        homeRefresh();return {paid,amount:paid?amount:0};
      }
    };
    if(!homeFurniture.some(x=>x.id==="final18-star"))homeFurniture.push({id:"final18-star",emoji:"🌟",name:"Estrella legendaria del amor",price:999999,room:"amor",exclusive:true});


    /* Gaming World: rewards and level progress share Surimundo storage. */
    const gamingLimits={adventure:30,kart:15,candy:50,maze:50,chef:8,puzzle:6,fishing:12,tycoon:10};
    function gamingState(){const g=state.gamingV18 ||= {};g.levels=g.levels||{};g.records=g.records||{};g.xp=Number(g.xp)||0;g.wins=Number(g.wins)||0;g.plays=Number(g.plays)||0;return g}
    window.SuriGaming={
      snapshot(){return JSON.parse(JSON.stringify({coins:state.coins,g:gamingState(),limits:gamingLimits}))},
      result(id,level,score,won,stars){
        if(!Object.hasOwn(gamingLimits,id)||!Number.isInteger(level)||level<1||level>gamingLimits[id]||!Number.isFinite(score))return false;
        const g=gamingState(),unlocked=g.levels[id]||1;if(level>unlocked)return false;
        g.plays++;const key=id+"-"+level;
        const rec=g.records[key]||{score:0,stars:0,won:false};
        rec.score=Math.max(rec.score,Math.max(0,Math.floor(score)));
        let coins=0;
        if(won){const n=Math.max(1,Math.min(3,Math.floor(stars)||1));if(!rec.won){g.wins++;g.xp+=25+level*3;coins=25+level*5;if(gainCoins(coins,"Gaming World "+id+" nivel "+level,"gaming-v18-"+key)===false)coins=0}rec.won=true;rec.stars=Math.max(rec.stars,n);g.levels[id]=Math.min(gamingLimits[id],Math.max(unlocked,level+1))}
        g.records[key]=rec;homeRefresh();return {coins,unlocked:g.levels[id]||1};
      }
    };

    installEntry();

    setInterval(() => {
        bootstrapRewards();
        updateTopInfo();
    }, 15000);

    console.log("Surimundo V10.1 cargado correctamente.");
})();
