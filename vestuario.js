(() => {
    "use strict";

    if (document.getElementById("vdEntrada")) return;

    const OUTFITS = [
        {
            id: "navidad",
            nombre: "Traje navideño",
            precio: 0,
            icono: "🎄",
            detalle: "El clásico traje de Suricatin para diciembre."
        },
        {
            id: "pijama",
            nombre: "Pijamita",
            precio: 35,
            icono: "🌙",
            detalle: "Ideal para descansar y dormir junto a Tamalito."
        },
        {
            id: "chef",
            nombre: "Suricatin Chef",
            precio: 60,
            icono: "🍕",
            detalle: "Para preparar pizzitas con muchísimo amor."
        },
        {
            id: "aventurero",
            nombre: "Aventurero",
            precio: 80,
            icono: "🧭",
            detalle: "Para salir a descubrir el mundo contigo."
        },
        {
            id: "gala",
            nombre: "Traje de gala",
            precio: 100,
            icono: "🎩",
            detalle: "Elegante y especial para ocasiones importantes."
        },
        {
            id: "rey-amor",
            nombre: "Rey del amor",
            precio: 250,
            icono: "👑",
            detalle: "La prenda más especial de toda la colección."
        },
        {
            id: "aniversario9",
            nombre: "9 meses de amor",
            precio: null,
            icono: "💖",
            detalle: "Vestuario exclusivo desbloqueado en el evento del 14 de diciembre.",
            exclusivo: true
        }
    ];

    const css = document.createElement("style");
    css.textContent = `
        .vd-entrada{
            max-width:1100px;
            margin:25px auto;
            padding:25px;
            text-align:center;
            border-radius:24px;
            border:2px solid #c8a460;
            background:linear-gradient(135deg,#345239,#1c2f24);
            color:#f5e6c9;
        }
        .vd-entrada h2{
            color:#efd396;
            font-family:Georgia,serif;
            font-size:clamp(26px,5vw,42px);
        }
        .vd-btn{
            border:1px solid #d5b574;
            border-radius:24px;
            background:#a92f24;
            color:#fff2dc;
            font-family:inherit;
            font-weight:700;
            padding:12px 18px;
            cursor:pointer;
            margin:5px;
        }
        .vd-app{
            position:fixed;
            inset:0;
            z-index:52000;
            background:#16291d;
            color:#f4e7cb;
            overflow:auto;
            font-family:Georgia,serif;
        }
        .vd-app *{ box-sizing:border-box; }
        .vd-header{
            position:sticky;
            top:0;
            z-index:3;
            display:flex;
            justify-content:space-between;
            align-items:center;
            padding:15px;
            border-bottom:1px solid #c7a562;
            background:#20392b;
        }
        .vd-main{
            max-width:1150px;
            margin:auto;
            padding:20px 15px 55px;
        }
        .vd-preview{
            max-width:720px;
            margin:0 auto 20px;
            background:#f7e8cb;
            color:#7c3426;
            border:2px solid #c9a35e;
            border-radius:22px;
            padding:20px;
            text-align:center;
        }
        .vd-suricatin{
            width:160px;
            height:160px;
            border-radius:50%;
            margin:10px auto 15px;
            display:flex;
            align-items:center;
            justify-content:center;
            font-size:70px;
            background:radial-gradient(circle at top,#fff7e7,#e8c67c);
            border:4px solid #c79b54;
            box-shadow:0 10px 20px #0002;
        }
        .vd-grid{
            display:grid;
            grid-template-columns:repeat(3,1fr);
            gap:15px;
        }
        .vd-card{
            background:#fff4df;
            color:#7e3225;
            border:2px solid #d0b177;
            border-radius:18px;
            padding:18px 12px;
            text-align:center;
            box-shadow:0 8px 18px #0002;
        }
        .vd-card .icono{
            font-size:50px;
            display:block;
            margin-bottom:10px;
        }
        .vd-card h3{
            margin:8px 0;
            font-size:18px;
        }
        .vd-badge{
            display:inline-block;
            padding:5px 10px;
            border-radius:20px;
            background:#ebd1a0;
            color:#7a3424;
            font-size:12px;
            margin-bottom:8px;
        }
        @media(max-width:760px){
            .vd-grid{ grid-template-columns:repeat(2,1fr); gap:10px; }
            .vd-entrada{ margin:20px 10px; }
        }
    `;
    document.head.appendChild(css);

    function api() {
        return window.SurimundoAPI || null;
    }

    function getOwned() {
        const a = api();
        if (!a) return ["navidad"];
        return a.getWardrobe().owned || ["navidad"];
    }

    function currentOutfit() {
        const a = api();
        if (!a) return "navidad";
        return a.getCurrentOutfit() || "navidad";
    }

    function currentData() {
        return OUTFITS.find(x => x.id === currentOutfit()) || OUTFITS[0];
    }

    let app = null;
    let main = null;
    let oldOverflow = "";

    function menu() {
        const a = api();
        const owned = getOwned();
        const current = currentOutfit();
        const coins = a ? a.getCoins() : 0;
        const actual = currentData();

        main.innerHTML = `
            <div class="vd-preview">
                <small>ARMARIO DE SURICATIN</small>
                <h1>👗 Vestuario</h1>
                <p>Compra ropita con Suricoins y cambia el look de Suricatin.</p>

                <div class="vd-suricatin">${actual.icono}</div>

                <h2>${actual.nombre}</h2>
                <p>${actual.detalle}</p>
                <p><strong>🪙 Saldo:</strong> ${coins} Suricoins</p>
            </div>

            <div class="vd-grid">
                ${OUTFITS.map(item => {
                    const isOwned = owned.includes(item.id);
                    const isCurrent = current === item.id;

                    return `
                        <article class="vd-card">
                            <span class="icono">${item.icono}</span>
                            <h3>${item.nombre}</h3>
                            <p>${item.detalle}</p>
                            <div class="vd-badge">
                                ${
                                    item.exclusivo
                                        ? (isOwned ? "Exclusivo desbloqueado" : "Exclusivo del 14 de diciembre")
                                        : item.precio === 0
                                            ? "Incluido"
                                            : "Precio: " + item.precio + " SC"
                                }
                            </div>
                            <div>
                                ${
                                    isCurrent
                                        ? `<button class="vd-btn" disabled>Equipado</button>`
                                        : isOwned
                                            ? `<button class="vd-btn" data-equip="${item.id}">Equipar</button>`
                                            : item.exclusivo
                                                ? `<button class="vd-btn" disabled>Bloqueado</button>`
                                                : `<button class="vd-btn" data-buy="${item.id}">Comprar</button>`
                                }
                            </div>
                        </article>
                    `;
                }).join("")}
            </div>
        `;

        main.querySelectorAll("[data-equip]").forEach(btn => {
            btn.onclick = () => {
                const a = api();
                if (!a) return;
                a.equipOutfit(btn.dataset.equip);
                menu();
            };
        });

        main.querySelectorAll("[data-buy]").forEach(btn => {
            btn.onclick = () => {
                const item = OUTFITS.find(x => x.id === btn.dataset.buy);
                const a = api();
                if (!a || !item) return;

                const ok = a.spendCoins(item.precio, "Vestuario: " + item.nombre);

                if (!ok) {
                    alert("No tienes suficientes Suricoins.");
                    return;
                }

                a.unlockOutfit(item.id);
                a.equipOutfit(item.id);
                menu();
            };
        });
    }

    function close() {
        if (!app) return;
        app.remove();
        app = null;
        main = null;
        document.body.style.overflow = oldOverflow;
        document.removeEventListener("keydown", esc);
        renderEntry();
    }

    function esc(e) {
        if (e.key === "Escape") close();
    }

    function open() {
        if (app) return;

        app = document.createElement("section");
        app.className = "vd-app";
        app.innerHTML = `
            <header class="vd-header">
                <h2>👗 Vestuario de Suricatin</h2>
                <button class="vd-btn" id="vdClose">× Cerrar</button>
            </header>
            <main class="vd-main"></main>
        `;

        oldOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.body.appendChild(app);

        main = app.querySelector(".vd-main");
        app.querySelector("#vdClose").onclick = close;
        document.addEventListener("keydown", esc);

        menu();
    }

    function renderEntry() {
        const actual = currentData();
        const a = api();
        const coins = a ? a.getCoins() : 0;
        const entry = document.getElementById("vdEntrada");
        if (!entry) return;

        entry.innerHTML = `
            <small>ESTILO Y PERSONALIZACION</small>
            <h2>👗 Vestuario de Suricatin</h2>
            <p>Compra, desbloquea y equipa ropita para Suricatin.</p>
            <p><strong>Vestuario actual:</strong> ${actual.nombre} ${actual.icono}</p>
            <p><strong>Saldo:</strong> ${coins} Suricoins</p>
            <button class="vd-btn">Abrir armario ❤️</button>
        `;

        entry.querySelector("button").onclick = open;
    }

    const entry = document.createElement("section");
    entry.id = "vdEntrada";
    entry.className = "vd-entrada";

    const ref =
        document.getElementById("hiEntrada") ||
        document.getElementById("saEntrada") ||
        document.getElementById("rxEntrada") ||
        document.getElementById("baulEntrada") ||
        document.querySelector(".final-nav");

    if (ref) ref.after(entry);
    else document.body.appendChild(entry);

    renderEntry();

    window.addEventListener("surimundo:wardrobeChanged", renderEntry);

    const nav = document.querySelector(".final-nav-interior");
    if (nav) {
        const b = document.createElement("button");
        b.className = "final-nav-boton";
        b.textContent = "👗 Vestuario";
        b.onclick = open;
        nav.appendChild(b);
    }
})();
