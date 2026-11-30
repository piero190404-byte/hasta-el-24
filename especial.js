
(() => {

    "use strict";

    /* ==========================================
       HASTA EL 24 - VERSION 8.0
       EDICION ESPECIAL DE NAVIDAD
    ========================================== */

    const PREVIEW =
        new URLSearchParams(location.search)
            .get("preview") === "1";

    /* ==========================================
       CONFIGURACION PERSONALIZABLE
    ========================================== */

    const CONFIG = {

        pareja: "stickers/PAREJA.png",

        portada: "stickers/PORTADA.png",

        regalos:
            "stickers/Regalos navideños bajo el árbol-1.png",

        abrazo:
            "stickers/Abrazo navideño entre amigos-2.png",

        arbol:
            "stickers/Navidad acogedora junto al árbol-3.png",

        besitos:
            "stickers/Suricata y tamalito celebran la Navidad-4.png",

        dormir:
            "stickers/Sueños navideños junto a la ventana-5.png",

        navidad:
            "stickers/Suricatin y Tamalito junto al árbol de Navidad-6.png",

        canciones: [

            {
                titulo: "Nuestra canción",
                artista: "Para mi Tamalito",
                archivo: "musica/cancion01.mp3",
                dedicatoria:
                    "Cada vez que escuches esta canción, acuérdate de tu Suricatin."
            },

            {
                titulo: "Un recuerdo bonito",
                artista: "Suricatin & Tamalito",
                archivo: "musica/cancion02.mp3",
                dedicatoria:
                    "Para recordar todos nuestros momentos especiales."
            },

            {
                titulo: "Nuestra Navidad",
                artista: "Con todo mi amor",
                archivo: "musica/cancion03.mp3",
                dedicatoria:
                    "Una canción para celebrar nuestra pequeña Navidad."
            }

        ],

        recuerdos: [

            {
                titulo: "El comienzo de nuestra historia",
                fecha: "14 de marzo de 2026",
                foto: "fotos/foto01.jpg",
                mensaje:
                    "El inicio de una aventura que quiero seguir viviendo contigo."
            },

            {
                titulo: "Nuestros momentos",
                fecha: "Un día especial",
                foto: "fotos/foto02.jpg",
                mensaje:
                    "Cada pequeño momento contigo se convierte en un recuerdo bonito."
            },

            {
                titulo: "Nuestras aventuras",
                fecha: "Suricatin & Tamalito",
                foto: "fotos/foto03.jpg",
                mensaje:
                    "Todavía tenemos muchísimos lugares por conocer juntos."
            },

            {
                titulo: "Mi persona favorita",
                fecha: "Feliz vida juntos",
                foto: "fotos/foto04.jpg",
                mensaje:
                    "Gracias por compartir esta pequeña gran historia conmigo."
            },

            {
                titulo: "Un recuerdo inolvidable",
                fecha: "Nuestra historia",
                foto: "fotos/foto05.jpg",
                mensaje:
                    "Ojalá podamos seguir llenando nuestro álbum de recuerdos."
            },

            {
                titulo: "Nuestra pequeña Navidad",
                fecha: "Diciembre de 2026",
                foto: "fotos/foto06.jpg",
                mensaje:
                    "Una Navidad preparada especialmente para ti."
            }

        ]

    };

    function ruta(archivo) {

        return archivo.split("/")
            .map(encodeURIComponent)
            .join("/");

    }

    function imagen(archivo, clase = "") {

        const img = document.createElement("img");

        img.src = ruta(archivo);

        img.className = clase;

        img.alt = "Suricatin y Tamalito";

        img.onerror = () => {

            img.onerror = null;

            img.src = ruta(CONFIG.pareja);

        };

        return img;

    }

    function celebrar(cantidad = 30) {

        if (typeof lanzarCorazones === "function") {

            lanzarCorazones(cantidad);

        }

    }

    /* ==========================================
       ESTILOS
    ========================================== */

    const estilos = document.createElement("style");

    estilos.textContent = `

        .especial-seccion {
            max-width: 1200px;
            margin: 40px auto;
            padding: 25px 20px;
        }

        .especial-titulo {
            text-align: center;
            font-family: Georgia, serif;
            font-size: clamp(30px,5vw,48px);
            color: #f5e6d0;
            margin: 12px 0;
        }

        .especial-subtitulo {
            text-align: center;
            color: #e7c781;
            font-size: 12px;
            letter-spacing: 2px;
            margin-bottom: 25px;
        }

        .especial-grid {
            display: grid;
            grid-template-columns: repeat(2,1fr);
            gap: 18px;
        }

        .especial-card {
            padding: 25px 16px;
            background: #f5e6d0;
            color: #78291e;
            border: 2px solid #c9a35b;
            border-radius: 22px;
            text-align: center;
            box-shadow: 0 12px 25px #0003;
        }

        .especial-card h3 {
            font-family: Georgia,serif;
            font-size: 25px;
        }

        .especial-card img {
            width: 100%;
            max-height: 230px;
            object-fit: cover;
            border-radius: 13px;
        }

        .especial-boton {
            border: 1px solid #d6b675;
            border-radius: 30px;
            padding: 13px 22px;
            background: #aa291f;
            color: #fff2dc;
            font-family: inherit;
            font-weight: 600;
            cursor: pointer;
            margin: 8px 4px;
        }

        .especial-boton:hover {
            background: #82251c;
        }

        /* REPRODUCTOR MUSICAL */

        .musica-premium {
            background: #213821;
            color: #f5e6d0;
            border-radius: 18px;
            padding: 20px 15px;
            border: 2px solid #c9a35b;
        }

        .disco-musical {
            width: 175px;
            height: 175px;
            border-radius: 50%;
            background: repeating-radial-gradient(
                #18201a 0px,
                #18201a 5px,
                #2c332c 6px,
                #2c332c 8px
            );
            border: 5px solid #b28b42;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 10px auto 22px;
        }

        .disco-musical img {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            object-fit: cover;
            border: 3px solid #e1be73;
        }

        .disco-musical.girando {
            animation: disco-girar 12s linear infinite;
        }

        @keyframes disco-girar {
            to {
                transform: rotate(360deg);
            }
        }

        .musica-controles {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 14px;
            margin: 15px 0;
        }

        .musica-control {
            width: 43px;
            height: 43px;
            border-radius: 50%;
            background: #f3dfb8;
            color: #78291e;
            border: none;
            cursor: pointer;
            font-size: 20px;
        }

        .musica-control.play {
            width: 58px;
            height: 58px;
            background: #ae2a20;
            color: #fff5df;
        }

        .musica-progreso {
            width: 100%;
            accent-color: #dfbb69;
        }

        .musica-tiempo {
            display: flex;
            justify-content: space-between;
            font-size: 11px;
            margin-bottom: 10px;
        }

        .musica-lista {
            margin-top: 18px;
            text-align: left;
        }

        .musica-cancion {
            display: block;
            width: 100%;
            text-align: left;
            border: 1px solid #ffffff22;
            border-radius: 10px;
            margin: 7px 0;
            padding: 12px;
            background: #ffffff09;
            color: #f5e6d0;
            cursor: pointer;
            font-family: inherit;
        }

        .musica-cancion.activa {
            background: #b28b4244;
            border-color: #ddbd78;
        }

        /* ALBUM DE FOTOS */

        .recuerdos-grid {
            display: grid;
            grid-template-columns: repeat(2,1fr);
            gap: 14px;
        }

        .recuerdo-polaroid {
            padding: 8px 8px 17px;
            background: #fffaf0;
            border: 1px solid #dbc7a4;
            box-shadow: 0 5px 10px #0002;
            border-radius: 4px;
            cursor: pointer;
            color: #79291f;
            transform: rotate(-2deg);
            font-family: Georgia,serif;
        }

        .recuerdo-polaroid:nth-child(even) {
            transform: rotate(2deg);
        }

        .recuerdo-polaroid img {
            width: 100%;
            aspect-ratio: 1.2;
            object-fit: cover;
            border-radius: 3px;
        }

        .recuerdo-polaroid strong {
            display: block;
            margin: 10px 0 6px;
            font-size: 15px;
        }

        .recuerdo-polaroid small {
            font-size: 10px;
        }

        /* PERSONAJES ANIMADOS */

        .personajes-vivos {
            position: relative;
            overflow: hidden;
            border-radius: 16px;
            margin: 15px 0;
        }

        .personajes-vivos img {
            width: 100%;
            display: block;
            animation: personajes-respirar 4s
                ease-in-out infinite;
        }

        @keyframes personajes-respirar {
            0%,100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.035);
            }
        }

        .personaje-mensaje {
            background: #fff3da;
            color: #87281e;
            border: 1px solid #cbaa6b;
            border-radius: 15px;
            padding: 15px;
            margin: 15px 0;
            min-height: 70px;
            font-family: Georgia,serif;
            font-size: 18px;
        }

        /* GRAN FINAL CINEMATOGRAFICO */

        .nochebuena-premium {
            grid-column: 1/-1;
            background: radial-gradient(
                ellipse at top,
                #705426,
                #1c2e20
            );
            color: #f8e7ba;
            border: 2px solid #e2bf6d;
            padding: 30px 20px;
        }

        .nochebuena-premium img {
            max-width: 650px;
            max-height: 340px;
            object-fit: contain;
        }

        .cine-final {
            position: fixed;
            inset: 0;
            z-index: 9999;
            background: #101d14;
            color: #f5e6d0;
            overflow: auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 25px 20px;
            text-align: center;
        }

        .cine-contenido {
            width: 100%;
            max-width: 950px;
        }

        .cine-imagen {
            width: 100%;
            max-height: 48vh;
            object-fit: contain;
            border-radius: 18px;
            border: 2px solid #cba760;
            box-shadow: 0 0 50px #dfb95833;
            animation: cine-aparecer 1.3s ease;
        }

        .cine-titulo {
            font-family: Georgia,serif;
            font-size: clamp(28px,5vw,48px);
            color: #f0d08b;
            animation: cine-aparecer 1s ease;
            margin: 18px 0;
        }

        .cine-texto {
            max-width: 650px;
            margin: 15px auto;
            font-family: Georgia,serif;
            font-size: clamp(16px,3vw,22px);
            line-height: 1.8;
            white-space: pre-line;
        }

        .cine-cerrar {
            position: fixed;
            top: 16px;
            right: 18px;
            background: #ffffff15;
            color: white;
            border: 1px solid #ffffff44;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            cursor: pointer;
            font-size: 24px;
        }

        .cine-progreso {
            display: flex;
            justify-content: center;
            gap: 6px;
            margin: 18px 0;
        }

        .cine-progreso span {
            width: 23px;
            height: 4px;
            background: #ffffff30;
            border-radius: 5px;
        }

        .cine-progreso span.activo {
            background: #ebc877;
        }

        @keyframes cine-aparecer {
            from {
                opacity: 0;
                transform: translateY(15px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media(max-width:700px) {

            .especial-grid {
                grid-template-columns: 1fr;
            }

            .especial-card {
                padding: 18px 12px;
            }

            .cine-final {
                justify-content: flex-start;
                padding-top: 65px;
            }

        }

        @media(prefers-reduced-motion:reduce) {

            .disco-musical,
            .personajes-vivos img,
            .cine-imagen,
            .cine-titulo {
                animation: none !important;
            }

        }

    `;

    document.head.appendChild(estilos);

    /* ==========================================
       FUNCIONES PARA MOSTRAR MODULOS
    ========================================== */

    function abrirPanel(icono,titulo,mensaje) {

        mostrarModal(
            icono,
            "NUESTRA EDICIÓN ESPECIAL",
            titulo,
            mensaje
        );

        const panel = document.createElement("div");

        document.getElementById("modalMultimedia")
            .appendChild(panel);

        return panel;

    }

    /* ==========================================
       REPRODUCTOR MUSICAL
    ========================================== */

    let audio = new Audio();

    audio.volume = .35;

    let indiceCancion = 0;

    function abrirMusica() {

        const panel = abrirPanel(
            "🎵",
            "Nuestra música",
            "Canciones para recordar nuestra pequeña historia."
        );

        panel.innerHTML = `

            <div class="musica-premium">

                <div class="disco-musical"></div>

                <h3 class="musica-nombre"></h3>

                <p class="musica-artista"></p>

                <p class="musica-dedicatoria"></p>

                <input
                    class="musica-progreso"
                    type="range"
                    min="0"
                    max="100"
                    value="0"
                    aria-label="Progreso de la canción">

                <div class="musica-tiempo">
                    <span class="musica-actual">0:00</span>
                    <span class="musica-duracion">0:00</span>
                </div>

                <div class="musica-controles">

                    <button class="musica-control anterior">
                        ⏮
                    </button>

                    <button class="musica-control play">
                        ▶
                    </button>

                    <button class="musica-control siguiente">
                        ⏭
                    </button>

                </div>

                <label>
                    Volumen
                    <input class="musica-volumen"
                           type="range"
                           min="0"
                           max="1"
                           step=".05"
                           value=".35">
                </label>

                <p class="musica-estado"></p>

                <div class="musica-lista"></div>

            </div>

        `;

        const disco = panel.querySelector(".disco-musical");

        disco.appendChild(imagen(CONFIG.pareja));

        const play = panel.querySelector(".play");

        const progreso = panel.querySelector(
            ".musica-progreso"
        );

        const estado = panel.querySelector(
            ".musica-estado"
        );

        function formato(segundos) {

            if (!Number.isFinite(segundos)) {
                return "0:00";
            }

            return Math.floor(segundos / 60)
                + ":"
                + String(
                    Math.floor(segundos % 60)
                ).padStart(2,"0");

        }

        function actualizar() {

            const cancion =
                CONFIG.canciones[indiceCancion];

            panel.querySelector(".musica-nombre")
                .textContent = cancion.titulo;

            panel.querySelector(".musica-artista")
                .textContent = cancion.artista;

            panel.querySelector(".musica-dedicatoria")
                .textContent = cancion.dedicatoria;

            panel.querySelectorAll(".musica-cancion")
                .forEach((boton,i) => {

                    boton.classList.toggle(
                        "activa",
                        i === indiceCancion
                    );

                });

            play.textContent = audio.paused
                ? "▶"
                : "⏸";

            disco.classList.toggle(
                "girando",
                !audio.paused
            );

        }

        async function reproducir() {

            try {

                await audio.play();

                estado.textContent = "";

            } catch {

                estado.textContent =
                    "Esta canción todavía no ha sido subida a GitHub.";

            }

            actualizar();

        }

        function cargar(i, iniciar = true) {

            indiceCancion =
                (i + CONFIG.canciones.length)
                % CONFIG.canciones.length;

            audio.src = ruta(
                CONFIG.canciones[indiceCancion].archivo
            );

            progreso.value = 0;

            actualizar();

            if (iniciar) reproducir();

        }

        CONFIG.canciones.forEach((cancion,i) => {

            const boton = document.createElement("button");

            boton.className = "musica-cancion";

            boton.textContent =
                `${i + 1}. ${cancion.titulo}`;

            boton.onclick = () => cargar(i);

            panel.querySelector(".musica-lista")
                .appendChild(boton);

        });

        play.onclick = () => {

            if (audio.paused) {

                reproducir();

            } else {

                audio.pause();

                actualizar();

            }

        };

        panel.querySelector(".anterior")
            .onclick = () => cargar(indiceCancion - 1);

        panel.querySelector(".siguiente")
            .onclick = () => cargar(indiceCancion + 1);

        panel.querySelector(".musica-volumen")
            .oninput = e => {

                audio.volume = Number(e.target.value);

            };

        progreso.oninput = () => {

            if (Number.isFinite(audio.duration)) {

                audio.currentTime =
                    Number(progreso.value)
                    / 100 * audio.duration;

            }

        };

        audio.ontimeupdate = () => {

            panel.querySelector(".musica-actual")
                .textContent = formato(audio.currentTime);

            panel.querySelector(".musica-duracion")
                .textContent = formato(audio.duration);

            if (audio.duration > 0) {

                progreso.value =
                    audio.currentTime / audio.duration * 100;

            }

        };

        audio.onended = () => {

            if (panel.isConnected) {

                cargar(indiceCancion + 1);

            }

        };

        audio.onpause = actualizar;

        audio.onplay = actualizar;

        cargar(indiceCancion,false);

        const observador = new MutationObserver(() => {

            if (!panel.isConnected) {

                audio.pause();

                observador.disconnect();

            }

        });

        observador.observe(
            document.getElementById("modalMultimedia"),
            {
                childList: true
            }
        );

    }

    /* ==========================================
       ALBUM DE FOTOGRAFIAS
    ========================================== */

    function abrirRecuerdos() {

        const panel = abrirPanel(
            "📸",
            "Nuestro álbum de recuerdos",
            "Pequeños momentos que guardamos en el corazón."
        );

        function mostrarAlbum() {

            panel.innerHTML =
                '<div class="recuerdos-grid"></div>';

            const grid = panel.querySelector(
                ".recuerdos-grid"
            );

            CONFIG.recuerdos.forEach(recuerdo => {

                const tarjeta =
                    document.createElement("button");

                tarjeta.className = "recuerdo-polaroid";

                tarjeta.appendChild(
                    imagen(recuerdo.foto)
                );

                const titulo =
                    document.createElement("strong");

                titulo.textContent = recuerdo.titulo;

                const fecha =
                    document.createElement("small");

                fecha.textContent = recuerdo.fecha;

                tarjeta.append(titulo,fecha);

                tarjeta.onclick = () => {

                    panel.innerHTML = "";

                    panel.appendChild(
                        imagen(
                            recuerdo.foto,
                            "personajes-ilustracion"
                        )
                    );

                    const tituloDetalle =
                        document.createElement("h3");

                    tituloDetalle.textContent =
                        recuerdo.titulo;

                    const mensaje =
                        document.createElement("p");

                    mensaje.textContent =
                        recuerdo.mensaje;

                    const volver =
                        document.createElement("button");

                    volver.className = "especial-boton";

                    volver.textContent =
                        "Volver a nuestros recuerdos";

                    volver.onclick = mostrarAlbum;

                    panel.append(
                        tituloDetalle,
                        mensaje,
                        volver
                    );

                    celebrar(20);

                };

                grid.appendChild(tarjeta);

            });

        }

        mostrarAlbum();

    }

    /* ==========================================
       PERSONAJES INTERACTIVOS
    ========================================== */

    function abrirPersonajes() {

        const panel = abrirPanel(
            "❤️",
            "Suricatin y Tamalito",
            "Nuestros pequeños personajes llenos de amor."
        );

        panel.innerHTML = `

            <div class="personajes-vivos"></div>

            <div class="personaje-mensaje">
                ¿Qué hacemos hoy, mi Tamalito?
            </div>

            <button class="especial-boton abrazo">
                Abracito 🫂
            </button>

            <button class="especial-boton beso">
                Besito 😘
            </button>

            <button class="especial-boton regalo">
                Regalito 🎁
            </button>

            <button class="especial-boton dormir">
                Dormir juntitos 🌙
            </button>

        `;

        const escenario = panel.querySelector(
            ".personajes-vivos"
        );

        const mensaje = panel.querySelector(
            ".personaje-mensaje"
        );

        escenario.appendChild(imagen(CONFIG.pareja));

        function cambiar(archivo,texto) {

            escenario.replaceChildren(
                imagen(archivo)
            );

            mensaje.textContent = texto;

            celebrar(30);

        }

        panel.querySelector(".abrazo").onclick = () => {

            cambiar(
                CONFIG.abrazo,
                "¡Un abrazote de tu Suricatin! ❤️"
            );

        };

        panel.querySelector(".beso").onclick = () => {

            cambiar(
                CONFIG.besitos,
                "¡Muak, muak, muak! Besitos ilimitados."
            );

        };

        panel.querySelector(".regalo").onclick = () => {

            cambiar(
                CONFIG.regalos,
                "El mejor regalito de Navidad eres tú."
            );

        };

        panel.querySelector(".dormir").onclick = () => {

            cambiar(
                CONFIG.dormir,
                "Dulces sueños, mi Tamalito preciado."
            );

        };

    }

    /* ==========================================
       GRAN FINAL DE NOCHEBUENA
    ========================================== */

    function abrirGranFinal() {

        if (!PREVIEW && !estaAbierto(24)) {

            mostrarModal(
                "🔒",
                "24 DE DICIEMBRE",
                "Nuestro secreto de Navidad",
                "Abre tu regalo del día 24 para descubrir esta experiencia especial."
            );

            return;

        }

        cerrarModal();

        audio.pause();

        const escenas = [

            {
                foto: CONFIG.pareja,
                titulo: "Había una vez...",
                texto:
                    "Un pequeño Suricatin que encontró a su Tamalito y comenzó a escribir una historia muy especial."
            },

            {
                foto: CONFIG.abrazo,
                titulo: "Nuestro lugar favorito",
                texto:
                    "Entre abrazos, sonrisas y pequeños momentos, fuimos creando recuerdos que quiero guardar para siempre."
            },

            {
                foto: CONFIG.besitos,
                titulo: "Pequeñas muestras de amor",
                texto:
                    "Porque a veces un besito, un mensaje o un abrazo puede hacer que un día normal se convierta en uno maravilloso."
            },

            {
                foto: CONFIG.regalos,
                titulo: "24 días de sorpresas",
                texto:
                    "Preparé cada regalito pensando en ti, con la ilusión de regalarte una sonrisa cada día."
            },

            {
                foto: CONFIG.arbol,
                titulo: "Nuestra Navidad",
                texto:
                    "Nuestro arbolito, nuestras estrellas y nuestros recuerdos forman parte de esta pequeña aventura."
            },

            {
                foto: CONFIG.dormir,
                titulo: "Nuestros sueños",
                texto:
                    "Todavía tenemos muchísimas aventuras por vivir, lugares por descubrir y sueños por compartir."
            },

            {
                foto: CONFIG.navidad,
                titulo: "Feliz Navidad, mi amor",
                texto:
                    "Gracias por compartir tu vida conmigo.\n\nEspero que sigamos construyendo nuestra historia con mucho amor, respeto, paciencia y felicidad."
            },

            {
                foto: CONFIG.portada,
                titulo: "Feliz vida juntos",
                texto:
                    "24 días.\n24 sorpresas.\nUna pequeña gran historia de amor.\n\nTe amo, mi Tamalito preciado.\n\nCon todo mi corazón,\nTu Suricatin. ❤️"
            }

        ];

        let indice = 0;

        let automatico = null;

        let reproduciendo = false;

        const musica = new Audio(
            ruta("musica/final.mp3")
        );

        musica.loop = true;

        musica.volume = .4;

        const cine = document.createElement("section");

        cine.className = "cine-final";

        cine.innerHTML = `

            <button class="cine-cerrar"
                    aria-label="Cerrar película">
                ×
            </button>

            <div class="cine-contenido"></div>

            <div>

                <button class="especial-boton cine-musica">
                    🎵 Música
                </button>

                <button class="especial-boton cine-auto">
                    ▶ Reproducción automática
                </button>

            </div>

        `;

        document.body.appendChild(cine);

        document.body.style.overflow = "hidden";

        const contenido = cine.querySelector(
            ".cine-contenido"
        );

        function detenerAutomatico() {

            clearInterval(automatico);

            automatico = null;

            reproduciendo = false;

            cine.querySelector(".cine-auto")
                .textContent =
                    "▶ Reproducción automática";

        }

        function cerrar() {

            detenerAutomatico();

            musica.pause();

            cine.remove();

            document.body.style.overflow = "";

            document.removeEventListener(
                "keydown",
                cerrarEscape
            );

        }

        function cerrarEscape(e) {

            if (e.key === "Escape") cerrar();

        }

        function mostrarEscena() {

            const escena = escenas[indice];

            contenido.innerHTML = "";

            contenido.appendChild(
                imagen(escena.foto,"cine-imagen")
            );

            const titulo = document.createElement("h2");

            titulo.className = "cine-titulo";

            titulo.textContent = escena.titulo;

            const texto = document.createElement("p");

            texto.className = "cine-texto";

            texto.textContent = escena.texto;

            contenido.append(titulo,texto);

            const progreso =
                document.createElement("div");

            progreso.className = "cine-progreso";

            escenas.forEach((_,i) => {

                const punto =
                    document.createElement("span");

                if (i <= indice) {
                    punto.classList.add("activo");
                }

                progreso.appendChild(punto);

            });

            contenido.appendChild(progreso);

            const anterior =
                document.createElement("button");

            anterior.className = "especial-boton";

            anterior.textContent = "← Anterior";

            anterior.disabled = indice === 0;

            anterior.onclick = () => {

                if (indice > 0) {

                    indice--;

                    mostrarEscena();

                }

            };

            const siguiente =
                document.createElement("button");

            siguiente.className = "especial-boton";

            siguiente.textContent =
                indice === escenas.length - 1
                    ? "Feliz Navidad ❤️"
                    : "Continuar →";

            siguiente.onclick = avanzar;

            contenido.append(anterior,siguiente);

            if (indice === escenas.length - 1) {

                detenerAutomatico();

                celebrar(100);

            }

        }

        function avanzar() {

            if (indice < escenas.length - 1) {

                indice++;

                mostrarEscena();

            } else {

                cerrar();

            }

        }

        cine.querySelector(".cine-cerrar")
            .onclick = cerrar;

        cine.querySelector(".cine-musica")
            .onclick = async function() {

                if (musica.paused) {

                    try {

                        await musica.play();

                        this.textContent = "⏸ Música";

                    } catch {

                        this.textContent =
                            "Música pendiente";

                    }

                } else {

                    musica.pause();

                    this.textContent = "🎵 Música";

                }

            };

        cine.querySelector(".cine-auto")
            .onclick = function() {

                if (reproduciendo) {

                    detenerAutomatico();

                    return;

                }

                if (indice === escenas.length - 1) {

                    indice = 0;

                    mostrarEscena();

                }

                reproduciendo = true;

                this.textContent = "⏸ Pausar película";

                automatico = setInterval(
                    avanzar,
                    12000
                );

            };

        document.addEventListener(
            "keydown",
            cerrarEscape
        );

        mostrarEscena();

    }

    /* ==========================================
       MENU PRINCIPAL
    ========================================== */

    function instalarEspecial() {

        const seccion = document.createElement("section");

        seccion.className = "especial-seccion";

        seccion.innerHTML = `

            <p class="especial-subtitulo">
                LOS DETALLES MAS BONITOS
            </p>

            <h2 class="especial-titulo">
                Nuestra historia de amor
            </h2>

            <p class="especial-subtitulo">
                SURICATIN & TAMALITO
            </p>

            <div class="especial-grid"></div>

        `;

        const modulos = [

            {
                titulo: "Nuestra música",
                foto: CONFIG.besitos,
                texto: "Canciones dedicadas especialmente para ti.",
                boton: "Escuchar 🎵",
                abrir: abrirMusica
            },

            {
                titulo: "Nuestro álbum de fotos",
                foto: CONFIG.abrazo,
                texto: "Nuestros momentos más especiales.",
                boton: "Ver recuerdos 📸",
                abrir: abrirRecuerdos
            },

            {
                titulo: "Nuestros personajes",
                foto: CONFIG.pareja,
                texto: "Abracitos, besitos y aventuras.",
                boton: "Jugar con nosotros ❤️",
                abrir: abrirPersonajes
            },

            {
                titulo: "Nuestra pequeña historia",
                foto: CONFIG.dormir,
                texto: "Una colección de momentos para recordar.",
                boton: "Descubrir recuerdos",
                abrir: abrirRecuerdos
            },

            {
                titulo: "El gran final de Nochebuena",
                foto: CONFIG.navidad,
                texto: "Una película preparada con todo mi amor, exclusivamente para el día 24.",
                boton: "Descubrir nuestra Navidad ⭐",
                abrir: abrirGranFinal,
                especial: true
            }

        ];

        const grid = seccion.querySelector(
            ".especial-grid"
        );

        modulos.forEach(modulo => {

            const tarjeta = document.createElement("article");

            tarjeta.className = "especial-card"
                + (modulo.especial
                    ? " nochebuena-premium"
                    : "");

            tarjeta.appendChild(
                imagen(modulo.foto)
            );

            const titulo = document.createElement("h3");

            titulo.textContent = modulo.titulo;

            const texto = document.createElement("p");

            texto.textContent = modulo.texto;

            const boton = document.createElement("button");

            boton.className = "especial-boton";

            boton.textContent = modulo.boton;

            boton.onclick = modulo.abrir;

            tarjeta.append(titulo,texto,boton);

            grid.appendChild(tarjeta);

        });

        document.querySelector("footer")
            .before(seccion);

    }

    /* ==========================================
       CONECTAR GRAN FINAL AL REGALO 24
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

        if (regalo !== REGALOS[24]) return;

        if (!PREVIEW && !estaAbierto(24)) return;

        const boton = document.createElement("button");

        boton.className = "especial-boton";

        boton.textContent =
            "Ver nuestro gran final de Navidad 🎬";

        boton.onclick = abrirGranFinal;

        document.getElementById("modalMultimedia")
            .appendChild(boton);

    };

    instalarEspecial();

    console.log(
        "Hasta el 24 - Edición especial 8.0 instalada."
    );

})();
