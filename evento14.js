
(() => {
    "use strict";

    /* ==========================================
       V14.2 - NUESTROS NUEVE MESES
       SURICATIN & TAMALITO
    ========================================== */

    if (document.getElementById("ev14Entrada")) return;

    const FECHA = new Date(
        "2026-12-14T00:00:00-05:00"
    ).getTime();

    const CLAVE = "suricatin-aniversario9-v2";

    const FOTOS = {

        pareja: "stickers/PAREJA.png",

        portada: "stickers/PORTADA.png",

        abrazo: "stickers/Abrazo navideño entre amigos-2.png",

        regalos: "stickers/Regalos navideños bajo el árbol-1.png",

        dormir: "stickers/Sueños navideños junto a la ventana-5.png",

        historia: "Comenzando nuestra historia.jpeg",

        sonrisa: "Tu sonrisa que me enamora.jpeg",

        besito: "Nuestro primer besito del álbum.jpeg",

        juntitos: "Siempre juntitos.jpeg",

        tranquilidad: "Momentos tranquilos contigo.jpeg",

        abrazados: "Un abrazo que se queda en el corazón.jpeg"

    };

    const ESTACIONES = [

        ["🌱", "Nuestro comienzo"],
        ["🥰", "Tu linda carita"],
        ["💋", "Nuestros besitos"],
        ["🍕", "Nuestra cita"],
        ["🗺️", "Nuestras aventuras"],
        ["💌", "Nuestros compromisos"],
        ["🎂", "Nuestra tortita"],
        ["🎁", "Nuestro regalo"],
        ["🎆", "Feliz vida juntos"]

    ];

    const DESEOS = [

        "Por todas nuestras primeras veces.",
        "Por nuestras risas y ocurrencias.",
        "Por nuestros abracitos.",
        "Por nuestros dulces besos.",
        "Por nuestras aventuras.",
        "Por nuestra confianza.",
        "Por nuestros sueños.",
        "Por todo lo que hemos aprendido.",
        "Por muchísimos meses más juntos."

    ];

    let datos = {

        estacion: 0,

        completadas: [],

        velas: Array(9).fill(true),

        besitos: 0,

        cena: {},

        promesas: [],

        premio: false

    };

    try {

        const anterior = JSON.parse(
            localStorage.getItem(CLAVE) || "null"
        );

        if (anterior) {
            datos = {...datos, ...anterior};
        }

    } catch {}

    function guardar() {

        try {

            localStorage.setItem(
                CLAVE,
                JSON.stringify(datos)
            );

            return true;

        } catch {

            return false;
        }
    }

    function disponible() {

        return Date.now() >= FECHA;

    }

    function ruta(archivo) {

        return archivo.split("/")
            .map(encodeURIComponent)
            .join("/");

    }

    function cuenta() {

        const s = Math.max(
            0,
            Math.floor((FECHA - Date.now()) / 1000)
        );

        return `${Math.floor(s/86400)}d `
            + `${Math.floor(s/3600)%24}h `
            + `${Math.floor(s/60)%60}m `
            + `${s%60}s`;

    }

    /* ==========================================
       DISEÑO ROMANTICO
    ========================================== */

    const css = document.createElement("style");

    css.textContent = `

        .an9-entrada {
            max-width:1100px;
            margin:25px auto;
            padding:30px 20px;
            text-align:center;
            background:radial-gradient(
                ellipse at top,#79384b,#2d1723
            );
            color:#ffe9cf;
            border:2px solid #d6b478;
            border-radius:25px;
        }

        .an9-entrada h2 {
            font-family:Georgia,serif;
            color:#ffdc9f;
            font-size:clamp(27px,5vw,43px);
        }

        .an9-app {
            position:fixed;
            inset:0;
            overflow:auto;
            z-index:60000;
            background:
                radial-gradient(
                    ellipse at top,#663346,#21131d
                );
            color:#ffecd4;
            font-family:Georgia,serif;
        }

        .an9-app * {
            box-sizing:border-box;
        }

        .an9-header {
            position:sticky;
            top:0;
            z-index:20;
            padding:14px;
            display:flex;
            align-items:center;
            justify-content:space-between;
            background:#402230f5;
            border-bottom:1px solid #d8b578;
        }

        .an9-header h2 {
            color:#f4d197;
            font-size:20px;
            margin:0;
        }

        .an9-main {
            max-width:900px;
            margin:auto;
            padding:22px 15px 55px;
            text-align:center;
        }

        .an9-card {
            background:#fff0d9;
            color:#813c38;
            border:3px double #caa36a;
            border-radius:24px;
            padding:25px;
            box-shadow:0 15px 35px #0004;
            animation:an9Entrada .6s ease;
        }

        .an9-card h1 {
            font-size:clamp(28px,5vw,45px);
        }

        .an9-card p {
            line-height:1.85;
            font-size:17px;
        }

        .an9-btn {
            background:#a63447;
            border:1px solid #e0bc81;
            color:#fff4dc;
            padding:13px 20px;
            border-radius:25px;
            font:inherit;
            font-weight:bold;
            cursor:pointer;
            margin:5px;
            touch-action:manipulation;
        }

        .an9-btn:disabled {
            opacity:.5;
            cursor:default;
        }

        .an9-foto {
            display:block;
            width:100%;
            max-height:450px;
            object-fit:contain;
            border:5px solid #fff9ed;
            border-radius:12px;
            margin:18px auto;
            box-shadow:0 8px 20px #0002;
        }

        .an9-grid {
            display:grid;
            grid-template-columns:repeat(3,1fr);
            gap:12px;
            margin:18px 0;
        }

        .an9-opcion {
            background:#f7dfbf;
            color:#843a3a;
            border:1px solid #ceac79;
            border-radius:16px;
            padding:18px 8px;
            cursor:pointer;
            font:inherit;
        }

        .an9-opcion span {
            display:block;
            font-size:36px;
            margin-bottom:8px;
        }

        .an9-opcion.elegido {
            background:#e9bdac;
            border:2px solid #a4344b;
        }

        .an9-progreso {
            height:8px;
            background:#ffffff22;
            border-radius:20px;
            overflow:hidden;
            margin:15px 0;
        }

        .an9-progreso div {
            height:100%;
            background:#e8c37c;
            transition:width .4s;
        }

        .an9-pasos {
            display:flex;
            flex-wrap:wrap;
            justify-content:center;
            gap:5px;
            margin:15px 0;
        }

        .an9-pasos button {
            width:36px;
            height:36px;
            border:1px solid #d3af76;
            border-radius:50%;
            background:#ffffff0c;
            color:#ffe7bf;
            cursor:pointer;
        }

        .an9-pasos button.activo {
            background:#ad3851;
        }

        .an9-pasos button.terminado {
            background:#e7c17e;
            color:#77342d;
        }

        .an9-tortita {
            max-width:480px;
            margin:20px auto;
            padding:22px 8px;
            background:
                radial-gradient(#65434a,#35202c);
            border:2px solid #d3ac73;
            border-radius:20px;
        }

        .an9-velas {
            display:flex;
            justify-content:center;
            align-items:flex-end;
            gap:8px;
            min-height:90px;
        }

        .an9-vela {
            display:flex;
            flex-direction:column;
            align-items:center;
            justify-content:flex-end;
            height:85px;
            width:24px;
            background:none;
            border:0;
            cursor:pointer;
        }

        .an9-llama {
            display:block;
            width:13px;
            height:23px;
            border-radius:60% 40% 60% 40%;
            background:#ffd26e;
            box-shadow:0 0 15px #ffc952;
            animation:an9Llama .45s alternate infinite;
            margin-bottom:3px;
        }

        .an9-palito {
            width:13px;
            height:43px;
            border-radius:4px;
            background:repeating-linear-gradient(
                45deg,#f5dbb1,#f5dbb1 6px,
                #cc718a 6px,#cc718a 12px
            );
        }

        .an9-apagada .an9-llama {
            visibility:hidden;
        }

        .an9-piso1 {
            width:75%;
            height:65px;
            background:#e8a6ae;
            margin:auto;
            border-radius:15px 15px 0 0;
            border-top:13px solid #fff0d8;
            color:#91364a;
            font-size:22px;
            padding-top:12px;
        }

        .an9-piso2 {
            width:95%;
            height:85px;
            background:#d17a8f;
            margin:auto;
            border-radius:15px;
            border-top:14px solid #fff0d8;
            color:#fff1d3;
            font-size:24px;
            padding-top:14px;
        }

        .an9-plato {
            width:100%;
            height:12px;
            background:#d1b27f;
            border-radius:50%;
            margin:0 auto;
        }

        .an9-juego {
            position:relative;
            height:300px;
            border:2px solid #cda56f;
            border-radius:20px;
            background:radial-gradient(
                #f6dcb6,#e8b5b7
            );
            overflow:hidden;
        }

        .an9-corazon-juego {
            position:absolute;
            border:0;
            background:transparent;
            font-size:44px;
            cursor:pointer;
            touch-action:manipulation;
        }

        .an9-promesa {
            padding:15px;
            background:#f4dfc1;
            border-radius:13px;
            margin:10px 0;
            text-align:left;
        }

        .an9-input {
            width:100%;
            padding:15px;
            border:1px solid #caa56f;
            border-radius:14px;
            background:#fffbef;
            color:#783a34;
            font:inherit;
        }

        .an9-canvas {
            position:fixed;
            inset:0;
            width:100%;
            height:100%;
            z-index:61000;
            pointer-events:none;
        }

        .an9-firma {
            font-size:20px;
            font-style:italic;
            color:#ac3d4d;
        }

        @keyframes an9Entrada {

            from {
                opacity:0;
                transform:translateY(12px);
            }

            to {
                opacity:1;
                transform:translateY(0);
            }
        }

        @keyframes an9Llama {

            from {
                transform:scale(.9) rotate(-5deg);
            }

            to {
                transform:scale(1.1) rotate(5deg);
            }
        }

        @media(max-width:650px) {

            .an9-grid {
                grid-template-columns:repeat(2,1fr);
            }

            .an9-card {
                padding:17px 12px;
            }

            .an9-header h2 {
                font-size:16px;
            }

            .an9-entrada {
                margin:20px 10px;
            }

            .an9-velas {
                gap:2px;
            }
        }

        @media(prefers-reduced-motion:reduce) {

            .an9-card,
            .an9-llama {
                animation:none;
            }
        }

    `;

    document.head.appendChild(css);

    /* ==========================================
       ESTADO DEL EVENTO
    ========================================== */

    let app = null;

    let main = null;

    let anteriorOverflow = "";

    let fotoActual = 0;

    let animacion = null;

    let canvasFiesta = null;

    let temporizadorFiesta = null;

    let ultimoFoco = null;

    const audio = new Audio(
        "musica/cancion01.mp3"
    );

    audio.loop = true;

    audio.volume = .40;

    function imagen(archivo) {

        const img = document.createElement("img");

        img.className = "an9-foto";

        img.alt = "Recuerdo de Suricatin y Tamalito";

        img.onerror = () => {

            img.onerror = null;

            img.src = ruta(FOTOS.pareja);

        };

        img.src = ruta(archivo);

        return img;
    }

    function insertarFoto(id, archivo) {

        main.querySelector(id)
            ?.appendChild(imagen(archivo));

    }

    function finalizarEstacion(n) {

        if (!datos.completadas.includes(n)) {

            datos.completadas.push(n);

        }

        guardar();
    }

    function avanzar() {

        if (!disponible()) return;

        finalizarEstacion(datos.estacion);

        if (datos.estacion < 8) {

            datos.estacion++;

        }

        guardar();

        render();

    }

    function siguiente(texto = "Continuar ❤️") {

        return `
            <button class="an9-btn"
                id="an9Siguiente">

                ${texto}

            </button>
        `;
    }

    /* ==========================================
       ESTACION 1 - BIENVENIDA
    ========================================== */

    function bienvenida(zona) {

        zona.innerHTML = `

            <small>NUESTRO DIA ESPECIAL</small>

            <h1>¡Felices nueve meses, mi amor!</h1>

            <div id="an9Foto"></div>

            <p>
                Mi Tamalito preciado, hoy quiero
                regalarte algo diferente.
            </p>

            <p>
                Nueve pequeñas experiencias para
                recordar los nueve meses de esta
                hermosa aventura.
            </p>

            <p>
                Gracias por cada momentito compartido.
                Quiero que disfrutes este día y
                recuerdes lo especial que eres para mí.
            </p>

            <p class="an9-firma">

                Con amor, tu Suricatin.

            </p>

            ${siguiente("Comenzar nuestra aventura")}

        `;

        insertarFoto(
            "#an9Foto",
            FOTOS.historia
        );
    }

    /* ==========================================
       ESTACION 2 - FOTOGRAFIAS
    ========================================== */

    function fotografias(zona) {

        const recuerdos = [

            {
                foto:FOTOS.sonrisa,
                texto:"Tu sonrisa tiene una forma preciosa de iluminar mis días."
            },

            {
                foto:FOTOS.juntitos,
                texto:"Qué bonito es compartir la vida, las risas y nuestras ocurrencias."
            },

            {
                foto:FOTOS.besito,
                texto:"Uno de esos besitos que quisiera guardar para siempre."
            },

            {
                foto:FOTOS.abrazados,
                texto:"Tus abrazos son uno de mis lugares favoritos."
            },

            {
                foto:FOTOS.tranquilidad,
                texto:"Hasta los momentos más sencillos se vuelven especiales contigo."
            }

        ];

        const r = recuerdos[fotoActual];

        zona.innerHTML = `

            <small>ESTACION II</small>

            <h1>Tu linda carita</h1>

            <div id="an9Foto"></div>

            <p>${r.texto}</p>

            <p>
                Recuerdo ${fotoActual+1}
                de ${recuerdos.length}
            </p>

            <button class="an9-btn"
                id="an9FotoAnterior"
                ${fotoActual===0?"disabled":""}>

                ← Anterior

            </button>

            <button class="an9-btn"
                id="an9FotoSiguiente"
                ${fotoActual===recuerdos.length-1
                    ?"disabled":""}>

                Siguiente →

            </button>

            <div>
                ${siguiente()}
            </div>

        `;

        insertarFoto("#an9Foto",r.foto);

        zona.querySelector("#an9FotoAnterior")
            .onclick = () => {

                fotoActual--;

                fotografias(zona);

                conectarSiguiente();
            };

        zona.querySelector("#an9FotoSiguiente")
            .onclick = () => {

                fotoActual++;

                fotografias(zona);

                conectarSiguiente();
            };
    }

    /* ==========================================
       ESTACION 3 - ATRAPA NUEVE BESITOS
    ========================================== */

    function besitos(zona) {

        zona.innerHTML = `

            <small>ESTACION III</small>

            <h1>Nueve besitos para ti</h1>

            <p>
                Tu Suricatin dejó escapar algunos
                besitos. ¡Atrápalos todos!
            </p>

            <h2 id="an9Marcador">

                ${datos.besitos} / 9

            </h2>

            <div class="an9-juego"
                id="an9Juego"></div>

            <p id="an9Mensaje">
                Toca los corazones que aparecen.
            </p>

            <div id="an9BotonJuego"></div>

        `;

        const juego = zona.querySelector("#an9Juego");

        function colocar() {

            juego.replaceChildren();

            if (datos.besitos >= 9) {

                juego.innerHTML = `

                    <div style="
                        font-size:90px;
                        padding-top:65px">

                        💖

                    </div>
                `;

                zona.querySelector("#an9Mensaje")
                    .textContent =
                    "¡Nueve besitos atrapados! Muak, muak.";

                zona.querySelector("#an9BotonJuego")
                    .innerHTML = siguiente();

                conectarSiguiente();

                return;
            }

            const corazon =
                document.createElement("button");

            corazon.className =
                "an9-corazon-juego";

            corazon.textContent = "💋";

            corazon.style.left =
                `${8+Math.random()*65}%`;

            corazon.style.top =
                `${8+Math.random()*65}%`;

            corazon.setAttribute(
                "aria-label",
                "Atrapar besito"
            );

            corazon.onclick = () => {

                datos.besitos++;

                guardar();

                zona.querySelector("#an9Marcador")
                    .textContent =
                    `${datos.besitos} / 9`;

                colocar();
            };

            juego.appendChild(corazon);
        }

        colocar();
    }

    /* ==========================================
       ESTACION 4 - CENA ROMANTICA
    ========================================== */

    function cena(zona) {

        const MENU = {

            plato: [
                ["🍕","Pizza"],
                ["🫔","Tamalitos"],
                ["🍝","Pastita"]
            ],

            bebida: [
                ["☕","Chocolate caliente"],
                ["🧃","Juguito"],
                ["🥛","Lechita"]
            ],

            postre: [
                ["🍰","Tortita"],
                ["🍦","Heladito"],
                ["🍫","Chocolatito"]
            ]

        };

        zona.innerHTML = `

            <small>ESTACION IV</small>

            <h1>Nuestra cita virtual</h1>

            <div style="font-size:65px">
                🕯️ 🍽️ 🕯️
            </div>

            <p>
                Bienvenida al pequeño restaurante
                de Suricatin. Hoy tú eliges
                nuestra cenita.
            </p>

            ${Object.entries(MENU).map(
                ([categoria,opciones]) => `

                    <h3>
                        ${categoria==="plato"
                            ?"Nuestro plato principal"
                            :categoria==="bebida"
                                ?"Nuestra bebida"
                                :"Nuestro postrecito"}
                    </h3>

                    <div class="an9-grid">

                        ${opciones.map(([e,n])=>`

                            <button
                                class="an9-opcion
                                ${datos.cena[categoria]===n
                                    ?"elegido":""}"

                                data-categoria="${categoria}"

                                data-comida="${n}">

                                <span>${e}</span>

                                ${n}

                            </button>

                        `).join("")}

                    </div>

                `
            ).join("")}

            <div id="an9CenaResumen"></div>

        `;

        zona.querySelectorAll("[data-comida]")
            .forEach(b => {

                b.onclick = () => {

                    datos.cena[b.dataset.categoria] =
                        b.dataset.comida;

                    guardar();

                    cena(zona);

                };
            });

        const resumen =
            zona.querySelector("#an9CenaResumen");

        if (
            datos.cena.plato &&
            datos.cena.bebida &&
            datos.cena.postre
        ) {

            const p=document.createElement("p");

            p.textContent =
                `Nuestra cenita: ${datos.cena.plato}, `
                + `${datos.cena.bebida} y `
                + `${datos.cena.postre}.`;

            resumen.appendChild(p);

            const mensaje =
                document.createElement("p");

            mensaje.textContent =
                "La mejor parte de esta cita es compartirla contigo.";

            resumen.appendChild(mensaje);

            const boton =
                document.createElement("button");

            boton.className="an9-btn";

            boton.textContent =
                "Disfrutar nuestra cita ❤️";

            boton.onclick=avanzar;

            resumen.appendChild(boton);
        }
    }

    /* ==========================================
       ESTACION 5 - NUESTRAS AVENTURAS
    ========================================== */

    function aventuras(zona) {

        zona.innerHTML = `

            <small>ESTACION V</small>

            <h1>Todavía nos queda mucho mundo</h1>

            <div id="an9Foto"></div>

            <p>
                Me encanta imaginar todos esos
                lugares que todavía podemos conocer.
            </p>

            <div class="an9-grid">

                ${[
                    ["🚗","Viajar juntitos"],
                    ["🍕","Probar nuevas comidas"],
                    ["📸","Tomar muchas fotitos"],
                    ["🌄","Ver nuevos paisajes"],
                    ["🎬","Tardes de películas"],
                    ["🏠","Construir nuestro hogar"]
                ].map(([e,n])=>`

                    <div class="an9-opcion">

                        <span>${e}</span>

                        ${n}

                    </div>

                `).join("")}

            </div>

            <p>
                No importa cuántos caminos recorramos.
                Espero seguir creando recuerdos
                bonitos a tu lado.
            </p>

            ${siguiente()}

        `;

        insertarFoto(
            "#an9Foto",
            FOTOS.juntitos
        );
    }

    /* ==========================================
       ESTACION 6 - NUESTRAS PROMESAS
    ========================================== */

    function compromisos(zona) {

        zona.innerHTML = `

            <small>ESTACION VI</small>

            <h1>Nuestro compromiso</h1>

            <div id="an9Foto"></div>

            <div class="an9-promesa">
                ❤️ Quiero seguir aprendiendo a escucharte.
            </div>

            <div class="an9-promesa">
                ❤️ Quiero cuidar nuestra confianza.
            </div>

            <div class="an9-promesa">
                ❤️ Quiero que podamos apoyarnos en nuestras metas.
            </div>

            <div class="an9-promesa">
                ❤️ Quiero que sigamos compartiendo momentos bonitos.
            </div>

            <h3>Una promesa para nuestro futuro</h3>

            <textarea class="an9-input"
                id="an9Promesa"
                rows="4"
                maxlength="1000"
                placeholder="Escribe un deseo o una promesita..."></textarea>

            <button class="an9-btn"
                id="an9GuardarPromesa">

                Guardar promesita 💌

            </button>

            <p id="an9Aviso"
                aria-live="polite"></p>

            <div id="an9ListaPromesas"></div>

            ${siguiente()}

        `;

        insertarFoto(
            "#an9Foto",
            FOTOS.abrazados
        );

        function listar() {

            const lista =
                zona.querySelector("#an9ListaPromesas");

            lista.replaceChildren();

            datos.promesas.forEach(texto=>{

                const p =
                    document.createElement("p");

                p.className="an9-promesa";

                p.textContent="💌 "+texto;

                lista.appendChild(p);
            });
        }

        zona.querySelector("#an9GuardarPromesa")
            .onclick = () => {

                const campo =
                    zona.querySelector("#an9Promesa");

                const texto =
                    campo.value.trim();

                if (!texto) return;

                datos.promesas.push(texto);

                const ok = guardar();

                campo.value="";

                zona.querySelector("#an9Aviso")
                    .textContent=ok
                        ?"Nuestra promesita quedó guardada."
                        :"No pudo guardarse en este navegador.";

                listar();
            };

        listar();
    }

    /* ==========================================
       ESTACION 7 - LAS NUEVE VELITAS
    ========================================== */

    function tortita(zona) {

        const apagadas =
            datos.velas.filter(v=>!v).length;

        zona.innerHTML = `

            <small>ESTACION VII</small>

            <h1>Nuestra tortita de nueve meses</h1>

            <p>
                Apaga cada velita para celebrar
                un mes de nuestra historia.
            </p>

            <div class="an9-tortita">

                <div class="an9-velas">

                    ${datos.velas.map((v,i)=>`

                        <button
                            class="an9-vela
                            ${v?"":"an9-apagada"}"

                            data-vela="${i}"

                            aria-label="Apagar vela del mes ${i+1}"

                            ${v?"":"disabled"}>

                            <span class="an9-llama"></span>

                            <span class="an9-palito"></span>

                        </button>

                    `).join("")}

                </div>

                <div class="an9-piso1">

                    9 meses de amor

                </div>

                <div class="an9-piso2">

                    Feliz vida juntos

                </div>

                <div class="an9-plato"></div>

            </div>

            <h2>

                ${apagadas} de 9 velitas apagadas

            </h2>

            <p id="an9Deseo">

                ${apagadas===9

                    ?"¡Pide un deseo, mi Tamalito preciado!"

                    :"Cada velita guarda un deseo bonito."}

            </p>

            <button class="an9-btn"
                id="an9Soplar"
                ${apagadas===9?"disabled":""}>

                🌬️ Soplar una velita

            </button>

            <div id="an9FinalTortita">

                ${apagadas===9?siguiente():""}

            </div>

        `;

        function apagar(i) {

            if (!datos.velas[i]) return;

            datos.velas[i]=false;

            guardar();

            tortita(zona);

            zona.querySelector("#an9Deseo")
                .textContent =
                    DESEOS[i] +
                    (
                        datos.velas.every(v=>!v)
                            ?" ¡Felices nueve meses!"
                            :""
                    );

            conectarSiguiente();
        }

        zona.querySelectorAll("[data-vela]")
            .forEach(b=>{

                b.onclick=()=>
                    apagar(Number(b.dataset.vela));
            });

        zona.querySelector("#an9Soplar")
            .onclick=()=>{

                const i =
                    datos.velas.findIndex(v=>v);

                if(i>=0)apagar(i);
            };
    }

    /* ==========================================
       ESTACION 8 - NUESTRO REGALO
    ========================================== */

    function regalo(zona) {

        zona.innerHTML = `

            <small>ESTACION VIII</small>

            <h1>Un regalito para mi Tamalito</h1>

            <div id="an9Foto"></div>

            <p>
                Mi amor, gracias por estos nueve meses.
                Cada día hemos tenido oportunidades
                de conocernos un poquito más.
            </p>

            <p>
                Quiero que este pequeño mundo sea
                un recuerdo de cuánto me gusta
                compartir contigo nuestras aventuras,
                nuestras ocurrencias y nuestros sueños.
            </p>

            <p>
                Espero que celebremos muchísimos
                días 14 más, con nuestros besitos,
                abracitos y nuestros personajes.
            </p>

            <p class="an9-firma">

                ¡Feliz vida juntos, mi Tamalito preciado!

            </p>

            <div class="an9-grid">

                <div class="an9-opcion">

                    <span>🪙</span>

                    100 Suricoins del aniversario

                </div>

                <div class="an9-opcion">

                    <span>👗</span>

                    Traje exclusivo de nueve meses

                </div>

                <div class="an9-opcion">

                    <span>💌</span>

                    Una cartita especial

                </div>

            </div>

            <button class="an9-btn"
                id="an9Reclamar"
                ${datos.premio?"disabled":""}>

                ${datos.premio

                    ?"✓ Regalo reclamado"

                    :"Abrir mi regalo 🎁"}

            </button>

            <p id="an9EstadoPremio"
                aria-live="polite"></p>

            <div>
                ${siguiente("Nuestra gran celebración")}
            </div>

        `;

        insertarFoto(
            "#an9Foto",
            FOTOS.regalos
        );

        zona.querySelector("#an9Reclamar")
            .onclick=()=>{

                if (!disponible()) return;

                const aviso =
                    zona.querySelector("#an9EstadoPremio");

                if (
                    typeof window.SurimundoAniversario
                    !=="function"
                ) {

                    aviso.textContent =
                        "La conexión con Surimundo no está disponible. Inténtalo nuevamente.";

                    return;
                }

                const resultado =
                    window.SurimundoAniversario();

                if (!resultado?.ok) {

                    aviso.textContent =
                        resultado?.mensaje ||
                        "No pudo entregarse el premio.";

                    return;
                }

                datos.premio=true;

                guardar();

                try {

                    localStorage.setItem(
                        "suricatin-evento14-v1",
                        "ok"
                    );

                }catch{}

                regalo(zona);

                conectarSiguiente();

                zona.querySelector("#an9EstadoPremio")
                    .textContent=

                        resultado.monedas>0

                        ? "¡100 Suricoins y vestuario entregados!"

                        : "Tus 100 Suricoins ya estaban acreditados. Tu vestuario exclusivo está equipado.";

                fuegos();
            };
    }

    /* ==========================================
       FUEGOS ARTIFICIALES
    ========================================== */

    function detenerFuegos() {

        cancelAnimationFrame(animacion);

        clearTimeout(temporizadorFiesta);

        canvasFiesta?.remove();

        canvasFiesta=null;
    }

    function fuegos() {

        detenerFuegos();

        if (
            matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) return;

        const canvas =
            document.createElement("canvas");

        canvas.className="an9-canvas";

        canvas.setAttribute(
            "aria-hidden","true"
        );

        canvas.width=window.innerWidth;

        canvas.height=window.innerHeight;

        document.body.appendChild(canvas);

        canvasFiesta=canvas;

        const ctx=canvas.getContext("2d");

        if(!ctx){

            detenerFuegos();

            return;
        }

        const colores=[
            "#f8d38a",
            "#ed7796",
            "#ffffff",
            "#e7a5b9",
            "#d1b1f5"
        ];

        let particulas=[];

        let ultimo=0;

        let previo=0;

        function explosion() {

            const x =
                canvas.width*(.15+Math.random()*.7);

            const y =
                canvas.height*(.15+Math.random()*.5);

            for(let i=0;i<65;i++){

                const angulo =
                    Math.random()*Math.PI*2;

                const fuerza =
                    1+Math.random()*5;

                particulas.push({

                    x,y,

                    vx:Math.cos(angulo)*fuerza,

                    vy:Math.sin(angulo)*fuerza,

                    vida:1,

                    color:colores[
                        Math.floor(
                            Math.random()*colores.length
                        )
                    ]

                });
            }
        }

        function dibujar(t) {

            if (!canvasFiesta) return;

            const dt=previo

                ?Math.min(2,(t-previo)/16.67)

                :1;

            previo=t;

            ctx.clearRect(
                0,0,
                canvas.width,
                canvas.height
            );

            if(t-ultimo>450){

                explosion();

                ultimo=t;
            }

            particulas.forEach(p=>{

                p.x+=p.vx*dt;

                p.y+=p.vy*dt;

                p.vy+=.035*dt;

                p.vida-=.013*dt;

                ctx.globalAlpha =
                    Math.max(0,p.vida);

                ctx.fillStyle=p.color;

                ctx.beginPath();

                ctx.arc(
                    p.x,p.y,2.8,
                    0,Math.PI*2
                );

                ctx.fill();
            });

            particulas=particulas.filter(
                p=>p.vida>0
            );

            ctx.globalAlpha=1;

            animacion=requestAnimationFrame(
                dibujar
            );
        }

        animacion=requestAnimationFrame(
            dibujar
        );

        temporizadorFiesta=setTimeout(
            detenerFuegos,
            12000
        );
    }

    /* ==========================================
       ESTACION 9 - FELIZ VIDA JUNTOS
    ========================================== */

    function granFinal(zona) {

        zona.innerHTML=`

            <small>ESTACION IX</small>

            <div style="font-size:65px">

                💖

            </div>

            <h1>Feliz vida juntos</h1>

            <div id="an9Foto"></div>

            <h2>

                Nueve meses.
                Muchísimas aventuras.
                Una historia que continúa.

            </h2>

            <p>
                Gracias por formar parte de mi vida,
                mi Tamalito preciado.
            </p>

            <p>
                Todavía nos quedan muchos lugares,
                muchas fotitos, muchas ocurrencias,
                muchas conversaciones y muchísimos
                besitos por compartir.
            </p>

            <p>
                Espero que nuestro pequeño mundo
                siga creciendo con nosotros.
            </p>

            <p class="an9-firma">

                Te amoooo muchísimo.

                Tu Suricatin. ❤️

            </p>

            <button class="an9-btn"
                id="an9Celebrar">

                🎆 Celebrar nuestro aniversario

            </button>

            <button class="an9-btn"
                id="an9Repetir">

                Volver a nuestra historia

            </button>

            <button class="an9-btn"
                id="an9Terminar">

                Guardar este recuerdo ❤️

            </button>

        `;

        insertarFoto(
            "#an9Foto",
            FOTOS.portada
        );

        zona.querySelector("#an9Celebrar")
            .onclick=fuegos;

        zona.querySelector("#an9Repetir")
            .onclick=()=>{

                finalizarEstacion(8);

                datos.estacion=0;

                guardar();

                render();
            };

        zona.querySelector("#an9Terminar")
            .onclick=()=>{

                finalizarEstacion(8);

                cerrar();
            };

        fuegos();
    }

    /* ==========================================
       NAVEGACION Y PROGRESO
    ========================================== */

    function conectarSiguiente() {

        const boton =
            main?.querySelector("#an9Siguiente");

        if (boton) {

            boton.onclick=avanzar;

        }
    }

    function render() {

        if (!main) return;

        if (!disponible()) {

            main.innerHTML=`

                <article class="an9-card">

                    <div style="font-size:85px">

                        💝

                    </div>

                    <h1>

                        Nuestro secreto del 14

                    </h1>

                    <p>
                        Tu Suricatin está preparando
                        nueve pequeñas sorpresas
                        para nuestro aniversario.
                    </p>

                    <h2 data-an9-cuenta>

                        ${cuenta()}

                    </h2>

                    <p>

                        14 de diciembre de 2026

                    </p>

                    <p>

                        Feliz vida juntos,
                        mi Tamalito preciado.

                    </p>

                </article>

            `;

            return;
        }

        const vistas=[

            bienvenida,

            fotografias,

            besitos,

            cena,

            aventuras,

            compromisos,

            tortita,

            regalo,

            granFinal

        ];

        datos.estacion=Math.max(
            0,
            Math.min(8,Number(datos.estacion)||0)
        );

        main.innerHTML=`

            <small>

                NUESTRAS NUEVE ESTACIONES

            </small>

            <div class="an9-progreso">

                <div style="width:${
                    datos.completadas.length/9*100
                }%"></div>

            </div>

            <p>

                ${datos.completadas.length}
                de 9 experiencias completadas

            </p>

            <div class="an9-pasos">

                ${ESTACIONES.map(([e,n],i)=>`

                    <button

                        data-estacion="${i}"

                        title="${n}"

                        aria-label="${n}"

                        class="${
                            datos.estacion===i

                            ?"activo"

                            :datos.completadas.includes(i)

                                ?"terminado"

                                :""
                        }"

                        ${
                            i>0 &&
                            !datos.completadas.includes(i-1) &&
                            !datos.completadas.includes(i)

                            ?"disabled"

                            :""
                        }>

                        ${datos.completadas.includes(i)
                            ?"✓":i+1}

                    </button>

                `).join("")}

            </div>

            <article class="an9-card"
                id="an9Zona"></article>

        `;

        vistas[datos.estacion](
            main.querySelector("#an9Zona")
        );

        main.querySelectorAll("[data-estacion]")
            .forEach(b=>{

                b.onclick=()=>{

                    detenerFuegos();

                    datos.estacion=
                        Number(b.dataset.estacion);

                    guardar();

                    render();
                };
            });

        conectarSiguiente();

        app.scrollTop=0;
    }

    /* ==========================================
       ABRIR Y CERRAR EVENTO
    ========================================== */

    function cerrar() {

        detenerFuegos();

        audio.pause();

        if (!app) return;

        guardar();

        app.remove();

        app=null;

        main=null;

        document.body.style.overflow=
            anteriorOverflow;

        document.removeEventListener(
            "keydown",escape
        );

        ultimoFoco?.focus();

        actualizarEntrada();
    }

    function escape(e) {

        if(e.key==="Escape")cerrar();
    }

    function abrir() {

        if(app)return;

        ultimoFoco=document.activeElement;

        app=document.createElement("section");

        app.className="an9-app";

        app.setAttribute("role","dialog");

        app.setAttribute("aria-modal","true");

        app.setAttribute(
            "aria-label",
            "Nuestro aniversario de nueve meses"
        );

        app.innerHTML=`

            <header class="an9-header">

                <h2>💝 Nuestro aniversario</h2>

                <div>

                    <button class="an9-btn"
                        id="an9Musica">

                        🎵

                    </button>

                    <button class="an9-btn"
                        id="an9Cerrar">

                        ×

                    </button>

                </div>

            </header>

            <main class="an9-main"></main>

        `;

        anteriorOverflow=
            document.body.style.overflow;

        document.body.style.overflow="hidden";

        document.body.appendChild(app);

        main=app.querySelector(".an9-main");

        app.querySelector("#an9Cerrar")
            .onclick=cerrar;

        app.querySelector("#an9Musica")
            .onclick=async function(){

                if(audio.paused){

                    try{

                        await audio.play();

                        this.textContent="⏸";

                    }catch{

                        this.textContent=
                            "Audio no disponible";
                    }

                }else{

                    audio.pause();

                    this.textContent="🎵";
                }
            };

        document.addEventListener(
            "keydown",escape
        );

        render();

        app.querySelector("#an9Cerrar").focus();
    }

    /* ==========================================
       INSTALAR ACCESO AL ANIVERSARIO
    ========================================== */

    const entrada=
        document.createElement("section");

    entrada.id="ev14Entrada";

    entrada.className="an9-entrada";

    entrada.innerHTML=`

        <small>

            NUESTRO EVENTO MAS ESPECIAL

        </small>

        <h2>

            💝 Nueve meses de amor

        </h2>

        <p>

            Nueve experiencias, nueve velitas
            y una historia que continúa.

        </p>

        <h3 id="an9EstadoEntrada"></h3>

        <button class="an9-btn">

            Entrar a nuestro aniversario ❤️

        </button>

    `;

    entrada.querySelector("button")
        .onclick=abrir;

    const ref=

        document.getElementById("cpEntrada")||

        document.getElementById("vdEntrada")||

        document.getElementById("hiEntrada")||

        document.querySelector(".final-nav");

    if(ref){

        ref.after(entrada);

    }else{

        document.body.appendChild(entrada);
    }

    function actualizarEntrada(){

        entrada.querySelector("#an9EstadoEntrada")
            .textContent=

                disponible()

                ?`${datos.completadas.length} de 9 experiencias completadas`

                :`Nuestra celebración comienza en ${cuenta()}`;

    }

    const nav=document.querySelector(
        ".final-nav-interior"
    );

    if(nav){

        const b=document.createElement("button");

        b.className="final-nav-boton";

        b.textContent="💝 Aniversario";

        b.onclick=abrir;

        nav.appendChild(b);
    }

    let estabaDisponible=disponible();

    setInterval(()=>{

        actualizarEntrada();

        document.querySelectorAll("[data-an9-cuenta]")
            .forEach(el=>{

                el.textContent=cuenta();

            });

        if (
            !estabaDisponible &&
            disponible()
        ) {

            estabaDisponible=true;

            if(app)render();
        }

    },1000);

    actualizarEntrada();

    console.log(
        "V14.2 - Evento de nueve meses instalado."
    );

})();
