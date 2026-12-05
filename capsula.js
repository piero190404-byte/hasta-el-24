(() => {
    "use strict";

    if (document.getElementById("cpEntrada")) return;

    const KEY = "suricatin-capsula-tiempo-v1";
    const TARGET = "2027-03-14T00:00:00-05:00";

    let data = {
        cartas: []
    };

    try {
        const saved = JSON.parse(localStorage.getItem(KEY) || "null");
        if (saved && Array.isArray(saved.cartas)) {
            data = saved;
        }
    } catch {}

    function save() {
        try {
            localStorage.setItem(KEY, JSON.stringify(data));
        } catch {}
    }

    function remain() {
        const diff = Math.max(0, new Date(TARGET).getTime() - Date.now());
        const s = Math.floor(diff / 1000);
        const d = Math.floor(s / 86400);
        const h = Math.floor(s / 3600) % 24;
        const m = Math.floor(s / 60) % 60;
        const sec = s % 60;
        return `${d}d ${h}h ${m}m ${sec}s`;
    }

    function unlocked() {
        return Date.now() >= new Date(TARGET).getTime();
    }

    const css = document.createElement("style");
    css.textContent = `
        .cp-entrada{
            max-width:1100px;
            margin:25px auto;
            padding:25px;
            text-align:center;
            border-radius:24px;
            border:2px solid #c8a461;
            background:linear-gradient(135deg,#3b5238,#1f3124);
            color:#f6e8cd;
        }
        .cp-entrada h2{
            color:#f0d496;
            font-family:Georgia,serif;
            font-size:clamp(26px,5vw,42px);
        }
        .cp-btn{
            border:1px solid #d5b675;
            border-radius:24px;
            background:#aa3024;
            color:#fff4de;
            font-family:inherit;
            font-weight:700;
            padding:12px 18px;
            cursor:pointer;
            margin:5px;
        }
        .cp-app{
            position:fixed;
            inset:0;
            z-index:53000;
            background:#17271d;
            color:#f4e7ca;
            overflow:auto;
            font-family:Georgia,serif;
        }
        .cp-app *{ box-sizing:border-box; }
        .cp-header{
            position:sticky;
            top:0;
            background:#20392b;
            border-bottom:1px solid #c8a461;
            display:flex;
            justify-content:space-between;
            align-items:center;
            padding:15px;
        }
        .cp-main{
            max-width:1000px;
            margin:auto;
            padding:20px 15px 55px;
        }
        .cp-box{
            background:#f8ebd2;
            color:#7c3425;
            border:2px solid #c9a460;
            border-radius:22px;
            padding:20px;
            margin-bottom:18px;
        }
        .cp-form input,
        .cp-form textarea{
            width:100%;
            padding:12px;
            border-radius:14px;
            border:1px solid #c8a460;
            margin:6px 0 10px;
            font:inherit;
        }
        .cp-grid{
            display:grid;
            grid-template-columns:repeat(2,1fr);
            gap:15px;
        }
        .cp-carta{
            background:#fff6e5;
            color:#7b3525;
            border:2px solid #d1b176;
            border-radius:18px;
            padding:16px;
            text-align:left;
        }
        .cp-sellada{
            filter:blur(6px);
            user-select:none;
            pointer-events:none;
        }
        @media(max-width:760px){
            .cp-grid{ grid-template-columns:1fr; }
            .cp-entrada{ margin:20px 10px; }
        }
    `;
    document.head.appendChild(css);

    let app = null;
    let main = null;
    let oldOverflow = "";

    function render() {
        main.innerHTML = `
            <div class="cp-box">
                <small>NUESTRO PRIMER ANIVERSARIO</small>
                <h1>📦 Cápsula del tiempo</h1>
                <p>Guarda cartas para abrirlas el <strong>14 de marzo de 2027</strong>.</p>
                <h2>${unlocked() ? "¡La cápsula ya puede abrirse!" : remain()}</h2>
                <p>${data.cartas.length} recuerdo(s) guardado(s)</p>
            </div>

            <div class="cp-box cp-form">
                <h2>✍️ Guardar una nueva carta</h2>
                <input id="cpTitulo" type="text" placeholder="Título del recuerdo">
                <textarea id="cpMensaje" rows="5" placeholder="Escribe tu cartita para el futuro..."></textarea>
                <input id="cpPromesa" type="text" placeholder="Una promesa o deseo especial">
                <button class="cp-btn" id="cpGuardar">Guardar en la cápsula ❤️</button>
                <p id="cpAviso"></p>
            </div>

            <div class="cp-box">
                <h2>💌 Contenido guardado</h2>
                <div class="cp-grid" id="cpLista"></div>
            </div>
        `;

        main.querySelector("#cpGuardar").onclick = () => {
            const titulo = main.querySelector("#cpTitulo").value.trim();
            const mensaje = main.querySelector("#cpMensaje").value.trim();
            const promesa = main.querySelector("#cpPromesa").value.trim();
            const aviso = main.querySelector("#cpAviso");

            if (!titulo || !mensaje) {
                aviso.textContent = "Completa al menos el título y el mensaje.";
                return;
            }

            data.cartas.unshift({
                id: Date.now(),
                titulo,
                mensaje,
                promesa,
                fecha: new Date().toLocaleString()
            });

            save();
            render();
        };

        const list = main.querySelector("#cpLista");

        if (!data.cartas.length) {
            list.innerHTML = `<p>Aún no hay recuerdos guardados.</p>`;
            return;
        }

        data.cartas.forEach(carta => {
            const art = document.createElement("article");
            art.className = "cp-carta";

            if (unlocked()) {
                art.innerHTML = `
                    <h3>${carta.titulo}</h3>
                    <p><strong>Guardado:</strong> ${carta.fecha}</p>
                    <p>${carta.mensaje}</p>
                    ${carta.promesa ? `<p><strong>Promesa:</strong> ${carta.promesa}</p>` : ""}
                `;
            } else {
                art.innerHTML = `
                    <h3>💌 Carta sellada</h3>
                    <p><strong>Título:</strong> ${carta.titulo}</p>
                    <p class="cp-sellada">${carta.mensaje}</p>
                    <p><strong>Apertura:</strong> 14/03/2027</p>
                `;
            }

            list.appendChild(art);
        });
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
        app.className = "cp-app";
        app.innerHTML = `
            <header class="cp-header">
                <h2>📦 Cápsula del tiempo</h2>
                <button class="cp-btn" id="cpClose">× Cerrar</button>
            </header>
            <main class="cp-main"></main>
        `;

        oldOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.body.appendChild(app);

        main = app.querySelector(".cp-main");
        app.querySelector("#cpClose").onclick = close;
        document.addEventListener("keydown", esc);

        render();
    }

    function updateEntry() {
        const entry = document.getElementById("cpEntrada");
        if (!entry) return;

        entry.innerHTML = `
            <small>PARA NUESTRO FUTURO</small>
            <h2>📦 Cápsula del tiempo</h2>
            <p>Cartitas y promesas para abrir en nuestro primer aniversario.</p>
            <p><strong>Cuenta regresiva:</strong> ${unlocked() ? "Disponible" : remain()}</p>
            <p><strong>Guardados:</strong> ${data.cartas.length}</p>
            <button class="cp-btn">Abrir la cápsula ❤️</button>
        `;

        entry.querySelector("button").onclick = open;
    }

    const entry = document.createElement("section");
    entry.id = "cpEntrada";
    entry.className = "cp-entrada";

    const ref =
        document.getElementById("vdEntrada") ||
        document.getElementById("hiEntrada") ||
        document.getElementById("saEntrada") ||
        document.querySelector(".final-nav");

    if (ref) ref.after(entry);
    else document.body.appendChild(entry);

    updateEntry();

    setInterval(updateEntry, 1000);

    const nav = document.querySelector(".final-nav-interior");
    if (nav) {
        const b = document.createElement("button");
        b.className = "final-nav-boton";
        b.textContent = "📦 Cápsula";
        b.onclick = open;
        nav.appendChild(b);
    }
})();
