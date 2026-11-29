
(() => {

    "use strict";

    /* ==========================================
       HASTA EL 24 - VERSION 5.0
       UN UNIVERSO PARA MI TAMALITO
    ========================================== */

    const PREVIEW =
        new URLSearchParams(location.search)
            .get("preview") === "1";

    const CONFIG = {

        suricatin: "stickers/suricatin.png",

        pareja: "stickers/pareja.png",

        musicaFinal: "musica/final.mp3",

        fotos: [
            "fotos/recuerdo01.jpg",
            "fotos/recuerdo02.jpg",
            "fotos/recuerdo03.jpg",
            "fotos/recuerdo04.jpg"
        ]
    };

    /* ==========================================
       24 RAZONES POR LAS QUE TE AMO
    ========================================== */

    const RAZONES = [

        "Porque tu sonrisa ilumina mis días.",
        "Porque contigo puedo ser yo mismo.",
        "Porque tus abrazos son mi lugar favorito.",
        "Porque haces especiales los pequeños momentos.",
        "Porque me encanta escucharte.",
        "Porque tus ocurrencias me hacen sonreír.",
        "Porque disfruto cada aventura contigo.",
        "Porque me gusta cuidar de ti.",
        "Porque tus besitos alegran mi corazón.",
        "Porque contigo el tiempo pasa muy rápido.",
        "Porque amo nuestros pequeños detalles.",
        "Porque me inspiras a seguir creciendo.",
        "Porque extraño hasta nuestras tonterías.",
        "Porque nuestra historia es muy especial.",
        "Porque me encanta imaginar un futuro contigo.",
        "Porque tus mensajes alegran mis mañanas.",
        "Porque contigo comparto mis sueños.",
        "Porque me encanta verte feliz.",
        "Porque juntos podemos aprender muchas cosas.",
        "Porque haces más bonitos mis recuerdos.",
        "Porque amo nuestras aventuras de Suricatin y Tamalito.",
        "Porque quiero seguir descubriendo cosas contigo.",
        "Porque agradezco haberte encontrado.",
        "Porque eres tú, mi Tamalito, y te amo muchísimo."

    ];

    const BESITOS = [

        "Un besito en tu frente. 😘",
        "Cinco besitos en tus cachetitos.",
        "Un abrazo acompañado de muchos besitos.",
        "Un besito sorpresa para alegrarte el día.",
        "Diez besitos de tu Suricatin.",
        "Un besito antes de dormir.",
        "Un besito de buenos días.",
        "Un millón de besitos imaginarios.",
        "Un besito para cuando me extrañes.",
        "Besitos ilimitados por todo el día.",
        "Un besito con sabor a chocolate.",
        "Un besito para recordarte que te amo."

    ];

    const CARTAS = [

        {
            icono: "🫂",
            titulo: "Cuando estés triste",
            mensaje: "Mi Tamalito:\n\nNo todos los días tienen que ser perfectos. Está bien sentirse triste y necesitar un momento para ti.\n\nQuiero que sepas que puedes contar conmigo. Espero poder darte un abracito y acompañarte cuando lo necesites.\n\nTe quiero muchísimo.\nTu Suricatin."
        },

        {
            icono: "🥺",
            titulo: "Cuando me extrañes",
            mensaje: "Mi amor:\n\nSi estás leyendo esto porque me extrañas, imagina que estoy a tu lado abrazándote muy fuerte.\n\nTambién disfruto muchísimo cada momento contigo y espero que pronto podamos volver a compartir uno.\n\nTe mando muchos besitos."
        },

        {
            icono: "😊",
            titulo: "Cuando estés feliz",
            mensaje: "Mi Tamalito precioso:\n\nMe encanta saber que estás feliz. Disfruta mucho este momento, sonríe y guarda este recuerdo en tu corazón.\n\nEspero que la vida te regale muchísimos momentos así."
        },

        {
            icono: "🌙",
            titulo: "Cuando no puedas dormir",
            mensaje: "Cierra tus ojitos, mi amor.\n\nImagínanos abrazaditos, contando estrellas y hablando de nuestras pequeñas aventuras.\n\nEspero que descanses bonito y tengas sueños hermosos.\n\nBuenas noches, mi Tamalito."
        },

        {
            icono: "🌷",
            titulo: "Cuando tengas un día difícil",
            mensaje: "Mi pequeño Tamalito:\n\nRecuerda que no tienes que resolver todo en un solo día. Date tiempo, descansa cuando lo necesites y reconoce lo mucho que has avanzado.\n\nTu Suricatin está aquí para escucharte y acompañarte."
        },

        {
            icono: "❤️",
            titulo: "Cuando necesites recordar cuánto te amo",
            mensaje: "Te amo en los días especiales y también en los días normales.\n\nTe amo en nuestras conversaciones, nuestras risas, nuestras aventuras y nuestros pequeños recuerdos.\n\nGracias por compartir tu historia conmigo.\n\nCon amor, tu Suricatin."
        }

    ];


    /* ==========================================
       DISEÑO DE LAS NUEVAS EXPERIENCIAS
    ========================================== */

    const estilos = document.createElement("style");

    estilos.textContent = `

        .universo-seccion {
            max-width: 1200px;
            margin: 15px auto 40px;
            padding: 25px 20px;
        }

        .universo-titulo {
            text-align: center;
            margin-bottom: 25px;
        }

        .universo-titulo h2 {
            font-family: Georgia, serif;
            font-size: clamp(30px, 5vw, 48px);
            color: #f5e6d0;
            margin: 10px 0;
        }

        .universo-titulo p {
            color: #dfc17c;
            font-size: 12px;
            letter-spacing: 2px;
        }

        .universo-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 14px;
        }

        .universo-card {
            padding: 25px 15px;
            border-radius: 20px;
            border: 1px solid #d6b778;
            background: #f5e6d0;
            color: #78261d;
            cursor: pointer;
            font-family: inherit;
            transition: transform .3s;
            box-shadow: 0 8px 20px #0003;
        }

        .universo-card:hover {
            transform: translateY(-5px);
        }

        .universo-card span {
            display: block;
            font-size: 42px;
            margin-bottom: 12px;
        }

        .universo-card strong {
            display: block;
            font-family: Georgia, serif;
            font-size: 21px;
            margin-bottom: 9px;
        }

        .universo-card small {
            font-size: 11px;
        }

        .universo-pelicula {
            grid-column: 1 / -1;
            background: radial-gradient(
                ellipse at top,
                #b98d37,
                #584016
            );
            color: #fff0c9;
            padding: 25px;
        }

        .universo-panel {
            margin: 15px 0;
        }

        .universo-boton {
            border: none;
            border-radius: 25px;
            background: #a62720;
            color: #fff2dc;
            padding: 13px 20px;
            margin: 8px 4px;
            cursor: pointer;
            font-family: inherit;
            font-weight: 600;
        }

        /* CIELO DE ESTRELLAS */

        .cielo-estrellas {
            position: relative;
            height: 370px;
            overflow: hidden;
            border-radius: 20px;
            background: radial-gradient(
                ellipse at bottom,
                #263d56,
                #101627 70%
            );
            border: 2px solid #c9aa67;
        }

        .estrella-cielo {
            position: absolute;
            width: 40px;
            height: 40px;
            background: none;
            border: none;
            color: #ffdf86;
            font-size: 29px;
            cursor: pointer;
            text-shadow: 0 0 15px #ffdf86;
            animation: brillar-estrella 2s infinite alternate;
        }

        .estrella-cielo small {
            display: block;
            font-size: 9px;
            color: #ffffff;
        }

        .estrella-cielo.bloqueada {
            color: #8491a3;
            text-shadow: none;
            opacity: .45;
            animation: none;
        }

        @keyframes brillar-estrella {
            from {
                opacity: .7;
                transform: scale(.95);
            }
            to {
                opacity: 1;
                transform: scale(1.1);
            }
        }

        .estrella-mensaje {
            min-height: 100px;
            padding: 20px;
            border-radius: 14px;
            margin-top: 12px;
            background: #fff4dd;
            border: 1px solid #c7a569;
            font-family: Georgia, serif;
            font-size: 18px;
            line-height: 1.6;
        }

        /* MAQUINA DE BESITOS */

        .maquina-besos {
            width: 190px;
            margin: 25px auto;
        }

        .maquina-cristal {
            min-height: 180px;
            background: linear-gradient(
                145deg,
                #fffdf1,
                #e4c5b1
            );
            border: 7px solid #b72b24;
            border-radius: 50% 50% 20% 20%;
            padding: 20px 10px;
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-content: center;
            gap: 7px;
            font-size: 27px;
            box-shadow: inset 0 0 20px #0002;
        }

        .maquina-base {
            position: relative;
            padding: 20px 10px;
            background: #ab281f;
            border-radius: 10px 10px 25px 25px;
            border: 5px solid #e6be6b;
        }

        .maquina-palanca {
            width: 65px;
            height: 65px;
            border-radius: 50%;
            border: 4px solid #96702d;
            background: #f3d68b;
            color: #8d281d;
            font-size: 30px;
            cursor: pointer;
            box-shadow: 0 5px 0 #0003;
        }

        .maquina-palanca:active {
            transform: rotate(40deg);
        }

        .besito-resultado {
            padding: 18px;
            min-height: 85px;
            border-radius: 15px;
            font-family: Georgia, serif;
            font-size: 19px;
            background: #f5d9cc;
            color: #842d24;
        }

        /* JARDIN DEL AMOR */

        .jardin-escenario {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 12px 4px;
            padding: 30px 10px;
            background: linear-gradient(
                #c3dfcc,
                #eef0c8 45%,
                #648b4f
            );
            border-radius: 18px;
            border: 2px solid #9caa76;
        }

        .jardin-flor {
            min-height: 67px;
            font-size: 29px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }

        .jardin-flor small {
            font-size: 10px;
            color: #294725;
        }

        .jardin-flor.crecida {
            animation: crecer-flor .8s ease;
        }

        @keyframes crecer-flor {
            from { transform: scale(.3); }
            to { transform: scale(1); }
        }

        /* CARTAS EMOCIONALES */

        .cartas-menu {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }

        .carta-emocional {
            background: #fff5e1;
            border: 1px solid #c8a26b;
            border-radius: 15px;
            padding: 18px 8px;
            color: #7b2921;
            font-family: inherit;
            cursor: pointer;
        }

        .carta-emocional span {
            display: block;
            font-size: 30px;
            margin-bottom: 8px;
        }

        .carta-emocional strong {
            font-size: 12px;
        }

        .carta-papel {
            background: repeating-linear-gradient(
                #fff8e7 0px,
                #fff8e7 29px,
                #e6d7bb 30px
            );
            border: 1px solid #c5a573;
            padding: 25px 20px;
            border-radius: 10px;
            white-space: pre-line;
            text-align: left;
            font-family: Georgia, serif;
            font-size: 18px;
            line-height: 30px;
        }

        /* PELICULA INTERACTIVA */

        .pelicula-escena {
            position: relative;
            overflow: hidden;
            min-height: 320px;
            background: radial-gradient(
                ellipse at top,
                #405540,
                #13231a
            );
            padding: 25px 15px;
            border: 2px solid #d6b569;
            border-radius: 20px;
            color: #fff0cc;
            animation: pelicula-entrada .9s ease;
        }

        .pelicula-escena h3 {
            color: #f8d78b;
            font-family: Georgia, serif;
            font-size: 28px;
        }

        .pelicula-escena p {
            color: #f5e6d0;
        }

        .pelicula-icono {
            font-size: 65px;
            margin: 15px 0;
        }

        .pelicula-foto {
            width: 100%;
            max-height: 230px;
            object-fit: contain;
            border: 5px solid #fff4df;
            border-radius: 12px;
        }

        .pelicula-progreso {
            height: 5px;
            border-radius: 10px;
            overflow: hidden;
            background: #ffffff25;
            margin: 15px 0;
        }

        .pelicula-progreso div {
            background: #dfbb65;
            height: 100%;
            transition: width .4s;
        }

        @keyframes pelicula-entrada {
            from {
                opacity: 0;
                transform: scale(.94);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @media (max-width: 700px) {

            .universo-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
            }

            .universo-card {
                padding: 20px 10px;
            }

            .universo-card strong {
                font-size: 18px;
            }

            .cielo-estrellas {
                height: 340px;
            }

            .estrella-cielo {
                font-size: 24px;
                width: 32px;
                height: 36px;
            }

            .jardin-flor {
                font-size: 24px;
            }
        }

        @media (prefers-reduced-motion: reduce) {

            .estrella-cielo,
            .jardin-flor,
            .pelicula-escena {
                animation: none !important;
            }
        }

    `;

    document.head.appendChild(estilos);


    /* ==========================================
       FUNCIONES GENERALES
    ========================================== */

    function diasConseguidos() {

        return Array.from(
            { length: 24 },
            (_, i) => i + 1
        ).filter(dia => PREVIEW || estaAbierto(dia));
    }

    function celebrar(cantidad = 20) {

        if (typeof lanzarCorazones === "function") {

            lanzarCorazones(cantidad);
        }
    }

    function abrirPanel(icono, titulo, mensaje) {

        document.querySelector(".carta")
            ?.classList.remove("gran-final");

        mostrarModal(
            icono,
            "UN UNIVERSO PARA TI",
            titulo,
            mensaje
        );

        const multimedia = document.getElementById(
            "modalMultimedia"
        );

        const panel = document.createElement("div");

        panel.className = "universo-panel";

        multimedia.appendChild(panel);

        return panel;
    }


    /* ==========================================
       NUESTRO CIELO DE ESTRELLAS
    ========================================== */

    function abrirCielo() {

        const conseguidos = diasConseguidos();

        const panel = abrirPanel(
            "🌌",
            "Nuestro cielo de estrellas",
            "Cada estrella guarda una razón por la que te amo."
        );

        panel.innerHTML = `

            <div class="cielo-estrellas"></div>

            <div class="estrella-mensaje">
                Toca una estrella iluminada.
            </div>

            <p>
                ${conseguidos.length} de 24 estrellas descubiertas
            </p>

        `;

        const cielo = panel.querySelector(
            ".cielo-estrellas"
        );

        const mensaje = panel.querySelector(
            ".estrella-mensaje"
        );

        for (let i = 0; i < 24; i++) {

            const dia = i + 1;

            const estrella = document.createElement("button");

            const disponible =
                conseguidos.includes(dia);

            estrella.className =
                "estrella-cielo"
                + (disponible ? "" : " bloqueada");

            estrella.innerHTML = `★<small>${dia}</small>`;

            const columna = i % 6;

            const fila = Math.floor(i / 6);

            estrella.style.left =
                `${4 + columna * 15 + (i % 3) * 1.5}%`;

            estrella.style.top =
                `${5 + fila * 23 + ((i * 7) % 9)}%`;

            estrella.style.animationDelay =
                `${i * .12}s`;

            estrella.setAttribute(
                "aria-label",
                `Estrella ${dia}`
            );

            estrella.onclick = () => {

                if (!disponible) {

                    mensaje.textContent =
                        `Primero debes abrir tu regalo del día ${dia}. ❤️`;

                    return;
                }

                mensaje.textContent =
                    `Razón ${dia}: ${RAZONES[i]}`;

                celebrar(12);
            };

            cielo.appendChild(estrella);
        }
    }


    /* ==========================================
       MAQUINA DE BESITOS
    ========================================== */

    function abrirMaquina() {

        const panel = abrirPanel(
            "💋",
            "Máquina de besitos",
            "Aquí nunca se terminan los besitos de tu Suricatin."
        );

        let contador = 0;

        if (!PREVIEW) {

            try {

                contador = Number(
                    localStorage.getItem(
                        "tamalito-besitos-2026"
                    ) || 0
                );

                if (!Number.isFinite(contador) || contador < 0) {

                    contador = 0;
                }

            } catch {}
        }

        panel.innerHTML = `

            <div class="maquina-besos">

                <div class="maquina-cristal">
                    ❤️ 💗 💋 💖 😘
                    💕 ❤️ 💋 💗 ❤️
                    💖 💕 😘 💋
                </div>

                <div class="maquina-base">

                    <button
                        class="maquina-palanca"
                        aria-label="Recibir un besito">
                        ♥
                    </button>

                </div>

            </div>

            <div class="besito-resultado">
                Presiona el corazón para recibir tu besito.
            </div>

            <p class="besito-contador">
                Besitos virtuales recibidos: ${contador}
            </p>

        `;

        const resultado = panel.querySelector(
            ".besito-resultado"
        );

        const textoContador = panel.querySelector(
            ".besito-contador"
        );

        panel.querySelector(".maquina-palanca")
            .onclick = () => {

                const indice = Math.floor(
                    Math.random() * BESITOS.length
                );

                resultado.textContent = BESITOS[indice];

                contador++;

                if (!PREVIEW) {

                    try {

                        localStorage.setItem(
                            "tamalito-besitos-2026",
                            String(contador)
                        );

                    } catch {}
                }

                textoContador.textContent =
                    `Besitos virtuales recibidos: ${contador}`;

                celebrar(20);
            };
    }


    /* ==========================================
       NUESTRO JARDIN DEL AMOR
    ========================================== */

    function abrirJardin() {

        const conseguidos = diasConseguidos();

        const flores = [
            "🌷", "🌹", "🌻",
            "🌸", "🌺", "💐"
        ];

        const panel = abrirPanel(
            "🌷",
            "Nuestro jardín del amor",
            "Con cada regalo que abras crecerá una flor para ti."
        );

        panel.innerHTML = `

            <div class="jardin-escenario"></div>

            <p>
                ${conseguidos.length} de 24 flores cultivadas.
            </p>

            <div class="estrella-mensaje">
                ${conseguidos.length === 24
                    ? "¡Nuestro jardín está lleno de amor!"
                    : "Cada pequeño recuerdo hace crecer nuestra historia."}
            </div>

        `;

        const jardin = panel.querySelector(
            ".jardin-escenario"
        );

        const mensaje = panel.querySelector(
            ".estrella-mensaje"
        );

        for (let dia = 1; dia <= 24; dia++) {

            const crecida =
                conseguidos.includes(dia);

            const flor = document.createElement("button");

            flor.type = "button";

            flor.className =
                "jardin-flor"
                + (crecida ? " crecida" : "");

            flor.style.background = "none";

            flor.style.border = "none";

            flor.style.cursor = "pointer";

            flor.innerHTML = `

                <span>
                    ${crecida
                        ? flores[(dia - 1) % flores.length]
                        : "🌱"}
                </span>

                <small>Día ${dia}</small>

            `;

            flor.onclick = () => {

                mensaje.textContent = crecida
                    ? RAZONES[dia - 1]
                    : `Esta flor crecerá cuando abras el regalo ${dia}.`;

                if (crecida) celebrar(8);
            };

            jardin.appendChild(flor);
        }
    }


    /* ==========================================
       CARTAS PARA DIFERENTES MOMENTOS
    ========================================== */

    function abrirCartas() {

        const panel = abrirPanel(
            "💌",
            "Cartas para cuando...",
            "Siempre habrá una cartita de tu Suricatin para ti."
        );

        function mostrarMenu() {

            panel.innerHTML =
                '<div class="cartas-menu"></div>';

            const menu = panel.querySelector(
                ".cartas-menu"
            );

            CARTAS.forEach(carta => {

                const boton = document.createElement("button");

                boton.className = "carta-emocional";

                boton.innerHTML = `

                    <span>${carta.icono}</span>

                    <strong>${carta.titulo}</strong>

                `;

                boton.onclick = () => {

                    panel.innerHTML = "";

                    const papel = document.createElement("div");

                    papel.className = "carta-papel";

                    papel.textContent = carta.mensaje;

                    const volver = document.createElement("button");

                    volver.className = "universo-boton";

                    volver.textContent = "Volver a mis cartas";

                    volver.onclick = mostrarMenu;

                    panel.append(papel, volver);

                    celebrar(15);
                };

                menu.appendChild(boton);
            });
        }

        mostrarMenu();
    }


    /* ==========================================
       PELICULA ESPECIAL DE NOCHEBUENA
    ========================================== */

    function abrirPelicula() {

        if (!PREVIEW && !estaAbierto(24)) {

            abrirPanel(
                "🔒",
                "Nuestra película todavía es un secreto",
                "Podrás descubrirla cuando abras el gran regalo del 24 de diciembre. Tu Suricatin está preparando algo muy especial."
            );

            return;
        }

        const ESCENAS = [

            {
                icono: "✨",
                titulo: "Había una vez...",
                texto: "Un pequeño Suricatin que encontró a alguien muy especial.",
                imagen: CONFIG.fotos[0]
            },

            {
                icono: "💕",
                titulo: "Llegó Tamalito",
                texto: "Y comenzaron a escribir una historia llena de pequeños momentos.",
                imagen: CONFIG.fotos[1]
            },

            {
                icono: "📸",
                titulo: "Nuestros recuerdos",
                texto: "Cada fotografía guarda una aventura, una sonrisa y un momento que merece ser recordado.",
                imagen: CONFIG.fotos[2]
            },

            {
                icono: "🌙",
                titulo: "Nuestros sueños",
                texto: "Todavía tenemos muchos lugares por descubrir y muchas historias por compartir.",
                imagen: CONFIG.fotos[3]
            },

            {
                icono: "🎄",
                titulo: "Nuestra Navidad",
                texto: "Durante 24 días, Suricatin preparó pequeñas sorpresas para su Tamalito.",
                imagen: CONFIG.pareja
            },

            {
                icono: "❤️",
                titulo: "Nuestra historia continúa",
                texto: "Gracias por formar parte de mi vida. Espero que sigamos creando momentos bonitos juntos.\n\nFeliz Navidad, mi amor.\n\nTu Suricatin.",
                imagen: CONFIG.pareja
            }

        ];

        const panel = abrirPanel(
            "🎬",
            "Nuestra película de Navidad",
            "Una pequeña historia de dos corazones."
        );

        let indice = 0;

        const audio = document.createElement("audio");

        audio.src = CONFIG.musicaFinal;

        audio.preload = "none";

        audio.loop = true;

        audio.volume = .35;

        const controlMusica = document.createElement("button");

        controlMusica.className = "universo-boton";

        controlMusica.textContent = "🎵 Activar música";

        controlMusica.onclick = async () => {

            if (audio.paused) {

                try {

                    await audio.play();

                    controlMusica.textContent =
                        "⏸ Pausar música";

                } catch {

                    controlMusica.textContent =
                        "Música todavía no disponible";
                }

            } else {

                audio.pause();

                controlMusica.textContent =
                    "🎵 Activar música";
            }
        };

        const contenido = document.createElement("div");

        panel.append(audio, controlMusica, contenido);

        const observador = new MutationObserver(() => {

            if (
                !panel.isConnected ||
                !document.getElementById("modal")
                    .classList.contains("visible")
            ) {

                audio.pause();

                observador.disconnect();
            }
        });

        observador.observe(
            document.getElementById("modal"),
            {
                attributes: true,
                childList: true,
                subtree: true
            }
        );

        function mostrarEscena() {

            const escena = ESCENAS[indice];

            contenido.innerHTML = `

                <div class="pelicula-escena">

                    <div class="pelicula-icono">
                        ${escena.icono}
                    </div>

                    <h3>${escena.titulo}</h3>

                    <div class="pelicula-imagen"></div>

                    <p class="pelicula-texto"></p>

                    <div class="pelicula-progreso">

                        <div style="width:${(indice + 1) / ESCENAS.length * 100}%">
                        </div>

                    </div>

                    <small>
                        Capítulo ${indice + 1} de ${ESCENAS.length}
                    </small>

                </div>

                <button class="universo-boton anterior">
                    ← Anterior
                </button>

                <button class="universo-boton siguiente">
                    ${indice === ESCENAS.length - 1
                        ? "Feliz Navidad ❤️"
                        : "Continuar →"}
                </button>

            `;

            contenido.querySelector(".pelicula-texto")
                .textContent = escena.texto;

            if (escena.imagen) {

                const imagen = new Image();

                imagen.className = "pelicula-foto";

                imagen.alt = escena.titulo;

                imagen.onload = () => {

                    if (
                        ESCENAS[indice] === escena &&
                        contenido.isConnected
                    ) {

                        contenido.querySelector(
                            ".pelicula-imagen"
                        ).appendChild(imagen);
                    }
                };

                imagen.src = escena.imagen;
            }

            const anterior = contenido.querySelector(
                ".anterior"
            );

            anterior.disabled = indice === 0;

            anterior.onclick = () => {

                if (indice > 0) {

                    indice--;

                    mostrarEscena();
                }
            };

            contenido.querySelector(".siguiente")
                .onclick = () => {

                    if (indice < ESCENAS.length - 1) {

                        indice++;

                        mostrarEscena();

                        celebrar(10);

                    } else {

                        contenido.innerHTML = `

                            <div class="pelicula-escena">

                                <div class="pelicula-icono">
                                    🎄❤️🎄
                                </div>

                                <h3>Feliz Navidad, mi Tamalito</h3>

                                <p>
                                    24 días.<br>
                                    24 sorpresas.<br>
                                    Una historia que continúa.
                                </p>

                                <h3>Suricatin & Tamalito</h3>

                                <button class="universo-boton repetir">
                                    Volver a ver nuestra historia
                                </button>

                            </div>

                        `;

                        contenido.querySelector(".repetir")
                            .onclick = () => {

                                indice = 0;

                                mostrarEscena();
                            };

                        celebrar(120);
                    }
                };
        }

        mostrarEscena();
    }


    /* ==========================================
       INSTALAR EL MENU DEL UNIVERSO
    ========================================== */

    function instalarUniverso() {

        const seccion = document.createElement("section");

        seccion.className = "universo-seccion";

        seccion.innerHTML = `

            <div class="universo-titulo">

                <p>PEQUEÑOS MOMENTOS, GRANDES RECUERDOS</p>

                <h2>Un universo para ti</h2>

                <p>De tu Suricatin, con muchísimo amor</p>

            </div>

            <div class="universo-grid"></div>

        `;

        const modulos = [

            {
                icono: "🌌",
                titulo: "Nuestro cielo",
                texto: "24 razones por las que te amo",
                abrir: abrirCielo
            },

            {
                icono: "💋",
                titulo: "Máquina de besitos",
                texto: "Besitos virtuales ilimitados",
                abrir: abrirMaquina
            },

            {
                icono: "🌷",
                titulo: "Nuestro jardín",
                texto: "Cultivemos 24 flores",
                abrir: abrirJardin
            },

            {
                icono: "💌",
                titulo: "Cartas para cuando...",
                texto: "Un mensaje para cada momento",
                abrir: abrirCartas
            },

            {
                icono: "🎬",
                titulo: "Nuestra película de Navidad",
                texto: "Una experiencia especial del 24 de diciembre",
                abrir: abrirPelicula,
                pelicula: true
            }

        ];

        const grid = seccion.querySelector(
            ".universo-grid"
        );

        modulos.forEach(modulo => {

            const boton = document.createElement("button");

            boton.type = "button";

            boton.className = "universo-card"
                + (modulo.pelicula
                    ? " universo-pelicula"
                    : "");

            boton.innerHTML = `

                <span>${modulo.icono}</span>

                <strong>${modulo.titulo}</strong>

                <small>${modulo.texto}</small>

            `;

            boton.onclick = modulo.abrir;

            grid.appendChild(boton);
        });

        document.querySelector("footer")
            .before(seccion);
    }

    instalarUniverso();

    console.log(
        "Hasta el 24 - Universo del amor instalado."
    );

})();
