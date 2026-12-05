(() => {
    "use strict";

    if (document.getElementById("ev14Entrada")) return;

    const KEY = "suricatin-evento14-v1";
    const EVENT_DATE = "2026-12-14";
    const ZONE = "America/Lima";

    let claimed = false;

    try {
        claimed = localStorage.getItem(KEY) === "ok";
    } catch {}

    function peruToday() {
        const p = new Intl.DateTimeFormat("en-CA", {
            timeZone: ZONE,
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).formatToParts(new Date());

        const d = {};
        p.forEach(x => d[x.type] = x.value);
        return `${d.year}-${d.month}-${d.day}`;
    }

    function unlocked() {
        return peruToday() >= EVENT_DATE;
    }

    function countdown() {
        const diff = Math.max(0, new Date(EVENT_DATE + "T00:00:00-05:00").getTime() - Date.now());
        const s = Math.floor(diff / 1000);
        const d = Math.floor(s / 86400);
        const h = Math.floor(s / 3600) % 24;
        const m = Math.floor(s / 60) % 60;
        const sec = s % 60;
        return `${d}d ${h}h ${m}m ${sec}s`;
    }

    const css = document.createElement("style");
    css.textContent = `
        .ev14-entrada{
            max-width:1100px;
            margin:25px auto;
            padding:25px;
            text-align:center;
            border-radius:24px;
            border:2px solid #d4b36e;
            background:linear-gradient(135deg,#5a2430,#2b1c21);
            color:#fff0de;
        }
        .ev14-entrada h2{
            color:#ffdca3;
            font-family:Georgia,serif;
            font-size:clamp(26px,5vw,42px);
        }
        .ev14-btn{
            border:1px solid #e6c382;
            border-radius:24px;
            background:#b73428;
            color:#fff4e4;
            font-family:inherit;
            font-weight:700;
            padding:12px 18px;
            cursor:pointer;
            margin:5px;
        }
        .ev14-app{
            position:fixed;
            inset:0;
            z-index:54000;
            background:#24181d;
            color:#ffeeda;
            overflow:auto;
            font-family:Georgia,serif;
        }
        .ev14-app *{ box-sizing:border-box; }
        .ev14-header{
            position:sticky;
            top:0;
            background:#47232d;
            border-bottom:1px solid #d6b06d;
            display:flex;
            justify-content:space-between;
            align-items:center;
            padding:15px;
        }
        .ev14-main{
            max-width:900px;
            margin:auto;
            padding:20px 15px 55px;
        }
        .ev14-card{
            background:#fff1de;
            color:#7f3126;
            border:2px solid #d1ae70;
            border-radius:24px;
            padding:25px;
            text-align:center;
            box-shadow:0 12px 22px #0002;
        }
        .ev14-card h1{
            font-size:clamp(28px,5vw,46px);
        }
    `;
    document.head.appendChild(css);

    let app = null;
    let main = null;
    let oldOverflow = "";

    function claimReward() {
        if (claimed) return;

        const api = window.SurimundoAPI || null;

        if (api) {
            api.addCoins(100, "Evento especial 14 de diciembre");
            api.unlockOutfit("aniversario9");
            api.equipOutfit("aniversario9");
        }

        claimed = true;

        try {
            localStorage.setItem(KEY, "ok");
        } catch {}

        if (typeof lanzarCorazones === "function") {
            lanzarCorazones(45);
        }

        render();
        updateEntry();
    }

    function render() {
        if (!main) return;

        if (!unlocked()) {
            main.innerHTML = `
                <article class="ev14-card">
                    <div style="font-size:70px">💝</div>
                    <small>CELEBRACION ESPECIAL</small>
                    <h1>Evento del 14 de diciembre</h1>
                    <p>Ese día Tamalito encontrará una celebración distinta, dedicada a ustedes.</p>
                    <h2>${countdown()}</h2>
                    <p>Incluye:</p>
                    <p>🎂 celebración romántica · 💌 carta especial · 🪙 100 Suricoins · 👗 vestuario exclusivo</p>
                </article>
            `;
            return;
        }

        main.innerHTML = `
            <article class="ev14-card">
                <div style="font-size:70px">🎂</div>
                <small>NUESTRO DIA ESPECIAL</small>
                <h1>¡Felices 9 meses, mi Tamalito!</h1>
                <p>
                    Hoy celebramos un capítulo muy importante de nuestra historia.
                    Gracias por cada risa, cada abracito, cada besito y cada momento bonito
                    que hemos ido construyendo juntos.
                </p>

                <p>
                    Este pequeño mundo fue hecho pensando en ti, para que siempre tengas
                    un rinconcito donde recordar cuánto te quiero.
                </p>

                <h2>Premios del evento</h2>
                <p>🪙 100 Suricoins</p>
                <p>👗 Vestuario exclusivo: <strong>9 meses de amor</strong></p>

                ${
                    claimed
                        ? `
                            <h3>✅ Premio reclamado</h3>
                            <p>Ya se añadieron los Suricoins y el vestuario exclusivo.</p>
                        `
                        : `
                            <button class="ev14-btn" id="ev14Claim">
                                Reclamar sorpresa ❤️
                            </button>
                        `
                }

                <div style="margin-top:18px">
                    <button class="ev14-btn" id="ev14Close2">Cerrar</button>
                </div>
            </article>
        `;

        const btn = main.querySelector("#ev14Claim");
        if (btn) btn.onclick = claimReward;

        const closeBtn = main.querySelector("#ev14Close2");
        if (closeBtn) closeBtn.onclick = close;
    }

    function close() {
        if (!app) return;
        app.remove();
        app = null;
        main = null;
        document.body.style.overflow = oldOverflow;
        document.removeEventListener("keydown", esc);
        updateEntry();
    }

    function esc(e) {
        if (e.key === "Escape") close();
    }

    function open() {
        if (app) return;

        app = document.createElement("section");
        app.className = "ev14-app";
        app.innerHTML = `
            <header class="ev14-header">
                <h2>💝 Evento especial del 14</h2>
                <button class="ev14-btn" id="ev14Close">× Cerrar</button>
            </header>
            <main class="ev14-main"></main>
        `;

        oldOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.body.appendChild(app);

        main = app.querySelector(".ev14-main");
        app.querySelector("#ev14Close").onclick = close;
        document.addEventListener("keydown", esc);

        render();
    }

    function updateEntry() {
        const entry = document.getElementById("ev14Entrada");
        if (!entry) return;

        entry.innerHTML = `
            <small>ANIVERSARIO ESPECIAL</small>
            <h2>💝 Evento del 14 de diciembre</h2>
            <p>Una sorpresa distinta para celebrar sus 9 meses.</p>
            <p><strong>Estado:</strong> ${
                !unlocked()
                    ? "Se abre en " + countdown()
                    : claimed
                        ? "Premio reclamado"
                        : "Disponible"
            }</p>
            <button class="ev14-btn">Ver evento ❤️</button>
        `;

        entry.querySelector("button").onclick = open;
    }

    const entry = document.createElement("section");
    entry.id = "ev14Entrada";
    entry.className = "ev14-entrada";

    const ref =
        document.getElementById("cpEntrada") ||
        document.getElementById("vdEntrada") ||
        document.querySelector(".final-nav");

    if (ref) ref.after(entry);
    else document.body.appendChild(entry);

    updateEntry();
    setInterval(updateEntry, 1000);

    const nav = document.querySelector(".final-nav-interior");
    if (nav) {
        const b = document.createElement("button");
        b.className = "final-nav-boton";
        b.textContent = "💝 Evento 14";
        b.onclick = open;
        nav.appendChild(b);
    }
})();
