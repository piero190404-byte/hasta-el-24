
(() => {

    "use strict";

    /* ==========================================
       HASTA EL 24 - VERSION 10.6
       LAS PEQUEÑAS COSAS QUE AMO DE NOSOTROS
    ========================================== */

    if (document.getElementById("rxEntrada")) return;

    const CLAVE = "tamalito-recuerdos-extra-favoritos";

    const RECUERDOS = [

        {
            id: 1,
            icono: "🥰",
            titulo: "Tu linda carita",
            archivo: "WhatsApp Image 2026-12-05 at 7.38.37 AM (1).jpeg",
            significado: "La belleza de los pequeños detalles.",
            mensaje: "Mi Tamalito preciado, podría mirar esa linda carita durante horas. Me encanta verte sonreír y recordar lo bonito que es tenerte en mi vida. Que nunca te falten razones para sonreír.",
            cancion: 0
        },

        {
            id: 2,
            icono: "👻",
            titulo: "Una selfie de terror que me enamora",
            archivo: "WhatsApp Image 2026-12-05 at 7.38.37 AM (2).jpeg",
            significado: "El amor también está en nuestras locuras.",
            mensaje: "Jajaja, mi Tamalito, hasta tus selfies de terror consiguen enamorarme. Me encanta que podamos compartir nuestras ocurrencias, hacer caritas raras y reírnos de cualquier cosita. Así, siendo nosotros mismos.",
            cancion: 1
        },

        {
            id: 3,
            icono: "💋",
            titulo: "Tus dulces besos",
            archivo: "WhatsApp Image 2026-12-05 at 7.38.37 AM (3).jpeg",
            significado: "La ternura que guardamos en cada besito.",
            mensaje: "Tus besitos tienen una forma muy bonita de hacerme feliz. Quisiera guardar cada uno en una cajita para recordarlos cuando te extrañe. Muak, muak, mi Tamalito preciado.",
            cancion: 0
        },

        {
            id: 4,
            icono: "☀️",
            titulo: "Tu sonrisa que brilla demasiado",
            archivo: "WhatsApp Image 2026-12-05 at 7.38.37 AM.jpeg",
            significado: "La alegría que ilumina nuestra historia.",
            mensaje: "Hay días en los que solamente necesito verte sonreír para recordar lo bonitas que pueden ser las pequeñas cosas. Tu sonrisa tiene un brillo especial que espero seguir disfrutando durante muchísimo tiempo.",
            cancion: 1
        },

        {
            id: 5,
            icono: "😍",
            titulo: "Mirando una cosita hermosa",
            archivo: "WhatsApp Image 2026-12-05 at 7.38.38 AM (2).jpeg",
            significado: "La admiración y el cariño que siento por ti.",
            mensaje: "A veces me quedo mirándote sin decir demasiado, simplemente disfrutando de tenerte cerquita. Qué bonita eres, mi Tamalito, y qué bonito es compartir estos momentos contigo.",
            cancion: 0
        },

        {
            id: 6,
            icono: "🌻",
            titulo: "Día de sol",
            archivo: "WhatsApp Image 2026-12-05 at 7.38.38 AM (3).jpeg",
            significado: "La felicidad de disfrutar juntos un día sencillo.",
            mensaje: "Un poquito de sol, un lugar bonito y mi Tamalito a mi ladito. No necesitamos demasiado para hacer que un día se convierta en un recuerdo especial. Quiero seguir coleccionando días así contigo.",
            cancion: 1
        },

        {
            id: 7,
            icono: "🚗",
            titulo: "¿Qué hacemos de viaje?",
            archivo: "WhatsApp Image 2026-12-05 at 7.38.38 AM (5).jpeg",
            significado: "Nuestras aventuras y ocurrencias.",
            mensaje: "No sé qué nuevas ocurrencias nos esperan en nuestros próximos viajes, pero sé que quiero seguir compartiendo caminos, conversaciones, risas y aventuras contigo. Suricatin y Tamalito todavía tienen mucho mundo por descubrir.",
            cancion: 1
        },

        {
            id: 8,
            icono: "🤝",
            titulo: "Nuestro compromiso",
            archivo: "WhatsApp Image 2026-12-05 at 7.38.39 AM.jpeg",
            significado: "Elegir construir nuestra historia juntos.",
            mensaje: "Nuestro compromiso significa seguir aprendiendo a cuidarnos, escucharnos y respetarnos. Quiero que nuestras manitos sigan encontrándose mientras construimos una historia bonita, con cariño, confianza y paciencia. Feliz vida juntos, mi amor.",
            cancion: 0
        },

        {
            id: 9,
            icono: "🏆",
            titulo: "Nuestro premio",
            archivo: "WhatsApp Image 2026-12-05 at 7.38.40 AM.jpeg",
            significado: "Celebrar nuestros esfuerzos y logros.",
            mensaje: "Me gusta que podamos compartir nuestros logros y alegrarnos por las cosas bonitas que conseguimos. Espero que este sea uno de muchos recuerdos en los que podamos celebrar nuestros esfuerzos y sentirnos orgullosos de lo que vamos construyendo.",
            cancion: 1
        }

    ];

    const CANCIONES = [

        {
            nombre: "Eres Tú",
            artista: "Matisse & Reik",
            archivo: "musica/cancion01.mp3"
        },

        {
            nombre: "Contigo Me Siento Bien",
            artista: "Alek Pérez",
            archivo: "musica/cancion02.mp3"
        }

    ];

    /* ==========================================
       ALMACENAMIENTO DE FAVORITOS
    ========================================== */

    let favoritos = [];

    try {

        const datos = JSON.parse(
            localStorage.getItem(CLAVE) || "[]"
        );

        if (Array.isArray(datos)) {

            favoritos = datos;

        }

    } catch {}

    function guardarFavorito(id) {

        if (favoritos.includes(id)) {

            favoritos = favoritos.filter(
                x => x !== id
            );

        } else {

            favoritos.push(id);

        }

        try {

            localStorage.setItem(
                CLAVE,
                JSON.stringify(favoritos)
            );

            return true;

        } catch {

            return false;

        }

    }

    function ruta(archivo) {

        return archivo.split("/")
            .map(encodeURIComponent)
            .join("/");

    }

    /* ==========================================
       ESTILOS
    ========================================== */

    const css = document.createElement("style");

    css.textContent = `

        .rx-entrada {
            max-width:1100px;
            margin:25px auto;
            padding:28px 20px;
            border:2px solid #c6a35e;
            border-radius:24px;
            background:linear-gradient(
                135deg,#38533a,#203326
            );
            color:#f6e7cc;
            text-align:center;
        }

        .rx-entrada h2 {
            color:#efd296;
            font-family:Georgia,serif;
            font-size:clamp(26px,5vw,42px);
        }

        .rx-btn {
            border:1px solid #d0ad67;
            border-radius:25px;
            background:#a72e24;
            color:#fff4dc;
            font-family:inherit;
            font-weight:600;
            padding:12px 20px;
            margin:5px;
            cursor:pointer;
        }

        .rx-btn:disabled {
            opacity:.45;
            cursor:default;
        }

        .rx-app {
            position:fixed;
            inset:0;
            z-index:48000;
            background:#253c2c;
            color:#f5e7cb;
            overflow:auto;
            font-family:Georgia,serif;
        }

        .rx-app * {
            box-sizing:border-box;
        }

        .rx-header {
            position:sticky;
            top:0;
            z-index:5;
            background:#1e3528;
            border-bottom:1px solid #b99a59;
            display:flex;
            align-items:center;
            justify-content:space-between;
            gap:10px;
            padding:15px;
        }

        .rx-header h2 {
            color:#f1d39a;
            font-size:20px;
            margin:0;
        }

        .rx-cerrar {
            width:40px;
            height:40px;
            border:1px solid #d5bb84;
            border-radius:50%;
            background:transparent;
            color:white;
            font-size:25px;
            cursor:pointer;
            flex-shrink:0;
        }

        .rx-main {
            max-width:1150px;
            margin:auto;
            padding:25px 18px 60px;
        }

        .rx-hero {
            text-align:center;
            padding:15px;
        }

        .rx-hero h1 {
            color:#f2d59d;
            font-size:clamp(29px,6vw,49px);
            margin:15px 0;
        }

        .rx-grid {
            display:grid;
            grid-template-columns:repeat(3,1fr);
            gap:18px;
            margin-top:25px;
        }

        .rx-foto {
            position:relative;
            padding:9px 9px 17px;
            background:#fff7e6;
            border:2px solid #d1b37b;
            color:#833124;
            text-align:center;
            border-radius:8px;
            cursor:pointer;
            font-family:inherit;
            box-shadow:0 8px 20px #0003;
            overflow:hidden;
        }

        .rx-foto img {
            width:100%;
            height:260px;
            display:block;
            object-fit:cover;
            border-radius:4px;
        }

        .rx-foto h3 {
            font-size:17px;
            line-height:1.4;
            margin:12px 0 5px;
        }

        .rx-corazon {
            position:absolute;
            right:16px;
            top:15px;
            color:#d83b42;
            font-size:25px;
            text-shadow:0 1px 3px white;
        }

        .rx-detalle {
            max-width:770px;
            margin:auto;
            background:#f9ecd4;
            color:#7c3426;
            border:2px solid #c9a45e;
            border-radius:22px;
            padding:24px;
            text-align:center;
            box-shadow:0 8px 25px #0004;
        }

        .rx-detalle h1 {
            font-size:clamp(25px,5vw,40px);
            line-height:1.35;
        }

        .rx-marco {
            padding:10px;
            background:#fffaf0;
            border:1px solid #dac8a4;
            margin:18px 0;
            border-radius:5px;
        }

        .rx-marco img {
            width:100%;
            max-height:70vh;
            object-fit:contain;
            display:block;
            cursor:zoom-in;
        }

        .rx-significado {
            padding:18px;
            background:#ead8b4;
            border:1px dashed #b5975b;
            border-radius:13px;
            margin:18px 0;
        }

        .rx-mensaje {
            font-size:18px;
            line-height:1.9;
        }

        .rx-firma {
            font-style:italic;
            color:#ad3228;
            font-size:19px;
            margin:22px 0;
        }

        .rx-musica {
            background:#264431;
            color:#f3e4c8;
            border:1px solid #c3a264;
            border-radius:16px;
            padding:20px 12px;
            margin:20px 0;
        }

        .rx-error {
            min-height:170px;
            padding:20px;
            display:flex;
            align-items:center;
            justify-content:center;
            background:#e5d7bb;
            color:#876b45;
            font-size:13px;
            overflow-wrap:anywhere;
        }

        .rx-aparecer {
            animation:rxEntrada .6s ease;
        }

        @keyframes rxEntrada {

            from {
                opacity:0;
                transform:translateY(10px);
            }

            to {
                opacity:1;
                transform:translateY(0);
            }

        }

        @media(max-width:700px) {

            .rx-grid {
                grid-template-columns:repeat(2,1fr);
                gap:10px;
            }

            .rx-main {
                padding:15px 10px 40px;
            }

            .rx-foto {
                padding:6px 6px 12px;
            }

            .rx-foto img {
                height:195px;
            }

            .rx-foto h3 {
                font-size:14px;
            }

            .rx-detalle {
                padding:15px;
            }

            .rx-mensaje {
                font-size:16px;
            }

            .rx-entrada {
                margin:20px 10px;
            }
        }

        @media(prefers-reduced-motion:reduce) {

            .rx-aparecer {
                animation:none;
            }

        }

    `;

    document.head.appendChild(css);

    /* ==========================================
       VARIABLES
    ========================================== */

    let app = null;

    let contenido = null;

    let seleccionado = 0;

    let filtroFavoritos = false;

    let anteriorOverflow = "";

    let focoAnterior = null;

    let pelicula = null;

    const audio = new Audio();

    audio.volume = .4;

    audio.loop = true;

    let pistaActual = -1;

    /* ==========================================
       FOTOGRAFIAS
    ========================================== */

    function crearImagen(recuerdo) {

        const img = document.createElement("img");

        img.alt = recuerdo.titulo;

        img.loading = "lazy";

        img.onerror = () => {

            const error = document.createElement("div");

            error.className = "rx-error";

            error.textContent =
                "📷 Fotografía pendiente: "
                + recuerdo.archivo;

            img.replaceWith(error);

        };

        img.src = ruta(recuerdo.archivo);

        return img;

    }

    /* ==========================================
       MUSICA
    ========================================== */

    async function reproducir(indice) {

        const pista = CANCIONES[indice];

        if (!pista) return;

        try {

            if (pistaActual !== indice) {

                audio.pause();

                audio.src = ruta(pista.archivo);

                pistaActual = indice;

            }

            await audio.play();

            if (app) {

                const estado =
                    app.querySelector("#rxEstado");

                if (estado) {

                    estado.textContent =
                        "♫ " + pista.nombre;

                }

            }

        } catch {

            if (app) {

                const estado =
                    app.querySelector("#rxEstado");

                if (estado) {

                    estado.textContent =
                        "No se pudo reproducir la canción.";

                }

            }

        }

    }

    function pausar() {

        audio.pause();

        const estado =
            app?.querySelector("#rxEstado");

        if (estado) {

            estado.textContent = "Música pausada";

        }

    }

    /* ==========================================
       GALERIA PRINCIPAL
    ========================================== */

    function mostrarGaleria() {

        detenerPelicula();

        pausar();

        const lista = filtroFavoritos

            ? RECUERDOS.filter(
                r => favoritos.includes(r.id)
            )

            : RECUERDOS;

        contenido.innerHTML = `

            <div class="rx-hero">

                <small>
                    NUESTRA COLECCION PERSONAL
                </small>

                <h1>
                    Las pequeñas cosas que amo de nosotros
                </h1>

                <p>

                    Nueve momentos que quiero
                    guardar para siempre.

                </p>

                <button class="rx-btn" id="rxTodos">

                    📸 Todos

                </button>

                <button class="rx-btn" id="rxFavoritos">

                    ❤️ Favoritos

                </button>

                <button class="rx-btn" id="rxPelicula">

                    🎬 Nuestra película

                </button>

                <p>

                    ${lista.length} fotografías

                </p>

            </div>

            <div class="rx-grid"></div>

        `;

        contenido.querySelector("#rxTodos")
            .onclick = () => {

                filtroFavoritos = false;

                mostrarGaleria();

            };

        contenido.querySelector("#rxFavoritos")
            .onclick = () => {

                filtroFavoritos = true;

                mostrarGaleria();

            };

        contenido.querySelector("#rxPelicula")
            .onclick = () => iniciarPelicula(0);

        const grid =
            contenido.querySelector(".rx-grid");

        if (!lista.length) {

            grid.textContent =
                "Todavía no tienes recuerdos favoritos.";

        }

        lista.forEach(recuerdo => {

            const tarjeta =
                document.createElement("button");

            tarjeta.className = "rx-foto";

            tarjeta.appendChild(
                crearImagen(recuerdo)
            );

            const titulo =
                document.createElement("h3");

            titulo.textContent =
                recuerdo.titulo;

            tarjeta.appendChild(titulo);

            if (favoritos.includes(recuerdo.id)) {

                const corazon =
                    document.createElement("span");

                corazon.className = "rx-corazon";

                corazon.textContent = "♥";

                tarjeta.appendChild(corazon);

            }

            tarjeta.onclick = () => {

                mostrarRecuerdo(
                    RECUERDOS.indexOf(recuerdo)
                );

            };

            grid.appendChild(tarjeta);

        });

        app.scrollTop = 0;

    }

    /* ==========================================
       DETALLE DE CADA RECUERDO
    ========================================== */

    function mostrarRecuerdo(indice) {

        const recuerdo = RECUERDOS[indice];

        if (!recuerdo) return;

        seleccionado = indice;

        if (pistaActual !== recuerdo.cancion) {

            pausar();

        }

        const pista =
            CANCIONES[recuerdo.cancion];

        contenido.innerHTML = `

            <article class="rx-detalle rx-aparecer">

                <small>

                    RECUERDO ${recuerdo.id}
                    DE ${RECUERDOS.length}

                </small>

                <div style="
                    font-size:40px;
                    margin-top:15px">

                    ${recuerdo.icono}

                </div>

                <h1>${recuerdo.titulo}</h1>

                <div class="rx-marco"></div>

                <div class="rx-significado">

                    <h3>

                        Lo que significa para nosotros

                    </h3>

                    <p>
                        ${recuerdo.significado}
                    </p>

                </div>

                <p class="rx-mensaje">

                    ${recuerdo.mensaje}

                </p>

                <p class="rx-firma">

                    Con muchísimo amor,
                    tu Suricatin. ❤️

                </p>

                <div class="rx-musica">

                    <div style="font-size:35px">
                        💿
                    </div>

                    <h3>${pista.nombre}</h3>

                    <p>${pista.artista}</p>

                    <button class="rx-btn" id="rxPlay">

                        ▶ Escuchar canción

                    </button>

                    <button class="rx-btn" id="rxPause">

                        ⏸ Pausar

                    </button>

                    <p id="rxEstado" aria-live="polite">

                        Una canción para recordar.

                    </p>

                </div>

                <button class="rx-btn" id="rxFav">

                    ${favoritos.includes(recuerdo.id)
                        ? "♥ Quitar de favoritos"
                        : "♡ Guardar en favoritos"}

                </button>

                <button class="rx-btn" id="rxZoom">

                    🔍 Ampliar foto

                </button>

                <p id="rxAviso" aria-live="polite"></p>

                <div>

                    <button class="rx-btn"
                        id="rxAnterior"
                        ${indice === 0 ? "disabled" : ""}>

                        ← Anterior

                    </button>

                    <button class="rx-btn"
                        id="rxVolver">

                        📖 Galería

                    </button>

                    <button class="rx-btn"
                        id="rxSiguiente"
                        ${indice === RECUERDOS.length-1
                            ? "disabled"
                            : ""}>

                        Siguiente →

                    </button>

                </div>

                <button class="rx-btn" id="rxAuto">

                    ${pelicula
                        ? "⏸ Detener película"
                        : "▶ Presentación automática"}

                </button>

            </article>

        `;

        const foto = crearImagen(recuerdo);

        foto.onclick = () =>
            ampliar(recuerdo);

        contenido.querySelector(".rx-marco")
            .appendChild(foto);

        contenido.querySelector("#rxPlay")
            .onclick = () =>
                reproducir(recuerdo.cancion);

        contenido.querySelector("#rxPause")
            .onclick = pausar;

        contenido.querySelector("#rxFav")
            .onclick = function() {

                const guardado =
                    guardarFavorito(recuerdo.id);

                this.textContent =
                    favoritos.includes(recuerdo.id)

                    ? "♥ Quitar de favoritos"

                    : "♡ Guardar en favoritos";

                contenido.querySelector("#rxAviso")
                    .textContent = guardado

                    ? "Recuerdo actualizado. ❤️"

                    : "No se pudo guardar la preferencia.";

            };

        contenido.querySelector("#rxZoom")
            .onclick = () =>
                ampliar(recuerdo);

        contenido.querySelector("#rxVolver")
            .onclick = mostrarGaleria;

        contenido.querySelector("#rxAnterior")
            .onclick = () => {

                if (indice > 0) {

                    mostrarRecuerdo(indice - 1);

                }

            };

        contenido.querySelector("#rxSiguiente")
            .onclick = () => {

                if (indice < RECUERDOS.length - 1) {

                    mostrarRecuerdo(indice + 1);

                }

            };

        contenido.querySelector("#rxAuto")
            .onclick = () => {

                if (pelicula) {

                    detenerPelicula();

                    pausar();

                } else {

                    iniciarPelicula(indice);

                }

            };

        app.scrollTop = 0;

    }

    /* ==========================================
       AMPLIAR FOTOGRAFIA
    ========================================== */

    function ampliar(recuerdo) {

        detenerPelicula();

        const visor = document.createElement("dialog");

        visor.style.cssText = `
            position:fixed;
            inset:0;
            width:100%;
            height:100%;
            max-width:100%;
            max-height:100%;
            margin:0;
            padding:20px;
            border:0;
            background:#101d15;
            color:#fff4dd;
            text-align:center;
        `;

        const boton =
            document.createElement("button");

        boton.className = "rx-btn";

        boton.textContent = "× Cerrar fotografía";

        boton.onclick = () => visor.close();

        const img = crearImagen(recuerdo);

        img.style.cssText = `
            display:block;
            margin:15px auto;
            max-width:100%;
            max-height:80vh;
            object-fit:contain;
        `;

        visor.append(boton,img);

        document.body.appendChild(visor);

        visor.addEventListener("close", () => {

            visor.remove();

        });

        visor.addEventListener("keydown", e => {

            e.stopPropagation();

        });

        visor.showModal();

    }

    /* ==========================================
       PRESENTACION AUTOMATICA
    ========================================== */

    function detenerPelicula() {

        clearInterval(pelicula);

        pelicula = null;

        const boton =
            app?.querySelector("#rxAuto");

        if (boton) {

            boton.textContent =
                "▶ Presentación automática";

        }

    }

    function iniciarPelicula(indice) {

        detenerPelicula();

        pelicula = setInterval(() => {

            if (
                seleccionado >= RECUERDOS.length - 1
            ) {

                detenerPelicula();

                pausar();

                return;

            }

            mostrarRecuerdo(seleccionado + 1);

            reproducir(
                RECUERDOS[seleccionado].cancion
            );

        }, 20000);

        mostrarRecuerdo(indice);

        reproducir(
            RECUERDOS[indice].cancion
        );

    }

    /* ==========================================
       ABRIR Y CERRAR ALBUM
    ========================================== */

    function abrirAlbum() {

        if (app) return;

        focoAnterior = document.activeElement;

        app = document.createElement("section");

        app.className = "rx-app";

        app.setAttribute("role","dialog");

        app.setAttribute("aria-modal","true");

        app.setAttribute(
            "aria-label",
            "Nuestros recuerdos adicionales"
        );

        app.innerHTML = `

            <header class="rx-header">

                <div>

                    <h2>Nuestros pequeños momentos</h2>

                    <small>

                        SURICATIN &amp; TAMALITO

                    </small>

                </div>

                <button class="rx-cerrar"
                    aria-label="Cerrar álbum">

                    ×

                </button>

            </header>

            <main class="rx-main"></main>

        `;

        anteriorOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        document.body.appendChild(app);

        contenido =
            app.querySelector(".rx-main");

        app.querySelector(".rx-cerrar")
            .onclick = cerrarAlbum;

        document.addEventListener(
            "keydown",
            escape
        );

        filtroFavoritos = false;

        mostrarGaleria();

        app.querySelector(".rx-cerrar").focus();

    }

    function cerrarAlbum() {

        detenerPelicula();

        pausar();

        if (!app) return;

        app.remove();

        app = null;

        contenido = null;

        document.body.style.overflow =
            anteriorOverflow;

        document.removeEventListener(
            "keydown",
            escape
        );

        focoAnterior?.focus();

    }

    function escape(evento) {

        if (evento.key === "Escape") {

            cerrarAlbum();

        }

    }

    /* ==========================================
       INSTALAR ACCESO AL NUEVO ALBUM
    ========================================== */

    function instalar() {

        const entrada =
            document.createElement("section");

        entrada.id = "rxEntrada";

        entrada.className = "rx-entrada";

        entrada.innerHTML = `

            <small>
                NUEVE MOMENTOS ESPECIALES
            </small>

            <h2>

                💕 Las pequeñas cosas
                que amo de nosotros

            </h2>

            <p>

                Nuestras ocurrencias, nuestras
                aventuras, nuestros besitos
                y nuestros logros.

            </p>

            <p>

                9 recuerdos disponibles

            </p>

            <button class="rx-btn">

                Abrir nuestros pequeños momentos ❤️

            </button>

        `;

        entrada.querySelector("button")
            .onclick = abrirAlbum;

        const baul =
            document.getElementById("baulEntrada");

        const nav =
            document.querySelector(".final-nav");

        const footer =
            document.querySelector("footer");

        if (baul) {

            baul.after(entrada);

        } else if (nav) {

            nav.after(entrada);

        } else if (footer) {

            footer.before(entrada);

        } else {

            document.body.appendChild(entrada);

        }

        const menu =
            document.querySelector(".final-nav-interior");

        if (menu) {

            const boton =
                document.createElement("button");

            boton.className = "final-nav-boton";

            boton.textContent = "💕 Recuerdos extra";

            boton.onclick = abrirAlbum;

            menu.appendChild(boton);

        }

        console.log(
            "Recuerdos adicionales V10.6 instalados."
        );

    }

    instalar();

})();
