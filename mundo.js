
(() => {

    "use strict";

    /* =====================================
       HASTA EL 24 - VERSION 4.0
       EL MUNDO DE TAMALITO
    ===================================== */

    const CONFIG_MUNDO = {

        // Coloca tu número de WhatsApp
        // incluyendo el código 51 de Perú.
        whatsapp: "51949349391",

        sticker: "stickers/suricatin.png",

        pareja: "stickers/PAREJA.png",

        historia: [
            {
                fecha: "Nuestro comienzo",
                titulo: "El inicio de algo bonito",
                texto: "Así comenzó nuestra pequeña historia.",
                foto: ""
            },
            {
                fecha: "Nuestros recuerdos",
                titulo: "Momentos inolvidables",
                texto: "Cada día contigo tiene algo especial.",
                foto: ""
            },
            {
                fecha: "14 de diciembre",
                titulo: "Nuestro día especial",
                texto: "Un mes más compartiendo esta aventura.",
                foto: ""
            },
            {
                fecha: "24 de diciembre de 2026",
                titulo: "Nuestra Navidad",
                texto: "24 sorpresas y una historia que continúa.",
                foto: ""
            }
        ]
    };

    const PREVIEW =
        new URLSearchParams(location.search)
            .get("preview") === "1";

    const FRASES = [

        "¡Buenos días, mi Tamalito! ❤️",
        "Hoy te mando un abrazo gigante.",
        "¿Ya te dije lo mucho que te amo?",
        "Eres mi pensamiento favorito.",
        "Tu Suricatin te extraña.",
        "Espero que hoy sonrías muchísimo.",
        "Tengo muchos besitos guardados para ti.",
        "Recuerda descansar, mi amor.",
        "Hoy quiero jugar contigo.",
        "Eres mi persona especial.",
        "Gracias por estar en mi vida.",
        "Ya vamos por la mitad de nuestra Navidad.",
        "Tengo una sorpresa llena de besitos.",
        "¡Feliz día especial, mi Tamalito!",
        "Quiero seguir creando recuerdos contigo.",
        "Te mando un abrazo calentito.",
        "Hoy tienes besitos ilimitados.",
        "¿Cuánto conoces a tu Suricatin?",
        "Gracias por cada pequeño detalle.",
        "Me encanta compartir mis días contigo.",
        "Mi corazón siempre busca el tuyo.",
        "Ya casi llega nuestra Navidad.",
        "Mañana será un día muy especial.",
        "¡Feliz Navidad, mi amor! ❤️"

    ];

    const REACCIONES = [

        "¡Me hiciste cosquillitas!",
        "¡Otro besito, por favor!",
        "Tu Suricatin te ama.",
        "Abracito virtual para ti.",
        "¡Muak, muak, muak!",
        "Mi Tamalito precioso.",
        "Qué bonito estar contigo.",
        "¡No dejes de sonreír!"

    ];


    /* =====================================
       DISEÑO PREMIUM
    ===================================== */

    const estilos = document.createElement("style");

    estilos.textContent = `

        .mundo-seccion {
            max-width: 1200px;
            margin: 0 auto 45px;
            padding: 25px 20px;
        }

        .mundo-encabezado {
            text-align: center;
            margin-bottom: 25px;
        }

        .mundo-encabezado h2 {
            font-family: Georgia, serif;
            font-size: clamp(32px, 5vw, 48px);
            color: #f5e6d0;
            margin: 8px 0;
        }

        .mundo-encabezado p {
            color: #e0c482;
            font-size: 13px;
            letter-spacing: 2px;
        }

        .mundo-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 14px;
        }

        .mundo-card {
            border: 2px solid #c6a368;
            border-radius: 18px;
            padding: 22px 12px;
            background: linear-gradient(
                145deg,
                #fff0d5,
                #e8d0a8
            );
            color: #71271e;
            font-family: inherit;
            cursor: pointer;
            text-align: center;
            transition: transform .25s;
            box-shadow: 0 8px 20px #0003;
        }

        .mundo-card:hover {
            transform: translateY(-6px);
        }

        .mundo-card-icono {
            display: block;
            font-size: 44px;
            margin-bottom: 12px;
        }

        .mundo-card strong {
            display: block;
            font-family: Georgia, serif;
            font-size: 19px;
            margin-bottom: 7px;
        }

        .mundo-card small {
            font-size: 10px;
            line-height: 1.5;
        }

        .mundo-panel {
            margin: 18px 0;
            padding: 16px;
            background: #ffffff55;
            border: 1px solid #c5a777;
            border-radius: 16px;
        }

        .mundo-boton {
            background: #a9271d;
            color: #fff3dc;
            border: none;
            padding: 13px 20px;
            border-radius: 25px;
            cursor: pointer;
            font-family: inherit;
            font-weight: 600;
            margin: 8px 3px;
        }

        .mascota-personaje {
            display: block;
            margin: 0 auto;
            font-size: 95px;
            cursor: pointer;
            border: none;
            background: transparent;
            animation: mascota-flotar 3s infinite;
        }

        .mascota-personaje img {
            width: 170px;
            max-height: 210px;
            object-fit: contain;
        }

        .mascota-dialogo {
            background: #fff5df;
            border-radius: 18px;
            padding: 18px;
            margin: 15px 0;
            border: 1px solid #d2b37c;
            font-family: Georgia, serif;
            font-size: 19px;
            color: #75271d;
        }

        @keyframes mascota-flotar {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-10px);
            }
        }

        .arbol-escenario {
            background: radial-gradient(
                ellipse at top,
                #516d4c,
                #16291a
            );
            border: 2px solid #c7a360;
            border-radius: 20px;
            padding: 18px 8px;
            overflow: hidden;
        }

        .arbol-escenario svg {
            width: 100%;
            max-width: 340px;
            display: block;
            margin: auto;
        }

        .pasaporte-portada {
            background: #8a251f;
            color: #f4d78d;
            padding: 22px 12px;
            border: 3px double #e3bd70;
            border-radius: 12px;
            margin-bottom: 18px;
            font-family: Georgia, serif;
        }

        .pasaporte-sellos {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 8px;
        }

        .pasaporte-sello {
            aspect-ratio: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            border: 2px dashed #b8a284;
            background: #e8dcc5;
            color: #8f816c;
            border-radius: 10px;
            font-size: 12px;
        }

        .pasaporte-sello span {
            font-size: 25px;
        }

        .pasaporte-sello.obtenido {
            border: 2px solid #738e62;
            background: #d7e4c9;
            color: #365333;
            transform: rotate(-3deg);
        }

        .buzon-texto {
            display: block;
            width: 100%;
            min-height: 180px;
            resize: vertical;
            border: 1px solid #bb9b64;
            border-radius: 12px;
            padding: 15px;
            font-family: Georgia, serif;
            font-size: 17px;
            line-height: 1.7;
            color: #63291f;
            background: #fff8e8;
            outline: none;
        }

        .buzon-contador {
            font-size: 11px;
            text-align: right;
            margin-top: 8px;
        }

        .historia-linea {
            border-left: 3px solid #b58d48;
            margin: 15px 0 15px 12px;
            padding-left: 20px;
            text-align: left;
        }

        .historia-recuerdo {
            position: relative;
            background: #fff4dc;
            border-radius: 14px;
            padding: 16px;
            margin: 0 0 20px;
            border: 1px solid #d2b47c;
        }

        .historia-recuerdo::before {
            content: "♥";
            position: absolute;
            left: -31px;
            top: 18px;
            color: #a92620;
            background: #f5e6d0;
            border-radius: 50%;
            padding: 3px;
        }

        .historia-recuerdo small {
            color: #9b762f;
            font-weight: bold;
        }

        .historia-recuerdo h3 {
            font-family: Georgia, serif;
            color: #84251c;
            margin: 8px 0;
        }

        .historia-recuerdo img {
            width: 100%;
            border: 5px solid white;
            box-shadow: 0 3px 12px #0002;
            transform: rotate(-2deg);
        }

        @media (max-width: 750px) {

            .mundo-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
            }

            .mundo-card:last-child {
                grid-column: span 2;
            }

            .mundo-card {
                padding: 18px 8px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .mascota-personaje {
                animation: none;
            }
        }

    `;

    document.head.appendChild(estilos);


    /* =====================================
       FUNCIONES GENERALES
    ===================================== */

    function diasAbiertos() {

        if (PREVIEW) {

            return Array.from(
                { length: 24 },
                (_, i) => i + 1
            );
        }

        return Array.from(
            { length: 24 },
            (_, i) => i + 1
        ).filter(dia => estaAbierto(dia));
    }

    function diaActual() {

        const fecha = fechaPeru();

        if (fecha < "2026-12-01") return 0;

        if (fecha > "2026-12-24") return 24;

        return Number(fecha.slice(-2));
    }

    function celebracion(cantidad = 20) {

        if (typeof lanzarCorazones === "function") {

            lanzarCorazones(cantidad);
        }
    }

    function abrirPanel(icono, titulo, mensaje) {

        document.querySelector(".carta")
            ?.classList.remove("gran-final");

        mostrarModal(
            icono,
            "EL MUNDO DE TAMALITO",
            titulo,
            mensaje
        );

        const multimedia = document.getElementById(
            "modalMultimedia"
        );

        const panel = document.createElement("div");

        panel.className = "mundo-panel";

        multimedia.appendChild(panel);

        return panel;
    }


    /* =====================================
       MASCOTA VIRTUAL
    ===================================== */

    function abrirMascota() {

        const dia = diaActual();

        const panel = abrirPanel(
            "❤️",
            "Tu pequeño Suricatin",
            "Siempre tendré un mensajito para ti."
        );

        panel.innerHTML = `
            <button class="mascota-personaje"
                    aria-label="Acariciar a Suricatin">
                🧸
            </button>

            <div class="mascota-dialogo"></div>

            <button class="mundo-boton abrazo">
                Darle un abrazo 🫂
            </button>

            <button class="mundo-boton beso">
                Darle un besito 😘
            </button>
        `;

        const personaje = panel.querySelector(
            ".mascota-personaje"
        );

        const dialogo = panel.querySelector(
            ".mascota-dialogo"
        );

        dialogo.textContent = dia === 0
            ? "¡Nuestra aventura comienza el 1 de diciembre!"
            : FRASES[dia - 1];

        const imagen = new Image();

        imagen.onload = () => {

            personaje.innerHTML = "";

            imagen.alt = "Tu pequeño Suricatin";

            personaje.appendChild(imagen);
        };

        imagen.src = CONFIG_MUNDO.sticker;

        personaje.onclick = () => {

            const indice = Math.floor(
                Math.random() * REACCIONES.length
            );

            dialogo.textContent = REACCIONES[indice];

            celebracion(12);
        };

        panel.querySelector(".abrazo").onclick = () => {

            dialogo.textContent =
                "¡Abracito recibido! Ahora te mando uno de vuelta. 🫂";

            celebracion(25);
        };

        panel.querySelector(".beso").onclick = () => {

            dialogo.textContent =
                "¡Muak! Suricatin recibió tu besito. 😘";

            celebracion(30);
        };
    }


    /* =====================================
       ARBOL INTERACTIVO DE NAVIDAD
    ===================================== */

    function abrirArbol() {

        const abiertos = diasAbiertos();

        const panel = abrirPanel(
            "🎄",
            "Nuestro arbolito",
            `${abiertos.length} de 24 adornos conseguidos.`
        );

        const posiciones = [

            [150,65],
            [126,100],[174,100],
            [109,133],[150,133],[191,133],
            [95,168],[131,168],[169,168],[205,168],
            [79,205],[115,205],[150,205],
            [185,205],[221,205],
            [62,243],[98,243],[133,243],
            [167,243],[202,243],[238,243],
            [102,277],[198,277],[150,24]

        ];

        const colores = [
            "#d4a542",
            "#cf3b2b",
            "#f9e4ac",
            "#e59c9a"
        ];

        const adornos = posiciones.map(
            (posicion, indice) => {

                const dia = indice + 1;

                const disponible =
                    abiertos.includes(dia);

                const [x, y] = posicion;

                if (dia === 24) {

                    return `
                        <text x="${x}" y="${y + 17}"
                              text-anchor="middle"
                              font-size="39"
                              fill="${disponible
                                  ? "#ffe18a"
                                  : "#8f9477"}"
                              opacity="${disponible ? 1 : .3}">
                            ★
                        </text>
                    `;
                }

                return `
                    <circle cx="${x}" cy="${y}" r="11"
                        fill="${disponible
                            ? colores[indice % 4]
                            : "#76866c"}"
                        stroke="${disponible
                            ? "#ffe8a9"
                            : "#94a18b"}"
                        opacity="${disponible ? 1 : .25}">
                        <title>Día ${dia}</title>
                    </circle>

                    <text x="${x}" y="${y + 3.5}"
                        font-size="9"
                        font-weight="bold"
                        text-anchor="middle"
                        fill="${disponible
                            ? "#6a2a1d"
                            : "#ccd4c5"}">
                        ${dia}
                    </text>
                `;
            }
        ).join("");

        panel.innerHTML = `

            <div class="arbol-escenario">

                <svg viewBox="0 0 300 340"
                     xmlns="http://www.w3.org/2000/svg">

                    <defs>

                        <linearGradient id="pinoNavidad">
                            <stop stop-color="#527c46"/>
                            <stop offset="1"
                                  stop-color="#214d30"/>
                        </linearGradient>

                    </defs>

                    <ellipse cx="150" cy="318"
                             rx="120" ry="12"
                             fill="#ffffff"
                             opacity=".15"/>

                    <rect x="133" y="265"
                          width="34" height="53"
                          rx="5" fill="#90603b"/>

                    <path d="M150 120 L20 295 H280 Z"
                          fill="url(#pinoNavidad)"/>

                    <path d="M150 73 L43 226 H257 Z"
                          fill="#39673b"/>

                    <path d="M150 30 L77 159 H223 Z"
                          fill="#527c46"/>

                    <path d="M100 139 Q155 168 206 153"
                          fill="none"
                          stroke="#dfbd66"
                          stroke-width="3"/>

                    <path d="M66 205 Q145 246 238 219"
                          fill="none"
                          stroke="#dfbd66"
                          stroke-width="3"/>

                    ${adornos}

                </svg>

            </div>

            <p>
                Cada sorpresa abierta ilumina
                un nuevo adorno de nuestro árbol.
            </p>

            <div class="juego-info">
                ${abiertos.length === 24
                    ? "¡Nuestro arbolito está completo! ❤️"
                    : `Faltan ${24 - abiertos.length} adornos`}
            </div>
        `;

        if (abiertos.length === 24) {

            celebracion(70);
        }
    }


    /* =====================================
       PASAPORTE DEL AMOR
    ===================================== */

    function abrirPasaporte() {

        const abiertos = diasAbiertos();

        const panel = abrirPanel(
            "📕",
            "Mi pasaporte del amor",
            "Cada regalo abierto deja un recuerdo en nuestro pasaporte."
        );

        const sellos = Array.from(
            { length: 24 },
            (_, i) => {

                const dia = i + 1;

                const conseguido =
                    abiertos.includes(dia);

                return `
                    <div class="pasaporte-sello
                        ${conseguido ? "obtenido" : ""}">

                        <span>
                            ${conseguido ? "❤️" : "🔒"}
                        </span>

                        <strong>Día ${dia}</strong>

                    </div>
                `;
            }
        ).join("");

        panel.innerHTML = `

            <div class="pasaporte-portada">
                <div style="font-size:38px">♥</div>
                <h3>PASAPORTE DEL AMOR</h3>
                <p>TAMALITO</p>
                <small>
                    EXPEDIDO POR SURICATIN · 2026
                </small>
            </div>

            <div class="juego-info">
                Sellos obtenidos: ${abiertos.length}/24
            </div>

            <div class="pasaporte-sellos">
                ${sellos}
            </div>
        `;
    }


    /* =====================================
       BUZON DEL AMOR
    ===================================== */

    function abrirBuzon() {

        const panel = abrirPanel(
            "💌",
            "Buzón del amor",
            "Escríbele algo bonito a tu Suricatin."
        );

        panel.innerHTML = `

            <textarea
                class="buzon-texto"
                maxlength="2000"
                placeholder="Mi querido Suricatin..."
                aria-label="Tu carta de amor"></textarea>

            <div class="buzon-contador">
                0 / 2000
            </div>

            <button class="mundo-boton enviar">
                Enviar por WhatsApp 💌
            </button>

            <button class="mundo-boton copiar">
                Copiar mi carta
            </button>

            <p class="buzon-estado"></p>
        `;

        const texto = panel.querySelector(
            ".buzon-texto"
        );

        const estado = panel.querySelector(
            ".buzon-estado"
        );

        const contador = panel.querySelector(
            ".buzon-contador"
        );

        texto.oninput = () => {

            contador.textContent =
                `${texto.value.length} / 2000`;
        };

        function obtenerCarta() {

            const mensaje = texto.value.trim();

            if (!mensaje) {

                estado.textContent =
                    "Primero escribe tu cartita, mi amor.";

                return null;
            }

            return `💌 Carta de Tamalito para Suricatin\n\n${mensaje}\n\nCon amor, tu Tamalito. ❤️`;
        }

        panel.querySelector(".enviar").onclick = () => {

            const carta = obtenerCarta();

            if (!carta) return;

            const numero = CONFIG_MUNDO.whatsapp
                .replace(/\D/g, "");

            const url = `https://wa.me/${numero}?text=${encodeURIComponent(carta)}`;

            window.open(
                url,
                "_blank",
                "noopener,noreferrer"
            );

            estado.textContent =
                "Tu carta está lista para enviarse en WhatsApp.";

            celebracion(25);
        };

        panel.querySelector(".copiar").onclick =
            async () => {

                const carta = obtenerCarta();

                if (!carta) return;

                try {

                    await navigator.clipboard
                        .writeText(carta);

                    estado.textContent =
                        "¡Tu cartita fue copiada! ❤️";

                } catch {

                    estado.textContent =
                        "No se pudo copiar automáticamente.";
                }
            };
    }


    /* =====================================
       LINEA DEL TIEMPO
    ===================================== */

    function abrirHistoria() {

        const panel = abrirPanel(
            "📸",
            "Nuestra pequeña historia",
            "Los recuerdos más bonitos de Suricatin y Tamalito."
        );

        const linea = document.createElement("div");

        linea.className = "historia-linea";

        CONFIG_MUNDO.historia.forEach(recuerdo => {

            // No adelantar el recuerdo de Navidad.

            if (
                recuerdo.fecha === "24 de diciembre de 2026"
                && !PREVIEW
                && fechaPeru() < "2026-12-24"
            ) return;

            if (
                recuerdo.fecha === "14 de diciembre"
                && !PREVIEW
                && fechaPeru() < "2026-12-14"
            ) return;

            const item = document.createElement("article");

            item.className = "historia-recuerdo";

            const fecha = document.createElement("small");

            fecha.textContent = recuerdo.fecha;

            const titulo = document.createElement("h3");

            titulo.textContent = recuerdo.titulo;

            const mensaje = document.createElement("p");

            mensaje.textContent = recuerdo.texto;

            item.append(fecha, titulo);

            if (recuerdo.foto) {

                const imagen = document.createElement("img");

                imagen.src = recuerdo.foto;

                imagen.alt = recuerdo.titulo;

                imagen.onerror = () => imagen.remove();

                item.appendChild(imagen);
            }

            item.appendChild(mensaje);

            linea.appendChild(item);
        });

        panel.appendChild(linea);
    }


    /* =====================================
       MENU PRINCIPAL
    ===================================== */

    function instalarMundo() {

        const seccion = document.createElement("section");

        seccion.className = "mundo-seccion";

        seccion.innerHTML = `

            <div class="mundo-encabezado">

                <p>MUCHO MÁS QUE UN CALENDARIO</p>

                <h2>El mundo de Tamalito</h2>

                <p>Un rinconcito hecho con amor para ti</p>

            </div>

            <div class="mundo-grid"></div>

        `;

        const modulos = [

            {
                icono: "🧸",
                titulo: "Mi Suricatin",
                texto: "Abracitos y besitos",
                abrir: abrirMascota
            },
            {
                icono: "🎄",
                titulo: "Nuestro arbolito",
                texto: "Completa los 24 adornos",
                abrir: abrirArbol
            },
            {
                icono: "📕",
                titulo: "Mi pasaporte",
                texto: "Colecciona nuestros sellos",
                abrir: abrirPasaporte
            },
            {
                icono: "💌",
                titulo: "Buzón del amor",
                texto: "Escríbeme una cartita",
                abrir: abrirBuzon
            },
            {
                icono: "📸",
                titulo: "Nuestra historia",
                texto: "Nuestros pequeños recuerdos",
                abrir: abrirHistoria
            }

        ];

        const grid = seccion.querySelector(".mundo-grid");

        modulos.forEach(modulo => {

            const boton = document.createElement("button");

            boton.type = "button";

            boton.className = "mundo-card";

            boton.innerHTML = `

                <span class="mundo-card-icono">
                    ${modulo.icono}
                </span>

                <strong>${modulo.titulo}</strong>

                <small>${modulo.texto}</small>

            `;

            boton.onclick = modulo.abrir;

            grid.appendChild(boton);
        });

        const footer = document.querySelector("footer");

        footer.before(seccion);
    }


    /* =====================================
       INICIAR VERSION 4.0
    ===================================== */

    instalarMundo();

    console.log(
        "Hasta el 24 - El mundo de Tamalito instalado."
    );

})();
