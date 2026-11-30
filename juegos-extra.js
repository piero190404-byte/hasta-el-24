
(() => {

    "use strict";

    /* =========================================
       HASTA EL 24 - VERSION 7.0
       MINIJUEGOS ADICIONALES
    ========================================= */

    const PREVIEW =
        new URLSearchParams(location.search)
            .get("preview") === "1";

    const CLAVE_PREMIOS = "tamalito-premios-2026";

    const IMAGENES = {

        pareja: "stickers/PAREJA.png",

        regalos:
            "stickers/Regalos navideños bajo el árbol-1.png",

        abrazo:
            "stickers/Abrazo navideño entre amigos-2.png",

        besitos:
            "stickers/Suricata y tamalito celebran la Navidad-4.png"

    };

    const JUEGOS_EXTRA = {

        4: {
            titulo: "Raspa y gana",
            icono: "🎫",
            descripcion:
                "Descubre un premio escondido debajo de nuestra tarjeta dorada."
        },

        20: {
            titulo: "Búsqueda del tesoro",
            icono: "🗺️",
            descripcion:
                "Resuelve cinco pistas para encontrar el tesoro de tu Suricatin."
        }

    };

    /* =========================================
       ESTILOS
    ========================================= */

    const estilos = document.createElement("style");

    estilos.textContent = `

        .extra-panel {
            border: 1px solid #c7a36a;
            border-radius: 18px;
            padding: 20px 12px;
            margin: 18px 0;
            background: #fff5e3;
            color: #75271f;
        }

        .extra-panel h3 {
            font-family: Georgia, serif;
            font-size: 25px;
            margin: 8px 0 15px;
        }

        .extra-boton {
            border: 0;
            border-radius: 24px;
            background: #aa281f;
            color: #fff1d5;
            padding: 13px 20px;
            margin: 8px 3px;
            font-family: inherit;
            font-weight: 600;
            cursor: pointer;
        }

        .extra-info {
            background: #ead9b7;
            border-radius: 12px;
            padding: 12px;
            font-size: 13px;
            margin-bottom: 15px;
        }

        .extra-foto {
            display: block;
            width: 100%;
            max-height: 220px;
            object-fit: contain;
            border-radius: 12px;
        }

        /* RASPA Y GANA */

        .raspa-tarjeta {
            position: relative;
            width: 100%;
            max-width: 360px;
            height: 190px;
            margin: 15px auto;
            border-radius: 16px;
            border: 3px solid #bb9042;
            overflow: hidden;
            background: #f5e4b2;
        }

        .raspa-premio {
            position: absolute;
            inset: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 15px;
            background: radial-gradient(
                #fff5d4, #e3c379
            );
        }

        .raspa-premio strong {
            display: block;
            font-family: Georgia, serif;
            font-size: 24px;
            color: #812820;
        }

        .raspa-premio span {
            font-size: 40px;
            margin-bottom: 10px;
        }

        .raspa-canvas {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            touch-action: none;
            cursor: crosshair;
            transition: opacity .5s;
        }

        .raspa-canvas.revelado {
            opacity: 0;
            pointer-events: none;
        }

        .raspa-barra {
            height: 7px;
            background: #dfcda8;
            border-radius: 10px;
            overflow: hidden;
            margin: 12px 0;
        }

        .raspa-barra div {
            height: 100%;
            width: 0;
            background: #64865b;
            transition: width .2s;
        }

        /* BUSQUEDA DEL TESORO */

        .tesoro-mapa {
            position: relative;
            padding: 15px;
            margin-bottom: 15px;
            background: #ead1a0;
            border: 2px dashed #af8642;
            border-radius: 15px;
        }

        .tesoro-camino {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 5px;
            align-items: center;
        }

        .tesoro-paso {
            border-radius: 50%;
            aspect-ratio: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #d7bd8e;
            font-size: 21px;
            border: 2px solid #c0a066;
        }

        .tesoro-paso.completo {
            background: #678b5e;
            border-color: #f5db97;
        }

        .tesoro-paso.actual {
            background: #f6e1a7;
            box-shadow: 0 0 15px #f1c95a;
        }

        .tesoro-pregunta {
            font-family: Georgia, serif;
            font-size: 19px;
            line-height: 1.5;
            margin: 15px 0;
        }

        .tesoro-opcion {
            display: block;
            width: 100%;
            margin: 8px 0;
            padding: 13px;
            background: #fff4df;
            border: 1px solid #c8ac77;
            color: #78291e;
            border-radius: 12px;
            font-family: inherit;
            cursor: pointer;
        }

        .tesoro-opcion:hover {
            background: #ead9b7;
        }

        .extra-premio {
            background: linear-gradient(
                #fff6d5, #ebcc83
            );
            border: 2px dashed #bb9142;
            border-radius: 15px;
            padding: 20px 12px;
            margin: 15px 0;
            animation: extra-entrada .6s ease;
        }

        @keyframes extra-entrada {

            from {
                opacity: 0;
                transform: scale(.9);
            }

            to {
                opacity: 1;
                transform: scale(1);
            }

        }

    `;

    document.head.appendChild(estilos);

    /* =========================================
       PREMIOS COMPARTIDOS
    ========================================= */

    function obtenerPremios() {

        try {

            const premios = JSON.parse(
                localStorage.getItem(CLAVE_PREMIOS)
                || "[]"
            );

            return Array.isArray(premios)
                ? premios
                : [];

        } catch {
            return [];
        }
    }

    function premioExistente(dia) {

        if (PREVIEW) return null;

        return obtenerPremios().find(
            premio => premio.dia === dia
        );
    }

    function guardarPremio(dia, premio) {

        if (PREVIEW) return true;

        const premios = obtenerPremios();

        if (premios.some(p => p.dia === dia)) {
            return true;
        }

        premios.push({

            dia: dia,

            premio: premio,

            fecha: new Date().toISOString()

        });

        try {

            localStorage.setItem(
                CLAVE_PREMIOS,
                JSON.stringify(premios)
            );

            return true;

        } catch {

            return false;

        }
    }

    function celebrar(cantidad = 35) {

        if (typeof lanzarCorazones === "function") {

            lanzarCorazones(cantidad);
        }
    }

    function mostrarPremio(
        panel,
        dia,
        premio,
        mensaje
    ) {

        const anterior = premioExistente(dia);

        const premioFinal = anterior
            ? anterior.premio
            : premio;

        const guardado = guardarPremio(
            dia,
            premioFinal
        );

        panel.innerHTML = `

            <div class="extra-premio">

                <div style="font-size:50px">🏆</div>

                <h3>¡Lo lograste, mi Tamalito!</h3>

                <img
                    class="extra-foto"
                    src="${IMAGENES.regalos}"
                    alt="Nuestro premio de amor">

                <h3 class="extra-nombre-premio"></h3>

                <p class="extra-mensaje-premio"></p>

                <small>

                    ${PREVIEW
                        ? "Premio de previsualización"
                        : guardado
                            ? "Guardado en tu colección de premios"
                            : "No se pudo guardar el premio"}

                </small>

            </div>

        `;

        panel.querySelector(".extra-nombre-premio")
            .textContent = premioFinal;

        panel.querySelector(".extra-mensaje-premio")
            .textContent = mensaje;

        celebrar(60);
    }

    /* =========================================
       DIA 4 - RASPA Y GANA
    ========================================= */

    function raspaYGana(panel) {

        const anterior = premioExistente(4);

        if (anterior) {

            mostrarPremio(
                panel,
                4,
                anterior.premio,
                "Este es el premio que descubriste."
            );

            return;
        }

        const premios = [

            "Vale por 20 besitos 😘",
            "Vale por un abrazo infinito 🫂",
            "Vale por tu chocolate favorito 🍫",
            "Vale por una cita romántica 💕",
            "Vale por una tarde de películas 🎬"

        ];

        const clavePendiente =
            "tamalito-raspa-pendiente-2026";

        let premio = null;

        if (!PREVIEW) {

            try {

                premio = localStorage.getItem(
                    clavePendiente
                );

            } catch {}
        }

        if (!premios.includes(premio)) {

            premio = premios[
                Math.floor(
                    Math.random() * premios.length
                )
            ];

            if (!PREVIEW) {

                try {

                    localStorage.setItem(
                        clavePendiente,
                        premio
                    );

                } catch {}
            }
        }

        panel.innerHTML = `

            <h3>Raspa y gana</h3>

            <p>
                Raspa la tarjeta con tu dedo
                o con el mouse para descubrir
                tu premio secreto.
            </p>

            <div class="raspa-tarjeta">

                <div class="raspa-premio">

                    <span>🎁</span>

                    <strong></strong>

                </div>

                <canvas
                    class="raspa-canvas"
                    width="600"
                    height="320"
                    aria-label="Tarjeta para raspar">
                </canvas>

            </div>

            <div class="raspa-barra">
                <div></div>
            </div>

            <p class="raspa-progreso">
                Premio por descubrir: 0%
            </p>

            <button class="extra-boton revelar">
                Revelar sin raspar
            </button>

        `;

        panel.querySelector(".raspa-premio strong")
            .textContent = premio;

        const canvas = panel.querySelector("canvas");

        const ctx = canvas.getContext("2d", {
            willReadFrequently: true
        });

        if (!ctx) {

            mostrarPremio(
                panel,
                4,
                premio,
                "Un regalito especial de tu Suricatin."
            );

            return;
        }

        const degradado = ctx.createLinearGradient(
            0, 0, 600, 320
        );

        degradado.addColorStop(0, "#a77b2b");
        degradado.addColorStop(.35, "#f6e0a0");
        degradado.addColorStop(.65, "#cfa34c");
        degradado.addColorStop(1, "#f5dda1");

        ctx.fillStyle = degradado;

        ctx.fillRect(0, 0, 600, 320);

        ctx.fillStyle = "#f7eac3";

        ctx.strokeStyle = "#fff0bf";

        ctx.lineWidth = 4;

        ctx.strokeRect(15, 15, 570, 290);

        ctx.fillStyle = "#784d1c";

        ctx.textAlign = "center";

        ctx.font = "bold 35px Georgia";

        ctx.fillText("RASPA AQUÍ", 300, 135);

        ctx.font = "26px Georgia";

        ctx.fillText(
            "Un premio de tu Suricatin",
            300,
            180
        );

        ctx.font = "45px Georgia";

        ctx.fillText("♥", 300, 245);

        let activo = false;

        let terminado = false;

        let ultimo = null;

        let ultimoCalculo = 0;

        function finalizar() {

            if (terminado) return;

            terminado = true;

            activo = false;

            canvas.classList.add("revelado");

            panel.querySelector(".raspa-barra div")
                .style.width = "100%";

            panel.querySelector(".raspa-progreso")
                .textContent = "¡Premio descubierto!";

            panel.querySelector(".revelar")
                .disabled = true;

            guardarPremio(4, premio);

            celebrar(45);

            setTimeout(() => {

                if (!panel.isConnected) return;

                mostrarPremio(
                    panel,
                    4,
                    premio,
                    "Tu Suricatin tendrá que cumplir este regalito."
                );

            }, 700);
        }

        function comprobar() {

            const ahora = performance.now();

            if (ahora - ultimoCalculo < 80) return;

            ultimoCalculo = ahora;

            const datos = ctx.getImageData(
                0, 0, 600, 320
            ).data;

            let transparentes = 0;

            let muestras = 0;

            for (
                let i = 3;
                i < datos.length;
                i += 16
            ) {

                muestras++;

                if (datos[i] < 20) {
                    transparentes++;
                }
            }

            const porcentaje = Math.round(
                transparentes / muestras * 100
            );

            panel.querySelector(".raspa-barra div")
                .style.width =
                    `${Math.min(100, porcentaje / 60 * 100)}%`;

            panel.querySelector(".raspa-progreso")
                .textContent =
                    `Superficie raspada: ${porcentaje}%`;

            if (porcentaje >= 60) {
                finalizar();
            }
        }

        function raspar(evento) {

            if (!activo || terminado) return;

            const rect = canvas.getBoundingClientRect();

            const x =
                (evento.clientX - rect.left)
                * canvas.width / rect.width;

            const y =
                (evento.clientY - rect.top)
                * canvas.height / rect.height;

            ctx.globalCompositeOperation =
                "destination-out";

            ctx.lineWidth = 65;

            ctx.lineCap = "round";

            ctx.lineJoin = "round";

            ctx.beginPath();

            if (ultimo) {

                ctx.moveTo(ultimo.x, ultimo.y);

                ctx.lineTo(x, y);

                ctx.stroke();

            } else {

                ctx.arc(
                    x, y, 32,
                    0, Math.PI * 2
                );

                ctx.fill();
            }

            ultimo = { x, y };

            comprobar();
        }

        canvas.addEventListener(
            "pointerdown",
            evento => {

                if (terminado) return;

                activo = true;

                ultimo = null;

                canvas.setPointerCapture(
                    evento.pointerId
                );

                raspar(evento);
            }
        );

        canvas.addEventListener(
            "pointermove",
            raspar
        );

        function terminarTrazo() {

            activo = false;

            ultimo = null;
        }

        canvas.addEventListener(
            "pointerup",
            terminarTrazo
        );

        canvas.addEventListener(
            "pointercancel",
            terminarTrazo
        );

        panel.querySelector(".revelar")
            .onclick = finalizar;
    }

    /* =========================================
       DIA 20 - BUSQUEDA DEL TESORO
    ========================================= */

    function buscarTesoro(panel) {

        const anterior = premioExistente(20);

        if (anterior) {

            mostrarPremio(
                panel,
                20,
                anterior.premio,
                "Ya encontraste nuestro tesoro secreto."
            );

            return;
        }

        const PISTAS = [

            {
                icono: "🐾",
                pista:
                    "Tiene ojitos grandes, una colita y muchos besitos guardados para Tamalito. ¿Quién es?",
                opciones: [
                    "Suricatin",
                    "Un reno",
                    "Papá Noel"
                ],
                correcta: 0,
                mensaje:
                    "¡Encontraste la primera pista!"
            },

            {
                icono: "🎄",
                pista:
                    "Cada vez que abres un regalo, algo nuevo aparece en nuestro arbolito. ¿Qué es?",
                opciones: [
                    "Un muñeco de nieve",
                    "Un adorno",
                    "Una carta"
                ],
                correcta: 1,
                mensaje:
                    "¡Nuestro arbolito te muestra el camino!"
            },

            {
                icono: "🌌",
                pista:
                    "En nuestro cielo hay una razón por cada día de Adviento. ¿Cuántas razones hay?",
                opciones: [
                    "10",
                    "14",
                    "24"
                ],
                correcta: 2,
                mensaje:
                    "¡Las estrellitas iluminan tu camino!"
            },

            {
                icono: "🎁",
                pista:
                    "Hay un regalito dorado que es diferente a todos los demás. ¿Qué día podrás abrirlo?",
                opciones: [
                    "El 24 de diciembre",
                    "El 13 de diciembre",
                    "El 1 de enero"
                ],
                correcta: 0,
                mensaje:
                    "¡Ya casi encuentras el tesoro!"
            },

            {
                icono: "❤️",
                pista:
                    "¿Cuál es el tesoro que Suricatin quiere seguir cuidando y construyendo junto a Tamalito?",
                opciones: [
                    "Una montaña de oro",
                    "Nuestra historia de amor",
                    "Una caja de juguetes"
                ],
                correcta: 1,
                mensaje:
                    "¡Encontraste nuestro verdadero tesoro!"
            }

        ];

        let indice = 0;

        function mostrarPista() {

            const pista = PISTAS[indice];

            panel.innerHTML = `

                <h3>Búsqueda del tesoro</h3>

                <img
                    class="extra-foto"
                    src="${IMAGENES.pareja}"
                    alt="Suricatin y Tamalito">

                <div class="tesoro-mapa">

                    <div class="tesoro-camino">

                        ${PISTAS.map((p, i) => `

                            <div class="tesoro-paso
                                ${i < indice
                                    ? "completo"
                                    : i === indice
                                        ? "actual"
                                        : ""}">

                                ${i < indice
                                    ? "✓"
                                    : i === indice
                                        ? p.icono
                                        : "🔒"}

                            </div>

                        `).join("")}

                    </div>

                </div>

                <div class="extra-info">

                    Pista ${indice + 1} de ${PISTAS.length}

                </div>

                <div style="font-size:45px">
                    ${pista.icono}
                </div>

                <div class="tesoro-pregunta"></div>

                <div class="tesoro-opciones"></div>

                <p class="tesoro-mensaje"
                   aria-live="polite"></p>

            `;

            panel.querySelector(".tesoro-pregunta")
                .textContent = pista.pista;

            const contenedor = panel.querySelector(
                ".tesoro-opciones"
            );

            const mensaje = panel.querySelector(
                ".tesoro-mensaje"
            );

            pista.opciones.forEach((opcion, i) => {

                const boton =
                    document.createElement("button");

                boton.className = "tesoro-opcion";

                boton.textContent = opcion;

                boton.onclick = () => {

                    if (i !== pista.correcta) {

                        boton.style.background =
                            "#ecd0bd";

                        mensaje.textContent =
                            "Esa no es la pista, mi amor. Inténtalo otra vez.";

                        return;
                    }

                    contenedor.querySelectorAll("button")
                        .forEach(b => b.disabled = true);

                    boton.style.background = "#c9dfb8";

                    mensaje.textContent = pista.mensaje;

                    celebrar(12);

                    const continuar =
                        document.createElement("button");

                    continuar.className = "extra-boton";

                    continuar.textContent =
                        indice === PISTAS.length - 1
                            ? "Abrir el tesoro 🎁"
                            : "Seguir las pistas →";

                    continuar.onclick = () => {

                        indice++;

                        if (indice === PISTAS.length) {

                            mostrarPremio(

                                panel,

                                20,

                                "Vale por una aventura juntos 💕",

                                "El verdadero tesoro son todos los momentos que nos quedan por compartir."

                            );

                        } else {

                            mostrarPista();
                        }
                    };

                    panel.appendChild(continuar);
                };

                contenedor.appendChild(boton);
            });
        }

        mostrarPista();
    }

    /* =========================================
       INTEGRACION CON EL CALENDARIO
    ========================================= */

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

        if (!JUEGOS_EXTRA[dia]) return;

        if (regalo !== REGALOS[dia]) return;

        if (!PREVIEW && !estaAbierto(dia)) return;

        const juego = JUEGOS_EXTRA[dia];

        const panel = document.createElement("div");

        panel.className = "extra-panel";

        panel.innerHTML = `

            <div style="font-size:45px">

                ${juego.icono}

            </div>

            <h3>${juego.titulo}</h3>

            <p>${juego.descripcion}</p>

            <button class="extra-boton">

                Comenzar a jugar 🎮

            </button>

        `;

        panel.querySelector("button")
            .onclick = () => {

                if (!PREVIEW && !estaAbierto(dia)) {
                    return;
                }

                if (dia === 4) {

                    raspaYGana(panel);

                } else if (dia === 20) {

                    buscarTesoro(panel);
                }
            };

        document.getElementById("modalMultimedia")
            .appendChild(panel);

    };

    console.log(
        "Hasta el 24 - Juegos adicionales instalados."
    );

})();
