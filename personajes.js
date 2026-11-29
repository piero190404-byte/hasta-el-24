
(() => {

    "use strict";

    /* ==========================================
       HASTA EL 24 - VERSION 6.1
       SURICATIN & TAMALITO
       COLECCION ORIGINAL DE ILUSTRACIONES
    ========================================== */

    const PREVIEW =
        new URLSearchParams(location.search)
            .get("preview") === "1";

    /* ==========================================
       ARCHIVOS ORIGINALES
    ========================================== */

    const IMAGENES = {


const IMAGENES = {

    portada:
        "stickers/PORTADA.png",

    pareja:
        "stickers/PAREJA.png",

    regalos:
        "stickers/Regalos navideños bajo el árbol-1.png",

    abrazo:
        "stickers/Abrazo navideño entre amigos-2.png",

    besitos:
        "stickers/Abrazo navideño entre amigos-2.png",

    navidad:
        "stickers/Suricata y tamalito celebran la Navidad-4.png",

    dormir:
        "stickers/Sueños navideños junto a la ventana-5.png",

    arbol:
        "stickers/Suricatin y Tamalito junto al árbol de Navidad-6.png",

    juntos:
        "stickers/Navidad acogedora junto al árbol-3.png"

};


    /* ==========================================
       COLECCION DE RECUERDOS
    ========================================== */

    const COLECCION = [

        {
            dia: 1,
            titulo: "Nuestra pequeña Navidad",
            archivo: IMAGENES.portada,
            icono: "🎄",
            mensaje: "Aquí comienza nuestra aventura navideña, mi Tamalito."
        },

        {
            dia: 3,
            titulo: "Siempre juntitos",
            archivo: IMAGENES.pareja,
            icono: "❤️",
            mensaje: "Mi lugar favorito siempre será a tu ladito."
        },

        {
            dia: 6,
            titulo: "Regalitos de amor",
            archivo: IMAGENES.regalos,
            icono: "🎁",
            mensaje: "El mejor regalo de esta Navidad es compartirla contigo."
        },

        {
            dia: 8,
            titulo: "Dulces sueños",
            archivo: IMAGENES.dormir,
            icono: "🌙",
            mensaje: "Que nunca nos falten los abrazos antes de dormir."
        },

        {
            dia: 12,
            titulo: "Nuestro arbolito",
            archivo: IMAGENES.arbol,
            icono: "🎄",
            mensaje: "Cada adorno guarda un pequeño recuerdo de nuestro amor."
        },

        {
            dia: 14,
            titulo: "Un abrazo infinito",
            archivo: IMAGENES.abrazo,
            icono: "🫂",
            mensaje: "Un mes más creando nuestra pequeña historia. Feliz vida juntos, mi amor."
        },

        {
            dia: 17,
            titulo: "Muchos besitos",
            archivo: IMAGENES.besitos,
            icono: "😘",
            mensaje: "Tu Suricatin tiene besitos ilimitados para ti."
        },

        {
            dia: 24,
            titulo: "Nuestra Nochebuena",
            archivo: IMAGENES.navidad,
            icono: "⭐",
            mensaje: "24 días, 24 sorpresas y una historia que continúa. Feliz Navidad, mi Tamalito preciado."
        }

    ];

    const FRASES = [

        "¡Hola, mi Tamalito precioso! ❤️",
        "Tu Suricatin te manda muchos besitos.",
        "¡Qué bonito que estés aquí!",
        "¿Me regalas un abracito?",
        "¡Feliz vida juntos, mi amor!",
        "Siempre habrá un regalito para ti.",
        "¡Muak, muak, muak!",
        "Nuestra historia es mi favorita.",
        "Te amo de aquí hasta las estrellitas.",
        "Mi Tamalito, nunca olvides sonreír.",
        "Suricatin y Tamalito por siempre.",
        "Eres mi regalito favorito de Navidad."

    ];

    /* ==========================================
       ILUSTRACIONES PARA LOS 24 DIAS
    ========================================== */

    const ILUSTRACIONES_DIARIAS = {

        1: IMAGENES.portada,
        2: IMAGENES.abrazo,
        3: IMAGENES.pareja,
        4: IMAGENES.pareja,
        5: IMAGENES.pareja,
        6: IMAGENES.regalos,
        7: IMAGENES.pareja,
        8: IMAGENES.dormir,
        9: IMAGENES.pareja,
        10: IMAGENES.abrazo,
        11: IMAGENES.pareja,
        12: IMAGENES.arbol,
        13: IMAGENES.pareja,
        14: IMAGENES.abrazo,
        15: IMAGENES.pareja,
        16: IMAGENES.arbol,
        17: IMAGENES.besitos,
        18: IMAGENES.pareja,
        19: IMAGENES.abrazo,
        20: IMAGENES.pareja,
        21: IMAGENES.regalos,
        22: IMAGENES.arbol,
        23: IMAGENES.dormir,
        24: IMAGENES.navidad

    };

    /* ==========================================
       ESTILOS PREMIUM
    ========================================== */

    const estilos = document.createElement("style");

    estilos.textContent = `

        .personajes-portada {
            max-width: 1200px;
            margin: 45px auto 0;
            padding: 0 25px;
        }

        .personajes-marco {
            position: relative;
            overflow: hidden;
            border-radius: 24px;
            border: 3px solid #d9b66e;
            background: #f5e6d0;
            box-shadow: 0 15px 45px #0005;
        }

        .personajes-portada-imagen {
            position: relative;
            overflow: hidden;
            background: #f4dfbb;
        }

        .personajes-marco img {
            display: block;
            width: 100%;
            max-height: 540px;
            object-fit: contain;
            background: #f4dfbb;
            transition: transform .7s ease;
        }

        .personajes-marco:hover img {
            transform: scale(1.025);
        }

        .personajes-pie {
            text-align: center;
            padding: 18px 12px;
            background: #f5e6d0;
            color: #87271d;
            font-family: Georgia, serif;
            font-style: italic;
            font-size: 24px;
        }

        .personajes-saludo {
            text-align: center;
            margin-top: 20px;
            color: #f7e3bc;
            font-family: Georgia, serif;
            font-size: 22px;
            min-height: 32px;
        }

        .personajes-boton {
            border: 1px solid #d1ad65;
            padding: 13px 23px;
            border-radius: 30px;
            background: #a9261c;
            color: #fff0d4;
            cursor: pointer;
            font-family: inherit;
            font-weight: 600;
            margin: 12px 5px;
            transition: transform .25s;
            box-shadow: 0 5px 12px #0002;
        }

        .personajes-boton:hover {
            transform: translateY(-4px);
            background: #872018;
        }

        .personajes-acciones {
            text-align: center;
            margin-top: 10px;
        }

        .album-seccion {
            max-width: 1200px;
            padding: 30px 20px;
            margin: 30px auto 45px;
        }

        .album-encabezado {
            text-align: center;
            margin-bottom: 30px;
        }

        .album-titulo {
            font-family: Georgia, serif;
            font-size: clamp(32px, 5vw, 48px);
            color: #f5e6d0;
            margin: 10px 0;
        }

        .album-subtitulo {
            color: #dfc17c;
            font-size: 13px;
            letter-spacing: 1px;
        }

        .album-progreso {
            width: 100%;
            max-width: 380px;
            height: 8px;
            margin: 15px auto;
            border-radius: 20px;
            background: #ffffff22;
            overflow: hidden;
        }

        .album-progreso-interior {
            height: 100%;
            width: 0;
            border-radius: 20px;
            background: linear-gradient(
                90deg,
                #b88a37,
                #f6db92
            );
            transition: width .5s;
        }

        .album-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 17px;
            margin-top: 25px;
        }

        .album-tarjeta {
            position: relative;
            background: #f5e6d0;
            border: 2px solid #c6a368;
            border-radius: 16px;
            overflow: hidden;
            padding: 8px;
            cursor: pointer;
            color: #78261d;
            text-align: center;
            font-family: inherit;
            transition: transform .3s;
            box-shadow: 0 6px 15px #0003;
        }

        .album-tarjeta:hover {
            transform: translateY(-5px) rotate(-1deg);
        }

        .album-imagen {
            aspect-ratio: 1.4;
            border-radius: 10px;
            background: #e4d1b1;
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 45px;
        }

        .album-imagen img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .album-tarjeta.bloqueada .album-imagen {
            background: repeating-linear-gradient(
                45deg,
                #d7c5a8 0 12px,
                #e6d5b9 12px 24px
            );
            font-size: 36px;
        }

        .album-tarjeta strong {
            display: block;
            margin: 13px 0 7px;
            font-family: Georgia, serif;
            font-size: 18px;
        }

        .album-tarjeta small {
            display: block;
            margin-bottom: 10px;
            font-size: 11px;
        }

        .album-tarjeta.especial-album {
            border-color: #e6c26c;
            background: #f1d99d;
        }

        .personajes-ilustracion {
            display: block;
            width: 100%;
            max-height: 310px;
            object-fit: contain;
            border-radius: 14px;
            border: 3px solid #d4b477;
            margin: 12px auto;
            box-shadow: 0 5px 15px #0002;
        }

        .personajes-reaccion {
            animation: personaje-aparece .8s ease;
        }

        .personajes-brillo {
            position: absolute;
            font-size: 27px;
            color: #ffe8a3;
            pointer-events: none;
            text-shadow: 0 0 15px #fff3ba;
            animation: personaje-brillar 2s infinite alternate;
        }

        .personajes-fallback {
            padding: 35px;
            color: #8b2b20;
            font-family: Georgia, serif;
            font-size: 20px;
        }

        @keyframes personaje-aparece {

            from {
                opacity: 0;
                transform: scale(.92) translateY(10px);
            }

            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }

        }

        @keyframes personaje-brillar {

            from {
                opacity: .3;
                transform: scale(.8);
            }

            to {
                opacity: 1;
                transform: scale(1.15);
            }

        }

        @media (max-width: 700px) {

            .album-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
            }

            .personajes-portada {
                padding: 0 12px;
                margin-top: 30px;
            }

            .personajes-pie {
                font-size: 18px;
            }

            .personajes-saludo {
                font-size: 18px;
            }

            .album-tarjeta strong {
                font-size: 15px;
            }

            .personajes-boton {
                font-size: 12px;
                padding: 12px 15px;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .personajes-reaccion,
            .personajes-brillo {
                animation: none;
            }

        }

    `;

    document.head.appendChild(estilos);

    /* ==========================================
       FUNCIONES GENERALES
    ========================================== */

    function celebrar(cantidad = 25) {

        if (typeof lanzarCorazones === "function") {

            lanzarCorazones(cantidad);

        }

    }

    function disponible(dia) {

        return PREVIEW || estaAbierto(dia);

    }

    /* ==========================================
       CARGAR IMAGENES CON ESPACIOS Y TILDES
    ========================================== */

    function cargarImagen(
        archivo,
        contenedor,
        descripcion,
        clase = ""
    ) {

        const imagen = new Image();

        imagen.alt = descripcion;

        imagen.className = clase;

        imagen.decoding = "async";

        imagen.onload = () => {

            if (!contenedor.isConnected) return;

            contenedor.replaceChildren(imagen);

        };

        imagen.onerror = () => {

            console.warn(
                "No se encontró la imagen:",
                archivo
            );

            if (
                archivo !== IMAGENES.pareja &&
                archivo !== IMAGENES.portada
            ) {

                cargarImagen(
                    IMAGENES.pareja,
                    contenedor,
                    descripcion,
                    clase
                );

            }

        };

        imagen.src = archivo
            .split("/")
            .map(parte => encodeURIComponent(parte))
            .join("/");

    }

    /* ==========================================
       PORTADA PRINCIPAL
    ========================================== */

    function instalarPortada() {

        const portada = document.createElement("section");

        portada.className = "personajes-portada";

        portada.innerHTML = `

            <div class="personajes-marco">

                <div class="personajes-portada-imagen">

                    <div class="personajes-fallback">
                        ❤️ Suricatin & Tamalito ❤️
                    </div>

                </div>

                <span class="personajes-brillo"
                      style="top:7%;left:7%">
                    ✦
                </span>

                <span class="personajes-brillo"
                      style="top:12%;right:8%;animation-delay:.5s">
                    ✦
                </span>

                <span class="personajes-brillo"
                      style="bottom:20%;left:10%;animation-delay:1s">
                    ✧
                </span>

                <div class="personajes-pie">
                    Nuestra pequeña Navidad
                </div>

            </div>

            <div class="personajes-saludo">
                ¡Bienvenida, mi Tamalito precioso! ❤️
            </div>

            <div class="personajes-acciones">

                <button class="personajes-boton saludar">
                    Saludar a Suricatin ❤️
                </button>

                <button class="personajes-boton calendario-ir">
                    Abrir mi calendario 🎁
                </button>

            </div>

        `;

        document.querySelector("main")
            .before(portada);

        const espacio = portada.querySelector(
            ".personajes-portada-imagen"
        );

        cargarImagen(
            IMAGENES.portada,
            espacio,
            "Nuestra Navidad de Suricatin y Tamalito"
        );

        const saludo = portada.querySelector(
            ".personajes-saludo"
        );

        portada.querySelector(".saludar")
            .onclick = () => {

                const indice = Math.floor(
                    Math.random() * FRASES.length
                );

                saludo.textContent = FRASES[indice];

                celebrar(25);

            };

        portada.querySelector(".calendario-ir")
            .onclick = () => {

                document.getElementById("calendario")
                    .scrollIntoView({

                        behavior: "smooth",
                        block: "center"

                    });

            };

    }

    /* ==========================================
       VER RECUERDO COLECCIONABLE
    ========================================== */

    function abrirSticker(sticker) {

        if (!disponible(sticker.dia)) {

            mostrarModal(

                "🔒",

                `DÍA ${sticker.dia}`,

                "Un recuerdo por descubrir",

                `Este recuerdo se desbloqueará cuando abras tu regalo del día ${sticker.dia} de diciembre. ❤️`

            );

            return;

        }

        mostrarModal(

            sticker.icono,

            "NUESTRA COLECCIÓN NAVIDEÑA",

            sticker.titulo,

            sticker.mensaje

        );

        const multimedia = document.getElementById(
            "modalMultimedia"
        );

        const espacio = document.createElement("div");

        espacio.textContent = sticker.icono;

        multimedia.appendChild(espacio);

        cargarImagen(

            sticker.archivo,

            espacio,

            sticker.titulo,

            "personajes-ilustracion personajes-reaccion"

        );

        celebrar(20);

    }

    /* ==========================================
       ALBUM COLECCIONABLE
    ========================================== */

    let estadoAlbum = "";

    function actualizarAlbum() {

        const grid = document.getElementById(
            "albumPersonajes"
        );

        if (!grid) return;

        const estado = COLECCION.map(

            sticker => disponible(sticker.dia)

        ).join(",");

        if (estado === estadoAlbum) return;

        estadoAlbum = estado;

        grid.replaceChildren();

        let cantidad = 0;

        COLECCION.forEach(sticker => {

            const abierto = disponible(
                sticker.dia
            );

            if (abierto) cantidad++;

            const tarjeta =
                document.createElement("button");

            tarjeta.type = "button";

            tarjeta.className =
                "album-tarjeta"
                + (abierto ? "" : " bloqueada")
                + (sticker.dia === 24
                    ? " especial-album"
                    : "");

            tarjeta.innerHTML = `

                <div class="album-imagen">

                    ${abierto
                        ? sticker.icono
                        : "🔒"}

                </div>

                <strong>

                    ${abierto
                        ? sticker.titulo
                        : "Recuerdo secreto"}

                </strong>

                <small>

                    ${abierto ? "❤️" : "🔒"}

                    Día ${sticker.dia} de diciembre

                </small>

            `;

            grid.appendChild(tarjeta);

            if (abierto) {

                cargarImagen(

                    sticker.archivo,

                    tarjeta.querySelector(".album-imagen"),

                    sticker.titulo

                );

            }

            tarjeta.onclick = () => {

                abrirSticker(sticker);

            };

        });

        document.getElementById("albumProgreso")
            .textContent =
                `${cantidad} de ${COLECCION.length} recuerdos desbloqueados`;

        document.getElementById("albumBarra")
            .style.width =
                `${cantidad / COLECCION.length * 100}%`;

    }

    function instalarAlbum() {

        const seccion = document.createElement(
            "section"
        );

        seccion.className = "album-seccion";

        seccion.innerHTML = `

            <div class="album-encabezado">

                <p class="album-subtitulo">

                    NUESTRA COLECCIÓN ESPECIAL

                </p>

                <h2 class="album-titulo">

                    Nuestro álbum navideño

                </h2>

                <p class="album-subtitulo">

                    Los pequeños recuerdos de Suricatin y Tamalito

                </p>

                <div class="album-progreso">

                    <div
                        class="album-progreso-interior"
                        id="albumBarra">
                    </div>

                </div>

                <p class="album-subtitulo"
                   id="albumProgreso">
                </p>

            </div>

            <div class="album-grid"
                 id="albumPersonajes">
            </div>

        `;

        document.querySelector("footer")
            .before(seccion);

        actualizarAlbum();

        setInterval(actualizarAlbum, 1500);

    }

    /* ==========================================
       ILUSTRACIONES EN LOS 24 REGALOS
    ========================================== */

    const mostrarAnterior = window.mostrarModal;

    window.mostrarModal = function(

        icono,
        fecha,
        titulo,
        mensaje,
        regalo = {}

    ) {

        mostrarAnterior(

            icono,
            fecha,
            titulo,
            mensaje,
            regalo

        );

        const dia = Number(

            String(fecha).match(/\d+/)?.[0]

        );

        if (!dia) return;

        if (regalo !== REGALOS[dia]) return;

        if (!disponible(dia)) return;

        const archivo =
            ILUSTRACIONES_DIARIAS[dia]
            || IMAGENES.pareja;

        const multimedia = document.getElementById(
            "modalMultimedia"
        );

        const espacio = document.createElement("div");

        multimedia.prepend(espacio);

        cargarImagen(

            archivo,

            espacio,

            "Suricatin y Tamalito",

            "personajes-ilustracion personajes-reaccion"

        );

        actualizarAlbum();

    };

    /* ==========================================
       ACTUALIZAR ILUSTRACIONES DE OTROS MODULOS
    ========================================== */

    function actualizarPersonajes() {

        const mascota = document.querySelector(
            ".mascota-personaje"
        );

        if (
            mascota &&
            !mascota.dataset.personalizada
        ) {

            mascota.dataset.personalizada = "si";

            const imagen = new Image();

            imagen.src = IMAGENES.pareja;

            imagen.alt = "Suricatin y Tamalito";

            imagen.style.width = "220px";

            imagen.style.maxWidth = "100%";

            imagen.style.borderRadius = "15px";

            imagen.onload = () => {

                if (mascota.isConnected) {

                    mascota.replaceChildren(imagen);

                }

            };

        }

    }

    const observador = new MutationObserver(() => {

        actualizarPersonajes();

    });

    observador.observe(

        document.getElementById("modalMultimedia"),

        {

            childList: true,

            subtree: true

        }

    );

    /* ==========================================
       INICIAR VERSION 6.1
    ========================================== */

    instalarPortada();

    instalarAlbum();

    console.log(

        "Hasta el 24 - Colección original instalada correctamente."

    );

})();
