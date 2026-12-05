
(() => {
    "use strict";

    /* ==========================================
       SURIMUNDO V13.1
       MOTOR VISUAL DE VESTUARIO
    ========================================== */

    if (window.SuriVestuarioVisual) return;

    const TRAJES = {
        navidad: {
            nombre: "Traje navideño",
            color: "#b42e32"
        },
        pijama: {
            nombre: "Pijamita",
            color: "#6379ae"
        },
        chef: {
            nombre: "Suricatin Chef",
            color: "#fff4df"
        },
        aventurero: {
            nombre: "Aventurero",
            color: "#78834a"
        },
        gala: {
            nombre: "Traje de gala",
            color: "#292c35"
        },
        "rey-amor": {
            nombre: "Rey del amor",
            color: "#893b76"
        },
        aniversario9: {
            nombre: "Nueve meses de amor",
            color: "#d36c85"
        }
    };

    function trajeActual() {
        const id = window.SurimundoAPI
            ?.getCurrentOutfit?.();

        return TRAJES[id] ? id : "navidad";
    }

    /* ==========================================
       DIBUJAR ROPA Y ACCESORIOS
    ========================================== */

    function cuerpo(id) {

        switch (id) {

            case "navidad":
                return `
                    <path d="M101 224 H219"
                        stroke="#533726" stroke-width="13"/>
                    <rect x="148" y="216"
                        width="24" height="17" rx="2"
                        fill="none" stroke="#e6bd59"
                        stroke-width="5"/>
                    <path d="M126 161 L160 195 L194 161"
                        fill="none" stroke="#fff3dc"
                        stroke-width="12"/>
                `;

            case "pijama":
                return Array.from({length:6}, (_,i) => `
                    <text x="${128+i%3*30}"
                        y="${193+Math.floor(i/3)*35}"
                        font-size="19" fill="#f7db8b">★</text>
                `).join("");

            case "chef":
                return `
                    <rect x="125" y="167"
                        width="70" height="85" rx="9"
                        fill="#fffaf0" stroke="#cfc7b4"/>
                    <text x="160" y="222"
                        text-anchor="middle"
                        font-size="24">🍕</text>
                `;

            case "aventurero":
                return `
                    <rect x="115" y="204"
                        width="36" height="29" rx="4"
                        fill="#a28e53" stroke="#605c37"/>
                    <rect x="169" y="204"
                        width="36" height="29" rx="4"
                        fill="#a28e53" stroke="#605c37"/>
                    <path d="M145 160 L176 255"
                        stroke="#65472e" stroke-width="10"/>
                `;

            case "gala":
                return `
                    <path d="M133 158 H187 L160 224 Z"
                        fill="#fff8e8"/>
                    <path d="M140 177 L160 185 L180 177
                        V193 L160 185 L140 193 Z"
                        fill="#b53334"/>
                    <circle cx="160" cy="235" r="4"
                        fill="#dcba76"/>
                `;

            case "rey-amor":
                return `
                    <path d="M105 175 L89 251 L231 251 L215 175"
                        fill="#9d3969" stroke="#e2bc69"
                        stroke-width="5"/>
                    <path d="M113 176 Q160 204 207 176"
                        fill="none" stroke="#fff1d3"
                        stroke-width="10"/>
                    <circle cx="160" cy="197" r="10"
                        fill="#e4b74d"/>
                `;

            case "aniversario9":
                return `
                    <text x="160" y="225"
                        text-anchor="middle"
                        font-size="43" fill="#fff2df">♥</text>
                    <text x="160" y="216"
                        text-anchor="middle"
                        font-weight="bold"
                        font-size="15" fill="#a32b42">9</text>
                `;

            default:
                return "";
        }
    }

    function sombrero(id) {

        switch (id) {

            case "navidad":
                return `
                    <path d="M98 78 Q110 8 205 30 L238 78 Z"
                        fill="#b42e32"/>
                    <rect x="93" y="68"
                        width="137" height="24" rx="12"
                        fill="#fff4db"/>
                    <circle cx="209" cy="29" r="14"
                        fill="#fff4db"/>
                `;

            case "pijama":
                return `
                    <path d="M105 78 Q132 18 233 40 L215 79 Z"
                        fill="#6379ae"/>
                    <rect x="100" y="72"
                        width="122" height="16" rx="8"
                        fill="#b3c0e5"/>
                    <text x="155" y="62"
                        font-size="22" fill="#f8dc83">★</text>
                `;

            case "chef":
                return `
                    <rect x="110" y="48"
                        width="100" height="40" rx="5"
                        fill="#fffaf0"/>
                    ${[115,145,175,205].map(x => `
                        <circle cx="${x}" cy="42" r="25"
                            fill="#fffaf0"
                            stroke="#e4d9c6"/>
                    `).join("")}
                `;

            case "aventurero":
                return `
                    <ellipse cx="160" cy="80"
                        rx="86" ry="14" fill="#b5a16c"/>
                    <rect x="111" y="39"
                        width="98" height="39" rx="16"
                        fill="#b5a16c"/>
                    <rect x="111" y="65"
                        width="98" height="12"
                        fill="#75613d"/>
                `;

            case "gala":
                return `
                    <rect x="115" y="17"
                        width="90" height="62" rx="8"
                        fill="#30323b"/>
                    <rect x="115" y="61"
                        width="90" height="14"
                        fill="#b43335"/>
                    <ellipse cx="160" cy="79"
                        rx="72" ry="10" fill="#30323b"/>
                `;

            case "rey-amor":
                return `
                    <path d="M100 82 L91 34 L130 59
                        L160 20 L190 59 L229 34 L220 82 Z"
                        fill="#e5b646" stroke="#af7835"
                        stroke-width="3"/>
                    <circle cx="160" cy="57" r="10"
                        fill="#b42e32"/>
                `;

            case "aniversario9":
                return `
                    <path d="M112 78 Q160 42 208 78"
                        fill="none" stroke="#c45f7d"
                        stroke-width="10"/>
                    <text x="160" y="65"
                        text-anchor="middle"
                        font-size="35" fill="#b93c59">♥</text>
                `;

            default:
                return "";
        }
    }

    /* ==========================================
       PERSONAJE VECTORIAL
    ========================================== */

    function dibujarSuricatin(id, estado = "feliz") {

        if (!TRAJES[id]) id = "navidad";

        const traje = TRAJES[id];

        const ojos = estado === "durmiendo"

            ? `
                <path d="M113 120 Q132 136 151 120"
                    fill="none" stroke="#34251d"
                    stroke-width="5" stroke-linecap="round"/>

                <path d="M169 120 Q188 136 207 120"
                    fill="none" stroke="#34251d"
                    stroke-width="5" stroke-linecap="round"/>
            `

            : `
                <ellipse cx="132" cy="120"
                    rx="22" ry="27" fill="#29211e"/>

                <ellipse cx="188" cy="120"
                    rx="22" ry="27" fill="#29211e"/>

                <circle cx="124" cy="111" r="8"
                    fill="#fff9ec"/>

                <circle cx="180" cy="111" r="8"
                    fill="#fff9ec"/>

                <circle cx="140" cy="132" r="4"
                    fill="#fff9ec"/>

                <circle cx="196" cy="132" r="4"
                    fill="#fff9ec"/>
            `;

        const efectos = {

            feliz: "",

            comiendo: `
                <text x="235" y="175"
                    font-size="31">🍪</text>
            `,

            durmiendo: `
                <text x="230" y="52"
                    font-size="28" fill="#f5e4ae">Z</text>
                <text x="255" y="24"
                    font-size="20" fill="#f5e4ae">z</text>
            `,

            beso: `
                <text x="245" y="135"
                    font-size="35" fill="#ec6b85">♥</text>
                <text x="275" y="100"
                    font-size="22" fill="#f3a5b5">♥</text>
            `,

            bano: `
                <g fill="#d8f6fa"
                    stroke="#ffffff" opacity=".8">

                    <circle cx="70" cy="190" r="18"/>
                    <circle cx="246" cy="188" r="20"/>
                    <circle cx="93" cy="240" r="13"/>
                    <circle cx="220" cy="235" r="16"/>

                </g>
            `,

            jugando: `
                <text x="240" y="247"
                    font-size="30">⚽</text>
            `

        };

        return `
            <svg xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 300"
                role="img"
                aria-label="Suricatin con ${traje.nombre}">

                <ellipse cx="160" cy="272"
                    rx="85" ry="10"
                    fill="#68452d" opacity=".23"/>

                <g class="sv-cuerpo">

                    <path d="M200 230 Q280 225 263 162"
                        fill="none" stroke="#96643f"
                        stroke-width="22"
                        stroke-linecap="round"/>

                    <ellipse cx="125" cy="253"
                        rx="25" ry="15" fill="#a7774f"/>

                    <ellipse cx="195" cy="253"
                        rx="25" ry="15" fill="#a7774f"/>

                    <ellipse cx="160" cy="205"
                        rx="62" ry="57"
                        fill="${traje.color}"/>

                    <ellipse cx="102" cy="209"
                        rx="15" ry="33"
                        transform="rotate(23 102 209)"
                        fill="#b5875c"/>

                    <ellipse cx="218" cy="209"
                        rx="15" ry="33"
                        transform="rotate(-23 218 209)"
                        fill="#b5875c"/>

                    ${cuerpo(id)}

                    <circle cx="99" cy="103" r="23"
                        fill="#a87549"/>

                    <circle cx="221" cy="103" r="23"
                        fill="#a87549"/>

                    <circle cx="99" cy="103" r="12"
                        fill="#e1b990"/>

                    <circle cx="221" cy="103" r="12"
                        fill="#e1b990"/>

                    <ellipse cx="160" cy="126"
                        rx="76" ry="68" fill="#be9061"/>

                    <ellipse cx="130" cy="121"
                        rx="29" ry="34" fill="#8d603e"/>

                    <ellipse cx="190" cy="121"
                        rx="29" ry="34" fill="#8d603e"/>

                    <ellipse cx="160" cy="159"
                        rx="48" ry="30" fill="#f4dfb6"/>

                    ${ojos}

                    <ellipse cx="160" cy="148"
                        rx="12" ry="8" fill="#48302a"/>

                    <path d="M149 165 Q160 178 171 165"
                        fill="none" stroke="#684333"
                        stroke-width="3"
                        stroke-linecap="round"/>

                    <ellipse cx="115" cy="155"
                        rx="10" ry="5" fill="#d68e7c"/>

                    <ellipse cx="205" cy="155"
                        rx="10" ry="5" fill="#d68e7c"/>

                    ${sombrero(id)}

                </g>

                ${efectos[estado] || ""}

            </svg>
        `;
    }

    /* ==========================================
       ESTILOS Y ANIMACIONES
    ========================================== */

    const css = document.createElement("style");

    css.textContent = `

        .sv-personaje {
            display: block;
            width: 100%;
        }

        .sv-personaje svg {
            width: 100%;
            height: 100%;
            display: block;
            overflow: visible;
        }

        .sv-personaje .sv-cuerpo {
            transform-box: fill-box;
            transform-origin: center bottom;
            animation: svRespirar 3s ease-in-out infinite;
        }

        @keyframes svRespirar {
            0%,100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.025,.985);
            }
        }

        .sv-en-casita {
            position: absolute;
            left: 50%;
            bottom: 12px;
            transform: translateX(-50%);
            width: min(310px,72%);
            z-index: 3;
            cursor: pointer;
            filter: drop-shadow(0 6px 8px #0003);
        }

        .sv-en-casita.sv-salto .sv-cuerpo {
            animation: svSaltar .65s ease;
        }

        @keyframes svSaltar {
            0%,100% {
                transform: translateY(0);
            }
            45% {
                transform: translateY(-22px) rotate(-5deg);
            }
        }

        .sv-avatar-armario {
            width: min(230px,90%);
            margin: 10px auto;
        }

        .sv-miniatura {
            display: block;
            width: min(160px,100%);
            margin: 0 auto 8px;
        }

        .sv-nombre-traje {
            position: absolute;
            right: 10px;
            top: 12px;
            z-index: 4;
            padding: 7px 12px;
            border-radius: 18px;
            background: #20382be8;
            color: #f5dda7;
            border: 1px solid #cba968;
            font-size: 11px;
        }

        .sv-corazon {
            position: absolute;
            left: 50%;
            bottom: 40%;
            z-index: 8;
            color: #f27d92;
            font-size: 26px;
            pointer-events: none;
            animation: svFlotar 1.4s ease forwards;
        }

        @keyframes svFlotar {
            to {
                transform: translate(var(--sv-x),-130px);
                opacity: 0;
            }
        }

        @media(max-width:600px) {
            .sv-en-casita {
                width: min(240px,72%);
            }

            .sv-miniatura {
                width: min(130px,100%);
            }
        }

        @media(prefers-reduced-motion:reduce) {
            .sv-personaje .sv-cuerpo,
            .sv-corazon {
                animation: none !important;
            }
        }
    `;

    document.head.appendChild(css);

    /* ==========================================
       CREAR PERSONAJE
    ========================================== */

    function crearPersonaje(id, estado, clase) {

        const div = document.createElement("div");

        div.className =
            `sv-personaje ${clase}`;

        div.dataset.traje = id;

        div.dataset.estado = estado;

        div.innerHTML =
            dibujarSuricatin(id, estado);

        return div;
    }

    function detectarEstado() {

        const imagen = document.querySelector(
            ".sw-stage .sw-character"
        );

        const src = imagen
            ?.getAttribute("src") || "";

        const estados = [

            "comiendo",
            "durmiendo",
            "jugando",
            "bano",
            "beso",
            "feliz"

        ];

        return estados.find(estado =>
            src.includes(
                `/${estado}.png`
            )
        ) || "feliz";
    }

    /* ==========================================
       CORAZONES AL ACARICIARLO
    ========================================== */

    function corazones(escenario) {

        for (let i = 0; i < 6; i++) {

            const corazon =
                document.createElement("span");

            corazon.className =
                "sv-corazon";

            corazon.textContent = "♥";

            corazon.style.setProperty(
                "--sv-x",
                `${Math.random()*140-70}px`
            );

            escenario.appendChild(corazon);

            setTimeout(
                () => corazon.remove(),
                1500
            );
        }
    }

    /* ==========================================
       VESTUARIO DENTRO DE LA CASITA
    ========================================== */

    function actualizarCasita() {

        const escenario =
            document.querySelector(".sw-stage");

        if (!escenario) return;

        const imagen =
            escenario.querySelector(".sw-character");

        if (!imagen) return;

        const id = trajeActual();

        const estado = detectarEstado();

        const actual =
            escenario.querySelector(".sv-en-casita");

        if (
            actual &&
            actual.dataset.traje === id &&
            actual.dataset.estado === estado
        ) return;

        actual?.remove();

        escenario.querySelector(
            ".sv-nombre-traje"
        )?.remove();

        const avatar = crearPersonaje(
            id,
            estado,
            "sv-en-casita"
        );

        const etiqueta =
            document.createElement("span");

        etiqueta.className =
            "sv-nombre-traje";

        etiqueta.textContent =
            TRAJES[id].nombre;

        escenario.append(
            avatar,
            etiqueta
        );

        // Ocultar el sticker anterior solamente
        // cuando el personaje nuevo ya existe.

        imagen.style.visibility = "hidden";

        avatar.classList.add("sv-salto");

        setTimeout(() => {
            avatar.classList.remove("sv-salto");
        },700);

        avatar.addEventListener("click", () => {

            avatar.classList.remove("sv-salto");

            void avatar.offsetWidth;

            avatar.classList.add("sv-salto");

            corazones(escenario);

            setTimeout(() => {
                avatar.classList.remove("sv-salto");
            },700);

        });

    }

    /* ==========================================
       VISTA PREVIA DEL ARMARIO
    ========================================== */

    function actualizarArmario() {

        const armario =
            document.querySelector(".vd-app");

        if (!armario) return;

        const id = trajeActual();

        const vista =
            armario.querySelector(".vd-suricatin");

        if (
            vista &&
            vista.dataset.svTraje !== id
        ) {

            const avatar = crearPersonaje(
                id,
                "feliz",
                "sv-avatar-armario"
            );

            vista.replaceChildren(avatar);

            vista.dataset.svTraje = id;

            vista.style.cssText = `
                width: min(250px,100%);
                height: auto;
                border: none;
                box-shadow: none;
                background: transparent;
                margin: auto;
            `;

        }

        const nombres =
            Object.keys(TRAJES);

        armario.querySelectorAll(".vd-card")
            .forEach(tarjeta => {

                if (
                    tarjeta.querySelector(
                        ".sv-miniatura"
                    )
                ) return;

                const titulo =
                    tarjeta.querySelector("h3")
                        ?.textContent.trim();

                const clave = nombres.find(
                    k => TRAJES[k].nombre === titulo
                );

                if (!clave) return;

                const icono =
                    tarjeta.querySelector(".icono");

                const miniatura =
                    crearPersonaje(
                        clave,
                        "feliz",
                        "sv-miniatura"
                    );

                if (icono) {

                    icono.replaceWith(miniatura);

                } else {

                    tarjeta.prepend(miniatura);

                }

            });
    }

    /* ==========================================
       SINCRONIZACION AUTOMATICA
    ========================================== */

    let programado = false;

    function actualizar() {

        actualizarCasita();

        actualizarArmario();

    }

    function programarActualizacion() {

        if (programado) return;

        programado = true;

        requestAnimationFrame(() => {

            programado = false;

            actualizar();

        });
    }

    const observador = new MutationObserver(
        programarActualizacion
    );

    observador.observe(document.body, {

        childList: true,

        subtree: true

    });

    window.addEventListener(

        "surimundo:wardrobeChanged",

        programarActualizacion

    );

    window.SuriVestuarioVisual = {

        dibujar: dibujarSuricatin,

        actualizar

    };

    actualizar();

    console.log(
        "Surimundo V13.1 - Vestuario visual instalado."
    );

})();
