
(() => {

    "use strict";

    /* ==============================================
       HASTA EL 24 - VERSION 10.5
       EL BAUL DE NUESTROS RECUERDOS
       SURICATIN & TAMALITO
    ============================================== */

    const ANIO_ALBUM = 2026;
    const ZONA_ALBUM = "America/Lima";
    const CLAVE_FAVORITOS = "tamalito-album-favoritos-v1";

    const CONFIG_ALBUM = {

        titulo: "Nuestro pequeño infinito",

        subtitulo:
            "Ocho recuerdos, ocho emociones y una historia de amor.",

        portada: "stickers/PAREJA.png",

        carpeta: "",

        canciones: [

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

        ]

    };

    /* ==============================================
       NUESTRAS OCHO FOTOGRAFIAS
       TITULOS, FECHAS Y DEDICATORIAS
    ============================================== */

    const RECUERDOS = [

        {
            id: 1,

            dia: 1,

            icono: "🌱",

            titulo: "Comenzando nuestra historia",

            archivo: "Comenzando nuestra historia.jpeg",

            capitulo: "El comienzo de nosotros",

            significado:
                "El primer día de diciembre representa el inicio de una nueva aventura. Así como alguna vez comenzamos nuestra historia, hoy comenzamos a recordar todo lo bonito que hemos construido.",

            dedicatoria:
                "Mi Tamalito preciado, qué bonito fue encontrarnos entre tantas personas. Me gusta pensar en todos esos pequeños momentos que nos acercaron y que hicieron posible nuestra historia. Gracias por compartir esta aventura conmigo. Todavía tenemos muchísimas páginas por escribir.",

            cancion: 0
        },

        {
            id: 2,

            dia: 3,

            icono: "☀️",

            titulo: "Tu sonrisa que me enamora",

            archivo: "Tu sonrisa que me enamora.jpeg",

            capitulo: "La alegría de encontrarte",

            significado:
                "El tercer día representa la ilusión, la alegría y esas pequeñas cosas que hacen que una persona se vuelva especial en nuestra vida.",

            dedicatoria:
                "Hay algo en tu sonrisa que consigue alegrarme el día. Me encanta verte feliz, escuchar tus ocurrencias y compartir esos momentos en los que terminamos sonriendo por cualquier cosita. Espero seguir teniendo muchas oportunidades de hacerte sonreír, mi amor.",

            cancion: 1
        },

        {
            id: 3,

            dia: 6,

            icono: "🫂",

            titulo: "Siempre juntitos",

            archivo: "Siempre juntitos.jpeg",

            capitulo: "La felicidad de compartir",

            significado:
                "El sexto día representa la compañía y el valor de disfrutar juntos los momentos más sencillos de la vida.",

            dedicatoria:
                "No necesitamos grandes aventuras para crear recuerdos bonitos. A veces basta con estar juntitos, conversar, reírnos o simplemente disfrutar de nuestra compañía. Contigo, hasta un momento sencillo puede convertirse en uno de mis recuerdos favoritos.",

            cancion: 1
        },

        {
            id: 4,

            dia: 8,

            icono: "💋",

            titulo: "Nuestro primer besito del álbum",

            archivo: "Nuestro primer besito del álbum.jpeg",

            capitulo: "La ternura de nuestro amor",

            significado:
                "El octavo día representa la ternura y las pequeñas muestras de cariño que hacen especial nuestra relación.",

            dedicatoria:
                "Este besito queda guardado en nuestro pequeño álbum como un recuerdo de todo el cariño que compartimos. Quiero seguir llenándote de besitos, abrazos y mimitos. Y aunque esta fotografía guarde solamente un instante, espero que tengamos miles de momentos así.",

            cancion: 0
        },

        {
            id: 5,

            dia: 12,

            icono: "🌙",

            titulo: "Momentos tranquilos contigo",

            archivo: "Momentos tranquilos contigo.jpeg",

            capitulo: "Mi rinconcito de paz",

            significado:
                "El día doce marca la mitad de nuestra aventura navideña. Representa la tranquilidad, la confianza y el bienestar que podemos encontrar en nuestra compañía.",

            dedicatoria:
                "Me gusta compartir contigo los días emocionantes, pero también esos momentos tranquilos en los que podemos ser nosotros mismos. Gracias por cada conversación, cada abracito y cada instante compartido. Quiero seguir encontrando contigo esos pequeños rinconcitos de felicidad.",

            cancion: 1
        },

        {
            id: 6,

            dia: 14,

            icono: "💖",

            titulo: "Un abrazo que se queda en el corazón",

            archivo: "Un abrazo que se queda en el corazón.jpeg",

            capitulo: "Nuestros nueve meses",

            significado:
                "El catorce es nuestro día especial. Celebramos nueve meses de nuestra historia, de experiencias compartidas y de seguir construyendo nuestro amor.",

            dedicatoria:
                "¡Felices nueve meses, mi Tamalito preciado! Gracias por compartir este tiempo conmigo, por nuestras risas, nuestras aventuras y por todos los momentos que guardamos en el corazón. Quiero seguir aprendiendo a cuidarte, escucharte y acompañarte. Que este sea uno de muchísimos aniversarios más. Feliz vida juntos, mi amor.",

            cancion: 0
        },

        {
            id: 7,

            dia: 17,

            icono: "🌹",

            titulo: "Entre besos y sonrisas",

            archivo: "Entre besos y sonrisas.jpeg",

            capitulo: "Un amor que sigue creciendo",

            significado:
                "El día diecisiete representa el cariño que crece con cada experiencia, cada conversación y cada pequeño detalle compartido.",

            dedicatoria:
                "Entre besitos, sonrisas y nuestras ocurrencias hemos creado una historia muy nuestra. Me encanta que tengamos nuestros propios personajes y nuestras formas de expresar cariño. Espero que nunca nos falten esas pequeñas cosas que hacen tan bonita nuestra compañía.",

            cancion: 1
        },

        {
            id: 8,

            dia: 24,

            icono: "⭐",

            titulo: "Tú y yo, mi lugar favorito",

            archivo: "Tú y yo, mi lugar favorito.jpeg",

            capitulo: "Nuestro pequeño infinito",

            significado:
                "La Nochebuena representa el cierre de los veinticuatro días de sorpresas, pero también simboliza la continuación de nuestra historia más allá de Navidad.",

            dedicatoria:
                "Mi Tamalito preciado: llegamos al final de nuestra aventura navideña. Cada cartita, cada juego y cada fotografía fueron preparados pensando en ti. Gracias por formar parte de mi vida y por permitirme compartir estos recuerdos contigo. Nuestro calendario termina, pero nuestra historia continúa. Quiero seguir construyendo momentos bonitos a tu lado. Feliz Navidad y feliz vida juntos. Te amo muchísimo. Con todo mi corazón, tu Suricatin.",

            cancion: 0
        }

    ];

    /* ==============================================
       FUNCIONES DE FECHA - HORA PERUANA
    ============================================== */

    function fechaActualPeru() {

        const partes = new Intl.DateTimeFormat(
            "en-CA",
            {
                timeZone: ZONA_ALBUM,
                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            }
        ).formatToParts(new Date());

        const fecha = {};

        partes.forEach(p => {

            fecha[p.type] = p.value;

        });

        return `${fecha.year}-${fecha.month}-${fecha.day}`;

    }

    function fechaRecuerdo(dia) {

        return `${ANIO_ALBUM}-12-${String(dia).padStart(2,"0")}`;

    }

    function disponible(recuerdo) {

        return fechaActualPeru() >=
            fechaRecuerdo(recuerdo.dia);

    }

    function desbloqueados() {

        return RECUERDOS.filter(disponible);

    }

    function tiempoRestante(dia) {

        const destino = new Date(
            `${fechaRecuerdo(dia)}T00:00:00-05:00`
        ).getTime();

        const segundos = Math.max(
            0,
            Math.floor((destino - Date.now()) / 1000)
        );

        const d = Math.floor(segundos / 86400);

        const h = Math.floor(segundos / 3600) % 24;

        const m = Math.floor(segundos / 60) % 60;

        const s = segundos % 60;

        return `${d}d ${h}h ${m}m ${s}s`;

    }

    function ruta(archivo) {

        return archivo.split("/")
            .map(encodeURIComponent)
            .join("/");

    }

    /* ==============================================
       FAVORITOS - ALMACENAMIENTO LOCAL
    ============================================== */

    let favoritos = [];

    try {

        const guardados = JSON.parse(
            localStorage.getItem(CLAVE_FAVORITOS)
            || "[]"
        );

        favoritos = Array.isArray(guardados)
            ? guardados
            : [];

    } catch {}

    function guardarFavoritos() {

        try {

            localStorage.setItem(
                CLAVE_FAVORITOS,
                JSON.stringify(favoritos)
            );

            return true;

        } catch {

            return false;

        }

    }

    function cambiarFavorito(id) {

        if (favoritos.includes(id)) {

            favoritos = favoritos.filter(
                f => f !== id
            );

        } else {

            favoritos.push(id);

        }

        return guardarFavoritos();

    }

    /* ==============================================
       ESTILOS DEL ALBUM
    ============================================== */

    const estilos = document.createElement("style");

    estilos.textContent = `

        .baul-entrada {
            max-width: 1100px;
            margin: 25px auto;
            padding: 25px;
            background: linear-gradient(
                135deg,#38523a,#172d20
            );
            border: 2px solid #c6a464;
            color: #f4e6ca;
            text-align: center;
            border-radius: 23px;
        }

        .baul-entrada h2 {
            color: #efd092;
            font-family: Georgia,serif;
            font-size: clamp(28px,5vw,42px);
            margin: 12px 0;
        }

        .baul-btn {
            background: #a82e24;
            color: #fff1d5;
            border: 1px solid #cda962;
            border-radius: 25px;
            padding: 12px 20px;
            font-family: inherit;
            font-weight: 600;
            cursor: pointer;
            margin: 5px;
        }

        .baul-btn:disabled {
            opacity: .5;
            cursor: default;
        }

        .baul-app {
            position: fixed;
            inset: 0;
            z-index: 45000;
            background: #20372a;
            color: #f4e7cc;
            font-family: Georgia,serif;
            overflow: auto;
        }

        .baul-app * {
            box-sizing: border-box;
        }

        .baul-header {
            position: sticky;
            top: 0;
            z-index: 10;
            display: flex;
            align-items: center;
            gap: 15px;
            background: #1d3527;
            border-bottom: 1px solid #bd9b5d;
            padding: 15px;
        }

        .baul-header-info {
            flex: 1;
        }

        .baul-header h2 {
            color: #edd29a;
            margin: 0;
            font-size: 22px;
        }

        .baul-header small {
            font-size: 11px;
        }

        .baul-cerrar {
            width: 40px;
            height: 40px;
            border: 1px solid #d2b578;
            border-radius: 50%;
            background: transparent;
            color: white;
            font-size: 24px;
            cursor: pointer;
        }

        .baul-contenido {
            max-width: 1150px;
            margin: auto;
            padding: 25px 18px 60px;
        }

        .baul-hero {
            text-align: center;
            padding: 25px 15px;
        }

        .baul-hero h1 {
            color: #eed39a;
            font-size: clamp(32px,6vw,54px);
            margin: 15px 0;
        }

        .baul-hero p {
            color: #ead4ae;
            line-height: 1.7;
        }

        .baul-progreso {
            max-width: 420px;
            height: 8px;
            background: #ffffff20;
            border-radius: 15px;
            overflow: hidden;
            margin: 20px auto 10px;
        }

        .baul-progreso div {
            background: linear-gradient(
                90deg,#b3914e,#efd492
            );
            height: 100%;
            transition: width .4s;
        }

        .baul-grid {
            display: grid;
            grid-template-columns: repeat(4,1fr);
            gap: 18px;
        }

        .baul-polaroid {
            position: relative;
            display: block;
            text-align: center;
            background: #fff5e3;
            color: #802d23;
            border: 2px solid #cfb177;
            border-radius: 8px;
            padding: 9px 9px 16px;
            box-shadow: 0 8px 20px #0003;
            overflow: hidden;
            font-family: inherit;
            cursor: pointer;
            transition: transform .25s;
        }

        .baul-polaroid:hover {
            transform: translateY(-5px);
        }

        .baul-polaroid img {
            display: block;
            width: 100%;
            height: 220px;
            object-fit: cover;
            border-radius: 4px;
        }

        .baul-polaroid h3 {
            font-size: 17px;
            margin: 12px 0 6px;
        }

        .baul-polaroid small {
            display: block;
            font-size: 11px;
            color: #976638;
        }

        .baul-secreto {
            height: 220px;
            border-radius: 5px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 10px;
            background: repeating-linear-gradient(
                45deg,
                #e8d9bb,
                #e8d9bb 10px,
                #dfcda9 10px,
                #dfcda9 20px
            );
        }

        .baul-secreto span {
            font-size: 36px;
        }

        .baul-secreto small {
            font-size: 12px;
        }

        .baul-dorado {
            border: 3px solid #d6b358;
            background: #f9e6ba;
        }

        .baul-favorito {
            position: absolute;
            top: 16px;
            right: 16px;
            font-size: 24px;
            z-index: 2;
            color: #b52d31;
        }

        .baul-detalle {
            max-width: 760px;
            margin: 0 auto;
            padding: 23px;
            background: #f9ecd4;
            color: #783226;
            border-radius: 20px;
            border: 2px solid #c8a25e;
            box-shadow: 0 10px 35px #0004;
            text-align: center;
        }

        .baul-detalle h1 {
            font-size: clamp(27px,5vw,40px);
            line-height: 1.3;
        }

        .baul-marco {
            padding: 10px;
            background: #fffbef;
            border: 1px solid #d9c5a0;
            box-shadow: 0 6px 15px #0002;
            margin-bottom: 25px;
        }

        .baul-marco img {
            width: 100%;
            max-height: 65vh;
            object-fit: contain;
            display: block;
        }

        .baul-significado {
            margin: 20px 0;
            padding: 18px;
            background: #e8d7b3;
            border: 1px dashed #b99959;
            border-radius: 13px;
        }

        .baul-significado h3 {
            color: #8b432c;
            margin: 0 0 10px;
        }

        .baul-significado p,
        .baul-dedicatoria {
            line-height: 1.85;
            font-size: 17px;
        }

        .baul-firma {
            font-style: italic;
            color: #a53025;
            font-size: 20px;
            margin: 25px 0;
        }

        .baul-musica {
            background: #254330;
            color: #f6e7c9;
            padding: 20px 12px;
            border-radius: 15px;
            margin: 20px 0;
        }

        .baul-musica h3 {
            color: #eed39a;
            margin: 6px 0;
        }

        .baul-navegacion {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 5px;
        }

        .baul-error-imagen {
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            gap: 10px;
            padding: 25px 12px;
            min-height: 220px;
            background: #eadcc2;
            color: #856d4c;
            font-size: 13px;
        }

        .baul-aviso {
            font-size: 13px;
            color: #a92e24;
        }

        .baul-pelicula {
            animation: baulEntrada .8s ease;
        }

        @keyframes baulEntrada {

            from {
                opacity: 0;
                transform: translateY(10px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }

        }

        @media(max-width: 850px) {

            .baul-grid {
                grid-template-columns: repeat(2,1fr);
                gap: 10px;
            }

            .baul-polaroid img,
            .baul-secreto {
                height: 185px;
            }

            .baul-polaroid h3 {
                font-size: 14px;
            }

        }

        @media(max-width: 450px) {

            .baul-contenido {
                padding: 15px 10px 40px;
            }

            .baul-polaroid {
                padding: 6px 6px 12px;
            }

            .baul-polaroid img,
            .baul-secreto {
                height: 150px;
            }

            .baul-detalle {
                padding: 14px;
            }

            .baul-significado p,
            .baul-dedicatoria {
                font-size: 15px;
            }

            .baul-entrada {
                margin: 20px 10px;
                padding: 20px 12px;
            }

        }

        @media(prefers-reduced-motion: reduce) {

            .baul-pelicula {
                animation: none;
            }

            .baul-polaroid {
                transition: none;
            }

        }

    `;

    document.head.appendChild(estilos);

    /* ==============================================
       VARIABLES DEL ALBUM
    ============================================== */

    let app = null;

    let contenido = null;

    let vista = "galeria";

    let seleccionado = null;

    let soloFavoritos = false;

    let pelicula = false;

    let timerPelicula = null;

    let overflowAnterior = "";

    let fechaRenderizada = "";

    let ultimoFoco = null;

    const audio = new Audio();

    audio.volume = .45;

    audio.loop = true;

    let cancionActual = null;

    /* ==============================================
       CARGAR FOTOGRAFIAS
    ============================================== */

    function crearFotografia(recuerdo) {

        const img = document.createElement("img");

        img.alt = recuerdo.titulo;

        img.loading = "lazy";

        img.onerror = () => {

            const error =
                document.createElement("div");

            error.className =
                "baul-error-imagen";

            error.textContent =
                "📷 Fotografía pendiente de cargar";

            img.replaceWith(error);

        };

        img.src = ruta(
            CONFIG_ALBUM.carpeta +
            recuerdo.archivo
        );

        return img;

    }

    function celebrar(cantidad = 25) {

        if (typeof lanzarCorazones === "function") {

            lanzarCorazones(cantidad);

        }

    }

    /* ==============================================
       REPRODUCTOR MUSICAL
    ============================================== */

    async function reproducirCancion(indice) {

        const cancion =
            CONFIG_ALBUM.canciones[indice];

        if (!cancion) return;

        const estado =
            app?.querySelector("#baulEstadoMusica");

        try {

            if (cancionActual !== indice) {

                audio.pause();

                audio.src = ruta(cancion.archivo);

                cancionActual = indice;

            }

            await audio.play();

            if (estado) {

                estado.textContent =
                    `♫ ${cancion.nombre} · ${cancion.artista}`;

            }

        } catch {

            if (estado) {

                estado.textContent =
                    "No se pudo reproducir la canción. Comprueba el archivo MP3.";

            }

        }

    }

    function detenerMusica() {

        audio.pause();

        const estado =
            app?.querySelector("#baulEstadoMusica");

        if (estado) {

            estado.textContent =
                "Música pausada";

        }

    }

    /* ==============================================
       GALERIA PRINCIPAL
    ============================================== */

    function mostrarGaleria() {

        if (!contenido) return;

        vista = "galeria";

        seleccionado = null;

        detenerPelicula();

        detenerMusica();

        const total = desbloqueados().length;

        const porcentaje =
            total / RECUERDOS.length * 100;

        const lista = soloFavoritos

            ? RECUERDOS.filter(r =>
                disponible(r) &&
                favoritos.includes(r.id)
            )

            : RECUERDOS;

        contenido.innerHTML = `

            <div class="baul-hero">

                <small>
                    NUESTRA COLECCION MAS PERSONAL
                </small>

                <h1>
                    ${CONFIG_ALBUM.titulo}
                </h1>

                <p>
                    ${CONFIG_ALBUM.subtitulo}
                </p>

                <div class="baul-progreso">

                    <div style="width:${porcentaje}%">
                    </div>

                </div>

                <p>

                    ${total} de ${RECUERDOS.length}
                    recuerdos desbloqueados

                </p>

                <button class="baul-btn"
                    id="baulTodos">

                    📸 Todos los recuerdos

                </button>

                <button class="baul-btn"
                    id="baulFavoritos">

                    ❤️ Favoritos

                </button>

                <button class="baul-btn"
                    id="baulPelicula"
                    ${total === 0 ? "disabled" : ""}>

                    🎬 Ver nuestra película

                </button>

            </div>

            <div class="baul-grid"
                id="baulTarjetas">
            </div>

        `;

        contenido.querySelector("#baulTodos")
            .onclick = () => {

                soloFavoritos = false;

                mostrarGaleria();

            };

        contenido.querySelector("#baulFavoritos")
            .onclick = () => {

                soloFavoritos = true;

                mostrarGaleria();

            };

        contenido.querySelector("#baulPelicula")
            .onclick = iniciarPelicula;

        const grid =
            contenido.querySelector("#baulTarjetas");

        if (lista.length === 0) {

            const mensaje =
                document.createElement("p");

            mensaje.textContent =
                "Todavía no tienes fotografías favoritas.";

            grid.appendChild(mensaje);

            return;

        }

        lista.forEach(recuerdo => {

            const abierto = disponible(recuerdo);

            const tarjeta =
                document.createElement("button");

            tarjeta.className =
                "baul-polaroid"
                + (
                    recuerdo.dia === 24
                    || recuerdo.dia === 14
                    ? " baul-dorado"
                    : ""
                );

            if (abierto) {

                tarjeta.appendChild(
                    crearFotografia(recuerdo)
                );

                if (favoritos.includes(recuerdo.id)) {

                    const corazon =
                        document.createElement("span");

                    corazon.className =
                        "baul-favorito";

                    corazon.textContent = "♥";

                    tarjeta.appendChild(corazon);

                }

            } else {

                const secreto =
                    document.createElement("div");

                secreto.className = "baul-secreto";

                secreto.innerHTML = `

                    <span>🔒</span>

                    <small
                        data-cuenta="${recuerdo.dia}">

                        ${tiempoRestante(recuerdo.dia)}

                    </small>

                `;

                tarjeta.appendChild(secreto);

            }

            const titulo =
                document.createElement("h3");

            titulo.textContent = abierto

                ? recuerdo.titulo

                : "Recuerdo secreto";

            const fecha =
                document.createElement("small");

            fecha.textContent =
                `${abierto ? "♥" : "🔒"} Día ${recuerdo.dia} de diciembre`;

            tarjeta.append(titulo,fecha);

            tarjeta.onclick = () => {

                if (disponible(recuerdo)) {

                    mostrarRecuerdo(recuerdo.id);

                } else {

                    mostrarBloqueado(recuerdo);

                }

            };

            grid.appendChild(tarjeta);

        });

        fechaRenderizada = fechaActualPeru();

    }

    /* ==============================================
       RECUERDOS BLOQUEADOS
    ============================================== */

    function mostrarBloqueado(recuerdo) {

        detenerPelicula();

        detenerMusica();

        vista = "bloqueado";

        seleccionado = recuerdo.id;

        contenido.innerHTML = `

            <article class="baul-detalle">

                <div style="font-size:65px">
                    🔒
                </div>

                <h1>Una sorpresa por descubrir</h1>

                <p>

                    Tu Suricatin guardó un recuerdo
                    muy especial para ti.

                </p>

                <h2>

                    ${recuerdo.dia} de diciembre

                </h2>

                <p>Falta solamente:</p>

                <h2 data-cuenta="${recuerdo.dia}">

                    ${tiempoRestante(recuerdo.dia)}

                </h2>

                <p>

                    Cada recuerdo tiene su momento.

                    Espero que disfrutes esta pequeña
                    aventura, mi Tamalito.

                </p>

                <button class="baul-btn"
                    id="baulVolver">

                    ← Volver al álbum

                </button>

            </article>

        `;

        contenido.querySelector("#baulVolver")
            .onclick = mostrarGaleria;

    }

    /* ==============================================
       VISUALIZAR FOTOGRAFIA Y DEDICATORIA
    ============================================== */

    function mostrarRecuerdo(id) {

        const recuerdo = RECUERDOS.find(
            r => r.id === id
        );

        if (!recuerdo || !disponible(recuerdo)) {

            return;

        }

        vista = "detalle";

        seleccionado = id;

        const lista = desbloqueados();

        const posicion = lista.findIndex(
            r => r.id === id
        );

        if (
            cancionActual !== null &&
            cancionActual !== recuerdo.cancion
        ) {

            detenerMusica();

        }

        contenido.innerHTML = `

            <article class="baul-detalle
                ${pelicula ? "baul-pelicula" : ""}">

                <small>

                    CAPÍTULO ${recuerdo.id}
                    · ${recuerdo.dia} DE DICIEMBRE

                </small>

                <div style="
                    font-size:35px;
                    margin-top:15px">

                    ${recuerdo.icono}

                </div>

                <h1>
                    ${recuerdo.titulo}
                </h1>

                <p>

                    ${recuerdo.capitulo}

                </p>

                <div class="baul-marco"
                    id="baulFotografia">
                </div>

                <div class="baul-significado">

                    <h3>

                        ¿Por qué elegí esta fecha?

                    </h3>

                    <p>
                        ${recuerdo.significado}
                    </p>

                </div>

                <h3>

                    Una cartita para mi Tamalito

                </h3>

                <p class="baul-dedicatoria">

                    ${recuerdo.dedicatoria}

                </p>

                <p class="baul-firma">

                    Con amor, tu Suricatin. ❤️

                </p>

                <div class="baul-musica">

                    <div style="font-size:35px">
                        💿
                    </div>

                    <h3>

                        ${CONFIG_ALBUM.canciones[
                            recuerdo.cancion
                        ].nombre}

                    </h3>

                    <p>

                        ${CONFIG_ALBUM.canciones[
                            recuerdo.cancion
                        ].artista}

                    </p>

                    <button class="baul-btn"
                        id="baulEscuchar">

                        ▶ Escuchar dedicatoria

                    </button>

                    <button class="baul-btn"
                        id="baulPausar">

                        ⏸ Pausar

                    </button>

                    <p id="baulEstadoMusica"
                        aria-live="polite">

                        Una canción para nosotros

                    </p>

                </div>

                <button class="baul-btn"
                    id="baulGuardarFavorito">

                    ${favoritos.includes(id)

                        ? "♥ Quitar de favoritos"

                        : "♡ Guardar en favoritos"}

                </button>

                <button class="baul-btn"
                    id="baulAmpliar">

                    🔍 Ampliar fotografía

                </button>

                <p id="baulAviso"
                    class="baul-aviso"
                    aria-live="polite">
                </p>

                <div class="baul-navegacion">

                    <button class="baul-btn"
                        id="baulAnterior"
                        ${posicion === 0 ? "disabled" : ""}>

                        ← Anterior

                    </button>

                    <button class="baul-btn"
                        id="baulRegresar">

                        📖 Volver al álbum

                    </button>

                    <button class="baul-btn"
                        id="baulSiguiente"
                        ${posicion === lista.length - 1
                            ? "disabled"
                            : ""}>

                        Siguiente →

                    </button>

                </div>

                <button class="baul-btn"
                    id="baulControlPelicula">

                    ${pelicula

                        ? "⏸ Detener película"

                        : "▶ Presentación automática"}

                </button>

                <p>

                    Recuerdo ${posicion + 1}
                    de ${lista.length}

                </p>

            </article>

        `;

        contenido.querySelector("#baulFotografia")
            .appendChild(
                crearFotografia(recuerdo)
            );

        contenido.querySelector("#baulEscuchar")
            .onclick = () =>
                reproducirCancion(recuerdo.cancion);

        contenido.querySelector("#baulPausar")
            .onclick = detenerMusica;

        contenido.querySelector("#baulGuardarFavorito")
            .onclick = function() {

                const guardado =
                    cambiarFavorito(id);

                this.textContent =
                    favoritos.includes(id)

                    ? "♥ Quitar de favoritos"

                    : "♡ Guardar en favoritos";

                contenido.querySelector("#baulAviso")
                    .textContent = guardado

                    ? "Preferencia guardada."

                    : "No se pudo guardar en el navegador.";

                celebrar(15);

            };

        contenido.querySelector("#baulAmpliar")
            .onclick = () =>
                ampliarFotografia(recuerdo);

        contenido.querySelector("#baulAnterior")
            .onclick = () => {

                if (posicion > 0) {

                    mostrarRecuerdo(
                        lista[posicion - 1].id
                    );

                }

            };

        contenido.querySelector("#baulSiguiente")
            .onclick = () => {

                if (posicion < lista.length - 1) {

                    mostrarRecuerdo(
                        lista[posicion + 1].id
                    );

                }

            };

        contenido.querySelector("#baulRegresar")
            .onclick = mostrarGaleria;

        contenido.querySelector("#baulControlPelicula")
            .onclick = () => {

                if (pelicula) {

                    detenerPelicula();

                    mostrarRecuerdo(id);

                } else {

                    iniciarPelicula(id);

                }

            };

        app.scrollTop = 0;

    }

    /* ==============================================
       AMPLIAR FOTOGRAFIAS
    ============================================== */

    function ampliarFotografia(recuerdo) {

        if (!disponible(recuerdo)) return;

        detenerPelicula();

        const visor =
            document.createElement("dialog");

        visor.style.cssText = `

            position:fixed;
            inset:0;
            max-width:100%;
            max-height:100%;
            width:100%;
            height:100%;
            margin:0;
            border:0;
            padding:20px;
            background:#101c15;
            color:#f9ecd4;
            text-align:center;

        `;

        const cerrar =
            document.createElement("button");

        cerrar.className = "baul-btn";

        cerrar.textContent = "× Cerrar fotografía";

        cerrar.onclick = () => visor.close();

        const imagen =
            crearFotografia(recuerdo);

        imagen.style.cssText = `

            display:block;
            margin:20px auto;
            max-width:100%;
            max-height:78vh;
            object-fit:contain;

        `;

        visor.append(cerrar,imagen);

        document.body.appendChild(visor);

        visor.addEventListener("close", () => {

            visor.remove();

        });

        visor.addEventListener("keydown", e => {

            e.stopPropagation();

        });

        visor.showModal();

    }

    /* ==============================================
       MODO PELICULA
    ============================================== */

    function detenerPelicula() {

        clearInterval(timerPelicula);

        timerPelicula = null;

        pelicula = false;

        const boton = app?.querySelector(
            "#baulControlPelicula"
        );

        if (boton) {

            boton.textContent =
                "▶ Presentación automática";

        }

    }

    function iniciarPelicula(idInicial) {

        const lista = desbloqueados();

        if (!lista.length) return;

        detenerPelicula();

        const indice = lista.findIndex(
            r => r.id === idInicial
        );

        pelicula = true;

        const primero =
            lista[Math.max(0,indice)];

        mostrarRecuerdo(primero.id);

        reproducirCancion(primero.cancion);

        timerPelicula = setInterval(() => {

            const disponibles = desbloqueados();

            const actual = disponibles.findIndex(
                r => r.id === seleccionado
            );

            if (
                actual < 0 ||
                actual >= disponibles.length - 1
            ) {

                detenerPelicula();

                celebrar(35);

                return;

            }

            const siguiente =
                disponibles[actual + 1];

            mostrarRecuerdo(siguiente.id);

            reproducirCancion(siguiente.cancion);

        },20000);

    }

    /* ==============================================
       ABRIR Y CERRAR EL ALBUM
    ============================================== */

    function abrirAlbum() {

        if (app) return;

        ultimoFoco = document.activeElement;

        app = document.createElement("section");

        app.className = "baul-app";

        app.setAttribute("role","dialog");

        app.setAttribute("aria-modal","true");

        app.setAttribute(
            "aria-label",
            "El baúl de nuestros recuerdos"
        );

        app.innerHTML = `

            <header class="baul-header">

                <div class="baul-header-info">

                    <h2>

                        El baúl de nuestros recuerdos

                    </h2>

                    <small>

                        SURICATIN &amp; TAMALITO

                    </small>

                </div>

                <button class="baul-cerrar"
                    aria-label="Cerrar álbum">

                    ×

                </button>

            </header>

            <main class="baul-contenido">
            </main>

        `;

        overflowAnterior =
            document.body.style.overflow;

        document.body.style.overflow =
            "hidden";

        document.body.appendChild(app);

        contenido =
            app.querySelector(".baul-contenido");

        app.querySelector(".baul-cerrar")
            .onclick = cerrarAlbum;

        document.addEventListener(
            "keydown",
            escapeAlbum
        );

        soloFavoritos = false;

        mostrarGaleria();

        app.querySelector(".baul-cerrar").focus();

    }

    function cerrarAlbum() {

        detenerPelicula();

        detenerMusica();

        if (!app) return;

        app.remove();

        app = null;

        contenido = null;

        document.body.style.overflow =
            overflowAnterior;

        document.removeEventListener(
            "keydown",
            escapeAlbum
        );

        ultimoFoco?.focus();

    }

    function escapeAlbum(evento) {

        if (evento.key === "Escape") {

            cerrarAlbum();

        }

        if (evento.key === "Tab" && app) {

            const botones = [
                ...app.querySelectorAll(
                    "button:not(:disabled)"
                )
            ];

            const primero = botones[0];

            const ultimo =
                botones[botones.length - 1];

            if (
                evento.shiftKey &&
                document.activeElement === primero
            ) {

                evento.preventDefault();

                ultimo?.focus();

            } else if (
                !evento.shiftKey &&
                document.activeElement === ultimo
            ) {

                evento.preventDefault();

                primero?.focus();

            }

        }

    }

    /* ==============================================
       ACCESO DESDE EL CALENDARIO
    ============================================== */

    function instalarAlbum() {

        if (
            document.getElementById("baulEntrada")
        ) return;

        const entrada =
            document.createElement("section");

        entrada.id = "baulEntrada";

        entrada.className =
            "baul-entrada album-seccion";

        entrada.innerHTML = `

            <small>

                NUESTROS RECUERDOS REALES

            </small>

            <h2>

                📸 El baúl de nuestros recuerdos

            </h2>

            <p>

                Porque detrás de Suricatin y Tamalito
                existe una historia real llena de
                momentos que quiero conservar.

            </p>

            <p id="baulCantidad">

                ${desbloqueados().length}
                de ${RECUERDOS.length}
                fotografías disponibles

            </p>

            <button class="baul-btn">

                Abrir nuestro álbum de amor ❤️

            </button>

        `;

        entrada.querySelector("button")
            .onclick = abrirAlbum;

        const albumAnterior =
            document.querySelector(".album-seccion");

        if (albumAnterior) {

            if (
                albumAnterior.classList.contains(
                    "final-seccion-oculta"
                )
            ) {

                entrada.classList.add(
                    "final-seccion-oculta"
                );

            }

            albumAnterior.before(entrada);

        } else {

            const footer =
                document.querySelector("footer");

            if (footer) {

                footer.before(entrada);

            } else {

                document.body.appendChild(entrada);

            }

        }

        const menu =
            document.querySelector(
                ".final-nav-interior"
            );

        if (menu) {

            const boton =
                document.createElement("button");

            boton.className =
                "final-nav-boton";

            boton.textContent =
                "📸 Nuestro álbum";

            boton.onclick = abrirAlbum;

            menu.appendChild(boton);

        }

        console.log(
            "Album de recuerdos V10.5 instalado."
        );

    }

    /* ==============================================
       ACTUALIZACION AUTOMATICA
    ============================================== */

    setInterval(() => {

        document.querySelectorAll("[data-cuenta]")
            .forEach(elemento => {

                const dia = Number(
                    elemento.dataset.cuenta
                );

                elemento.textContent =
                    tiempoRestante(dia);

            });

        const cantidad =
            document.getElementById("baulCantidad");

        if (cantidad) {

            cantidad.textContent =
                `${desbloqueados().length} de ${RECUERDOS.length} fotografías disponibles`;

        }

        if (
            app &&
            fechaRenderizada !== fechaActualPeru()
        ) {

            fechaRenderizada =
                fechaActualPeru();

            if (vista === "galeria") {

                mostrarGaleria();

            } else if (vista === "bloqueado") {

                const recuerdo =
                    RECUERDOS.find(
                        r => r.id === seleccionado
                    );

                if (
                    recuerdo &&
                    disponible(recuerdo)
                ) {

                    mostrarRecuerdo(recuerdo.id);

                    celebrar(40);

                }

            }

        }

    },1000);

    /* ==============================================
       INICIAR
    ============================================== */

    
instalarAlbum();

/* ==========================================
   CORRECCION DE VISIBILIDAD DEL ALBUM
========================================== */

function mostrarAccesoAlbum() {

    const entrada = document.getElementById(
        "baulEntrada"
    );

    if (!entrada) return;

    entrada.classList.remove(
        "album-seccion",
        "final-seccion-oculta"
    );

    entrada.style.setProperty(
        "display",
        "block",
        "important"
    );

    const surimundo =
        document.getElementById("swEntry") ||
        document.getElementById("smEntrada");

    if (surimundo) {

        surimundo.after(entrada);

    } else {

        const nav =
            document.querySelector(".final-nav");

        if (nav) {

            nav.after(entrada);

        } else {

            const main =
                document.querySelector("main");

            if (main) main.before(entrada);

        }
    }
}

mostrarAccesoAlbum();

console.log(
    "Album V10.5 - Acceso y rutas corregidos."
);

})();
