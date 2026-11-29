
(() => {

    "use strict";

    /* =========================================
       HASTA EL 24 - VERSION 3.0
       MINIJUEGOS DE SURICATIN Y TAMALITO
    ========================================= */

    const PREVIEW =
        new URLSearchParams(location.search)
            .get("preview") === "1";

    const CLAVE_PREMIOS = "tamalito-premios-2026";

    const JUEGOS = {
        9: "Memoria del amor",
        13: "Ruleta del amor",
        18: "Nuestro pequeño cuestionario",
        21: "Atrapa mi corazón",
        23: "Reconstruye nuestro amor",
        24: "Nuestra historia de Navidad"
    };

    let limpieza = null;

    function limpiarJuego() {
        if (limpieza) {
            limpieza();
            limpieza = null;
        }
    }

    /* =========================================
       ESTILOS
    ========================================= */

    const css = document.createElement("style");

    css.textContent = `
        .juego-panel {
            margin: 18px 0;
            padding: 18px 12px;
            background: #ffffff66;
            border: 1px solid #c4a26a;
            border-radius: 18px;
        }

        .juego-panel h3 {
            font-family: Georgia, serif;
            font-size: 24px;
            color: #81271b;
            margin: 5px 0 12px;
        }

        .juego-panel p {
            font-size: 13px;
            line-height: 1.6;
        }

        .juego-boton {
            display: inline-block;
            background: #a9251b;
            color: #fff5e4;
            border: 0;
            padding: 13px 20px;
            border-radius: 25px;
            cursor: pointer;
            font-family: inherit;
            font-weight: 600;
            font-size: 13px;
            margin: 6px 0;
            transition: transform .2s;
        }

        .juego-boton:hover {
            transform: translateY(-2px);
            background: #812019;
        }

        .juego-boton:disabled {
            opacity: .55;
            cursor: default;
            transform: none;
        }

        .juego-info {
            background: #e9d5b2;
            padding: 10px;
            border-radius: 10px;
            font-size: 12px;
            margin-bottom: 12px;
            font-weight: 600;
        }

        .memoria-tablero {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 7px;
            max-width: 350px;
            margin: auto;
        }

        .memoria-carta {
            aspect-ratio: 1;
            border: 2px solid #e3c37b;
            border-radius: 10px;
            background: repeating-linear-gradient(
                45deg,
                #a9271d 0 12px,
                #bb3427 12px 24px
            );
            color: #f8e6c5;
            font-size: 28px;
            cursor: pointer;
            transition: transform .25s;
        }

        .memoria-carta.volteada {
            background: #fff2d8;
            transform: rotateY(0deg);
        }

        .memoria-carta.correcta {
            background: #d5e3c7;
            border-color: #64895f;
        }

        .ruleta-marco {
            position: relative;
            max-width: 280px;
            margin: 25px auto 15px;
        }

        .ruleta-flecha {
            position: absolute;
            top: -20px;
            left: calc(50% - 15px);
            color: #8e261a;
            font-size: 35px;
            z-index: 2;
        }

        .ruleta-lienzo {
            width: 100%;
            display: block;
            border-radius: 50%;
            border: 5px solid #c09b48;
            box-shadow: 0 8px 20px #0003;
            transition: transform 4s
                cubic-bezier(.12,.7,.12,1);
        }

        .quiz-opcion {
            display: block;
            width: 100%;
            background: #fff4df;
            border: 1px solid #c8ab79;
            border-radius: 12px;
            padding: 12px;
            margin: 8px 0;
            color: #581c18;
            font-family: inherit;
            font-weight: 600;
            cursor: pointer;
        }

        .quiz-opcion:hover {
            background: #e5d5b7;
        }

        .corazones-zona {
            height: 290px;
            position: relative;
            overflow: hidden;
            border-radius: 15px;
            background: radial-gradient(
                ellipse at top,
                #486745,
                #1d321e
            );
            border: 2px solid #d8b66a;
        }

        .corazon-juego {
            position: absolute;
            background: none;
            border: none;
            font-size: 34px;
            cursor: pointer;
            padding: 5px;
            line-height: 1;
            animation: pulso-juego .6s infinite alternate;
        }

        @keyframes pulso-juego {
            to { transform: scale(1.12); }
        }

        .puzzle-tablero {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            max-width: 280px;
            gap: 5px;
            margin: auto;
            background: #b69b6c;
            border: 5px solid #b69b6c;
            border-radius: 12px;
        }

        .puzzle-pieza {
            aspect-ratio: 1;
            background-color: #f8e5bd;
            background-size: 300% 300%;
            border: 0;
            border-radius: 5px;
            cursor: pointer;
            font-size: 15px;
            font-weight: bold;
            color: #752318;
        }

        .puzzle-pieza.vacia {
            background: #c3aa82;
            cursor: default;
        }

        .premio-resultado {
            background: #f5e4b5;
            border: 2px dashed #b28a40;
            border-radius: 15px;
            padding: 20px 12px;
            margin-top: 15px;
        }

        .premio-resultado strong {
            display: block;
            font-family: Georgia, serif;
            color: #8b271d;
            font-size: 23px;
            margin: 10px 0;
        }

        .premio-item {
            padding: 13px;
            border: 1px solid #c6a977;
            background: #fff2da;
            border-radius: 12px;
            margin: 9px 0;
            text-align: left;
        }

        .historia-escena {
            min-height: 230px;
            border-radius: 18px;
            padding: 25px 15px;
            color: #fff2d5;
            background: radial-gradient(
                ellipse at top,
                #476449,
                #192b1c
            );
            animation: historia-aparece .6s ease;
        }

        .historia-icono {
            font-size: 65px;
            padding: 15px 0;
        }

        .historia-escena h3 {
            color: #f8dea0;
        }

        @keyframes historia-aparece {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .corazon-juego,
            .historia-escena {
                animation: none;
            }
            .ruleta-lienzo {
                transition-duration: .01ms;
            }
        }
    `;

    document.head.appendChild(css);

    /* =========================================
       SISTEMA DE PREMIOS
    ========================================= */

    function obtenerPremios() {

        try {

            const datos = JSON.parse(
                localStorage.getItem(CLAVE_PREMIOS)
                || "[]"
            );

            return Array.isArray(datos) ? datos : [];

        } catch {

            return [];
        }
    }

    function guardarPremio(dia, premio) {

        if (PREVIEW) return;

        const premios = obtenerPremios();

        if (premios.some(p => p.dia === dia)) {
            return;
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

        } catch {
            console.warn("No se pudo guardar el premio.");
        }
    }

    function premioAnterior(dia) {

        if (PREVIEW) return null;

        return obtenerPremios().find(
            p => p.dia === dia
        );
    }

    function celebrar(cantidad = 35) {

        if (typeof lanzarCorazones === "function") {
            lanzarCorazones(cantidad);
        }
    }

    function finalizarJuego(panel, dia, premio, mensaje) {

        limpiarJuego();

        const anterior = premioAnterior(dia);

        const premioFinal = anterior
            ? anterior.premio
            : premio;

        guardarPremio(dia, premioFinal);

        panel.innerHTML = `
            <div class="premio-resultado">
                <div style="font-size:48px">🏆</div>
                <h3>¡Lo lograste, Tamalito!</h3>
                <strong class="premio-nombre"></strong>
                <p class="premio-mensaje"></p>
                <small>
                    ${PREVIEW
                        ? "Premio de prueba"
                        : "Tu recompensa de amor"}
                </small>
            </div>
        `;

        panel.querySelector(".premio-nombre")
            .textContent = premioFinal;

        panel.querySelector(".premio-mensaje")
            .textContent = mensaje;

        celebrar(45);
    }

    function mezclar(lista) {

        const copia = [...lista];

        for (let i = copia.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [copia[i], copia[j]] =
                [copia[j], copia[i]];
        }

        return copia;
    }

    /* =========================================
       DIA 9 - MEMORIA DEL AMOR
    ========================================= */

    function memoria(panel) {

        const simbolos = [
            "❤️", "🧸", "🎁",
            "🌹", "😘", "🎄"
        ];

        const cartas = mezclar([
            ...simbolos,
            ...simbolos
        ]);

        let primera = null;
        let bloqueado = false;
        let parejas = 0;
        let intentos = 0;
        let espera = null;

        limpieza = () => clearTimeout(espera);

        panel.innerHTML = `
            <h3>Memoria del amor</h3>
            <p>Encuentra las seis parejas escondidas.</p>
            <div class="juego-info" id="memoria-info">
                Parejas: 0/6 · Intentos: 0
            </div>
            <div class="memoria-tablero"></div>
        `;

        const tablero = panel.querySelector(
            ".memoria-tablero"
        );

        const info = panel.querySelector(
            "#memoria-info"
        );

        cartas.forEach((simbolo, indice) => {

            const boton = document.createElement("button");

            boton.className = "memoria-carta";
            boton.textContent = "♥";

            boton.setAttribute(
                "aria-label",
                `Tarjeta ${indice + 1}`
            );

            boton.onclick = () => {

                if (
                    bloqueado ||
                    boton.classList.contains("correcta") ||
                    boton === primera?.boton
                ) return;

                boton.textContent = simbolo;

                boton.classList.add("volteada");

                if (!primera) {

                    primera = { boton, simbolo };

                    return;
                }

                intentos++;

                if (primera.simbolo === simbolo) {

                    boton.classList.add("correcta");

                    primera.boton.classList.add("correcta");

                    boton.disabled = true;

                    primera.boton.disabled = true;

                    parejas++;

                    primera = null;

                    celebrar(6);

                } else {

                    bloqueado = true;

                    const anterior = primera.boton;

                    espera = setTimeout(() => {

                        anterior.textContent = "♥";
                        boton.textContent = "♥";

                        anterior.classList.remove("volteada");
                        boton.classList.remove("volteada");

                        primera = null;
                        bloqueado = false;

                    }, 850);
                }

                info.textContent =
                    `Parejas: ${parejas}/6 · Intentos: ${intentos}`;

                if (parejas === 6) {

                    finalizarJuego(
                        panel,
                        9,
                        "Vale por 10 besitos 😘",
                        "Encontraste todas las parejas. Igual que nosotros nos encontramos."
                    );
                }
            };

            tablero.appendChild(boton);
        });
    }

    /* =========================================
       DIA 13 - RULETA DEL AMOR
    ========================================= */

    function ruleta(panel) {

        const anterior = premioAnterior(13);

        if (anterior) {

            finalizarJuego(
                panel,
                13,
                anterior.premio,
                "Este es el premio que ganaste en nuestra ruleta."
            );

            return;
        }

        const premios = [
            "5 besitos",
            "Un abrazo",
            "Chocolate",
            "Una cita",
            "10 besitos",
            "Sorpresa"
        ];

        const iconos = [
            "😘", "🫂", "🍫",
            "💕", "💋", "🎁"
        ];

        const colores = [
            "#a72820",
            "#e9d5ab",
            "#688962",
            "#a72820",
            "#d8b45d",
            "#688962"
        ];

        panel.innerHTML = `
            <h3>Ruleta del amor</h3>
            <p>Gira la ruleta y descubre qué te ganaste.</p>

            <div class="ruleta-marco">
                <div class="ruleta-flecha">▼</div>
                <canvas class="ruleta-lienzo"
                        width="400" height="400">
                </canvas>
            </div>

            <button class="juego-boton girar">
                Girar mi ruleta
            </button>
        `;

        const canvas = panel.querySelector("canvas");
        const ctx = canvas.getContext("2d");
        const angulo = Math.PI * 2 / premios.length;

        premios.forEach((premio, i) => {

            const inicio =
                -Math.PI / 2 - angulo / 2 + i * angulo;

            ctx.beginPath();

            ctx.moveTo(200, 200);

            ctx.arc(
                200, 200, 200,
                inicio, inicio + angulo
            );

            ctx.closePath();

            ctx.fillStyle = colores[i];
            ctx.fill();

            ctx.strokeStyle = "#f5e6ca";
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.save();

            ctx.translate(200, 200);

            ctx.rotate(
                -Math.PI / 2 + i * angulo
            );

            ctx.textAlign = "center";

            ctx.fillStyle =
                i === 1 || i === 4
                    ? "#581c18"
                    : "#ffffff";

            ctx.font = "30px Arial";

            ctx.fillText(iconos[i], 135, -8);

            ctx.font = "bold 16px Arial";

            ctx.fillText(premio, 135, 16);

            ctx.restore();
        });

        ctx.beginPath();

        ctx.arc(200, 200, 27, 0, Math.PI * 2);

        ctx.fillStyle = "#f7e6b4";
        ctx.fill();

        let espera = null;

        limpieza = () => clearTimeout(espera);

        const boton = panel.querySelector(".girar");

        boton.onclick = () => {

            boton.disabled = true;

            boton.textContent = "Girando...";

            const ganador = Math.floor(
                Math.random() * premios.length
            );

            const giro = 360 * 5 - ganador * 60;

            canvas.style.transform =
                `rotate(${giro}deg)`;

            const premio =
                `Vale por ${premios[ganador].toLowerCase()} ${iconos[ganador]}`;

            guardarPremio(13, premio);

            espera = setTimeout(() => {

                finalizarJuego(
                    panel,
                    13,
                    premio,
                    "Tu Suricatin tendrá que cumplir este premio."
                );

            }, 4100);
        };
    }

    /* =========================================
       DIA 18 - CUESTIONARIO
       PUEDES PERSONALIZAR LAS PREGUNTAS
    ========================================= */

    function cuestionario(panel) {

        const preguntas = [
            {
                pregunta: "¿Cómo se llama tu pequeño enamorado?",
                opciones: [
                    "Suricatin",
                    "Rodolfo",
                    "Papá Noel"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Para quién fue creado este calendario?",
                opciones: [
                    "Para los renos",
                    "Para Tamalito",
                    "Para los duendes"
                ],
                correcta: 1
            },
            {
                pregunta: "¿Cuántas sorpresas tiene nuestra Navidad?",
                opciones: ["12", "31", "24"],
                correcta: 2
            },
            {
                pregunta: "¿Qué día llega nuestro gran regalo?",
                opciones: [
                    "24 de diciembre",
                    "1 de enero",
                    "14 de febrero"
                ],
                correcta: 0
            },
            {
                pregunta: "¿Qué quiere Suricatin regalarte?",
                opciones: [
                    "Una montaña de nieve",
                    "Muchos momentos bonitos",
                    "Una escoba"
                ],
                correcta: 1
            }
        ];

        let indice = 0;
        let puntos = 0;
        let espera = null;

        limpieza = () => clearTimeout(espera);

        function mostrarPregunta() {

            if (indice === preguntas.length) {

                finalizarJuego(
                    panel,
                    18,
                    "Vale por una cita romántica 💕",
                    `Acertaste ${puntos} de ${preguntas.length} preguntas. Gracias por jugar conmigo, mi Tamalito.`
                );

                return;
            }

            const pregunta = preguntas[indice];

            panel.innerHTML = `
                <h3>¿Cuánto nos conocemos?</h3>
                <div class="juego-info">
                    Pregunta ${indice + 1} de ${preguntas.length}
                </div>
                <p class="quiz-pregunta"></p>
                <div class="quiz-respuestas"></div>
                <p class="quiz-mensaje"></p>
            `;

            panel.querySelector(".quiz-pregunta")
                .textContent = pregunta.pregunta;

            const respuestas = panel.querySelector(
                ".quiz-respuestas"
            );

            pregunta.opciones.forEach((opcion, i) => {

                const boton =
                    document.createElement("button");

                boton.className = "quiz-opcion";

                boton.textContent = opcion;

                boton.onclick = () => {

                    respuestas.querySelectorAll("button")
                        .forEach(b => b.disabled = true);

                    const correcta = i === pregunta.correcta;

                    if (correcta) puntos++;

                    boton.style.background = correcta
                        ? "#b8d1a9"
                        : "#e9b9ae";

                    panel.querySelector(".quiz-mensaje")
                        .textContent = correcta
                            ? "¡Correcto, mi amor! ❤️"
                            : "No pasa nada, mi Tamalito. 💕";

                    if (correcta) celebrar(8);

                    espera = setTimeout(() => {

                        indice++;

                        mostrarPregunta();

                    }, 1000);
                };

                respuestas.appendChild(boton);
            });
        }

        mostrarPregunta();
    }

    /* =========================================
       DIA 21 - ATRAPA MI CORAZON
    ========================================= */

    function atraparCorazones(panel) {

        let puntos = 0;
        let intervalo = null;
        let creador = null;
        let tiempoFinal = null;
        let activo = false;

        const pendientes = new Set();

        limpieza = () => {

            activo = false;

            clearInterval(intervalo);

            clearInterval(creador);

            pendientes.forEach(clearTimeout);

            pendientes.clear();
        };

        panel.innerHTML = `
            <h3>Atrapa mi corazón</h3>
            <p>
                Atrapa 15 corazones en 30 segundos.
                ¡No dejes escapar nuestro amor!
            </p>
            <div class="juego-info marcador">
                Corazones: 0/15 · Tiempo: 30 s
            </div>
            <div class="corazones-zona"></div>
            <button class="juego-boton iniciar">
                Comenzar
            </button>
        `;

        const zona = panel.querySelector(".corazones-zona");

        const marcador = panel.querySelector(".marcador");

        const iniciar = panel.querySelector(".iniciar");

        function actualizar() {

            const segundos = Math.max(
                0,
                Math.ceil((tiempoFinal - Date.now()) / 1000)
            );

            marcador.textContent =
                `Corazones: ${puntos}/15 · Tiempo: ${segundos} s`;

            if (segundos === 0 && activo) {

                limpiarJuego();

                zona.innerHTML = "";

                iniciar.disabled = false;

                iniciar.textContent = "Volver a intentar";

                marcador.textContent =
                    `Conseguiste ${puntos} corazones. ¡Inténtalo otra vez!`;
            }
        }

        function crearCorazon() {

            if (!activo) return;

            const corazon = document.createElement("button");

            corazon.className = "corazon-juego";

            corazon.textContent =
                ["❤️", "💗", "💕", "💖"][
                    Math.floor(Math.random() * 4)
                ];

            corazon.setAttribute(
                "aria-label",
                "Atrapar corazón"
            );

            corazon.style.left =
                `${Math.random() * Math.max(0, zona.clientWidth - 50)}px`;

            corazon.style.top =
                `${Math.random() * Math.max(0, zona.clientHeight - 50)}px`;

            zona.appendChild(corazon);

            const demora = setTimeout(() => {

                corazon.remove();

                pendientes.delete(demora);

            }, 1600);

            pendientes.add(demora);

            corazon.onclick = () => {

                if (!activo) return;

                clearTimeout(demora);

                pendientes.delete(demora);

                corazon.remove();

                puntos++;

                actualizar();

                if (puntos >= 15) {

                    finalizarJuego(
                        panel,
                        21,
                        "Vale por un regalo misterioso 🎁",
                        "Atrapaste todos los corazones, pero el mío ya era tuyo."
                    );
                }
            };
        }

        iniciar.onclick = () => {

            limpiarJuego();

            puntos = 0;

            activo = true;

            zona.innerHTML = "";

            iniciar.disabled = true;

            iniciar.textContent = "¡A jugar!";

            tiempoFinal = Date.now() + 30000;

            limpieza = () => {

                activo = false;

                clearInterval(intervalo);

                clearInterval(creador);

                pendientes.forEach(clearTimeout);

                pendientes.clear();
            };

            intervalo = setInterval(actualizar, 200);

            creador = setInterval(crearCorazon, 650);

            crearCorazon();

            actualizar();
        };
    }

    /* =========================================
       DIA 23 - ROMPECABEZAS
    ========================================= */

    function rompecabezas(panel) {

        const dibujo = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 300 300">

                <rect width="300" height="300"
                      fill="#f7e4bd"/>

                <path
                    d="M150 250
                       C20 170 20 65 95 65
                       Q135 65 150 110
                       Q165 65 205 65
                       C280 65 280 170 150 250Z"
                    fill="#ac2920"/>

                <text x="150" y="155"
                      fill="#fff1d2"
                      text-anchor="middle"
                      font-family="Georgia"
                      font-size="24">
                    Suricatin
                </text>

                <text x="150" y="185"
                      fill="#fff1d2"
                      text-anchor="middle"
                      font-size="20">
                    +
                </text>

                <text x="150" y="215"
                      fill="#fff1d2"
                      text-anchor="middle"
                      font-family="Georgia"
                      font-size="24">
                    Tamalito
                </text>
            </svg>
        `;

        const imagen = "data:image/svg+xml;charset=utf-8,"
            + encodeURIComponent(dibujo);

        const piezas = [0,1,2,3,4,5,6,7,8];

        let movimientos = 0;

        function vecinos(posicion) {

            return piezas.map((_, i) => i).filter(i => {

                const fila = Math.floor(i / 3);

                const columna = i % 3;

                return Math.abs(
                    fila - Math.floor(posicion / 3)
                ) + Math.abs(
                    columna - posicion % 3
                ) === 1;
            });
        }

        function intercambiar(a, b) {

            [piezas[a], piezas[b]] =
                [piezas[b], piezas[a]];
        }

        // Mezcla mediante movimientos válidos.
        // Así el rompecabezas siempre tiene solución.

        do {

            let anterior = -1;

            for (let i = 0; i < 30; i++) {

                const vacia = piezas.indexOf(8);

                const opciones = vecinos(vacia)
                    .filter(n => n !== anterior);

                const destino = opciones[
                    Math.floor(Math.random() * opciones.length)
                ];

                intercambiar(vacia, destino);

                anterior = vacia;
            }

        } while (piezas.every((p, i) => p === i));

        panel.innerHTML = `
            <h3>Reconstruye nuestro amor</h3>
            <p>
                Desliza las piezas junto al espacio vacío
                hasta completar nuestro corazón.
            </p>

            <div class="juego-info movimientos">
                Movimientos: 0
            </div>

            <div class="puzzle-tablero"></div>

            <p>Imagen que debes reconstruir:</p>

            <img class="puzzle-referencia"
                 alt="Corazón de Suricatin y Tamalito"
                 style="width:90px;border-radius:10px">
        `;

        panel.querySelector(".puzzle-referencia")
            .src = imagen;

        const tablero = panel.querySelector(
            ".puzzle-tablero"
        );

        function dibujar() {

            tablero.innerHTML = "";

            panel.querySelector(".movimientos")
                .textContent = `Movimientos: ${movimientos}`;

            piezas.forEach((pieza, posicion) => {

                const boton = document.createElement("button");

                boton.className = "puzzle-pieza";

                if (pieza === 8) {

                    boton.classList.add("vacia");

                    boton.disabled = true;

                } else {

                    boton.style.backgroundImage =
                        `url("${imagen}")`;

                    boton.style.backgroundPosition =
                        `${(pieza % 3) * 50}% ${Math.floor(pieza / 3) * 50}%`;

                    boton.setAttribute(
                        "aria-label",
                        `Pieza ${pieza + 1}`
                    );

                    boton.onclick = () => {

                        const vacia = piezas.indexOf(8);

                        if (!vecinos(vacia).includes(posicion)) {
                            return;
                        }

                        intercambiar(vacia, posicion);

                        movimientos++;

                        if (piezas.every((p, i) => p === i)) {

                            finalizarJuego(
                                panel,
                                23,
                                "Vale por un abrazo infinito 🫂",
                                "Cada pieza es importante, como cada momento que compartimos."
                            );

                        } else {

                            dibujar();
                        }
                    };
                }

                tablero.appendChild(boton);
            });
        }

        dibujar();
    }

    /* =========================================
       DIA 24 - NUESTRA HISTORIA
    ========================================= */

    function historiaFinal(panel) {

        const escenas = [
            {
                icono: "✨",
                titulo: "Había una vez...",
                texto: "Un pequeño Suricatin que encontró a alguien muy especial en su camino."
            },
            {
                icono: "🧸💕",
                titulo: "Y apareció Tamalito",
                texto: "Desde entonces comenzaron a compartir sonrisas, aventuras y momentos que se volvieron recuerdos."
            },
            {
                icono: "🌙",
                titulo: "Nuestra pequeña historia",
                texto: "Entre días bonitos y otros difíciles, aprendieron que compartir el camino era algo maravilloso."
            },
            {
                icono: "🎄",
                titulo: "Nuestra Navidad",
                texto: "Suricatin quiso preparar 24 sorpresas para recordarle a Tamalito lo especial que es."
            },
            {
                icono: "💌",
                titulo: "Y todavía queda mucho por vivir...",
                texto: "Porque este calendario termina hoy, pero nuestra historia continúa. Feliz Navidad, mi amor."
            }
        ];

        let indice = 0;

        function mostrarEscena() {

            const escena = escenas[indice];

            panel.innerHTML = `
                <div class="historia-escena">
                    <div class="historia-icono">
                        ${escena.icono}
                    </div>
                    <h3>${escena.titulo}</h3>
                    <p>${escena.texto}</p>
                    <small>
                        Capítulo ${indice + 1} de ${escenas.length}
                    </small>
                </div>

                <button class="juego-boton continuar">
                    ${indice === escenas.length - 1
                        ? "Nuestro próximo capítulo ❤️"
                        : "Continuar nuestra historia"}
                </button>
            `;

            panel.querySelector(".continuar")
                .onclick = () => {

                    indice++;

                    celebrar(20);

                    if (indice < escenas.length) {

                        mostrarEscena();

                    } else {

                        finalizarJuego(
                            panel,
                            24,
                            "24 días, un solo amor ❤️",
                            "Feliz Navidad, Tamalito. Gracias por ser parte de mi historia. Con todo mi amor, tu Suricatin."
                        );

                        celebrar(100);
                    }
                };
        }

        mostrarEscena();
    }

    /* =========================================
       ABRIR CADA MINIJUEGO
    ========================================= */

    function iniciarJuego(dia, panel) {

        limpiarJuego();

        if (
            !PREVIEW &&
            (
                !estaAbierto(dia) ||
                fechaPeru() < fechaRegalo(dia)
            )
        ) {

            panel.textContent =
                "Este juego todavía está bloqueado.";

            return;
        }

        switch (dia) {

            case 9:
                memoria(panel);
                break;

            case 13:
                ruleta(panel);
                break;

            case 18:
                cuestionario(panel);
                break;

            case 21:
                atraparCorazones(panel);
                break;

            case 23:
                rompecabezas(panel);
                break;

            case 24:
                historiaFinal(panel);
                break;
        }
    }

    /* =========================================
       INTEGRACION CON LAS SORPRESAS
    ========================================= */

    const mostrarOriginal = window.mostrarModal;

    window.mostrarModal = function(
        icono,
        fecha,
        titulo,
        mensaje,
        regalo = {}
    ) {

        limpiarJuego();

        mostrarOriginal(
            icono,
            fecha,
            titulo,
            mensaje,
            regalo
        );

        const dia = Number(
            String(fecha).match(/\d+/)?.[0]
        );

        if (!JUEGOS[dia]) return;

        // Solo insertar el juego cuando se haya
        // revelado el regalo real.

        if (regalo !== REGALOS[dia]) return;

        if (!PREVIEW && !estaAbierto(dia)) return;

        const multimedia = document.getElementById(
            "modalMultimedia"
        );

        const panel = document.createElement("div");

        panel.className = "juego-panel";

        panel.innerHTML = `
            <h3>${JUEGOS[dia]}</h3>

            <p>
                Tu Suricatin preparó una experiencia
                especial para ti.
            </p>

            <button class="juego-boton">
                ${dia === 24
                    ? "Descubrir nuestra historia"
                    : "Comenzar a jugar 🎮"}
            </button>
        `;

        panel.querySelector("button").onclick = () => {
            iniciarJuego(dia, panel);
        };

        multimedia.appendChild(panel);
    };

    /* =========================================
       LIMPIAR JUEGOS AL CERRAR EL REGALO
    ========================================= */

    const observador = new MutationObserver(() => {

        const modal = document.getElementById("modal");

        if (!modal.classList.contains("visible")) {

            limpiarJuego();
        }
    });

    observador.observe(
        document.getElementById("modal"),
        {
            attributes: true,
            attributeFilter: ["class"]
        }
    );

    /* =========================================
       COLECCION DE PREMIOS
    ========================================= */

    function instalarColeccion() {

        let controles = document.querySelector(
            ".controles-navidad"
        );

        if (!controles) {

            controles = document.createElement("div");

            controles.className = "controles-navidad";

            document.body.appendChild(controles);
        }

        const boton = document.createElement("button");

        boton.className = "control-navidad";

        boton.textContent = "🏆";

        boton.title = "Mis premios de amor";

        boton.setAttribute(
            "aria-label",
            "Mis premios de amor"
        );

        boton.onclick = () => {

            mostrarOriginal(
                "🏆",
                "NUESTRA COLECCIÓN",
                "Mis premios de amor",
                "Todos los premios que has ganado jugando con tu Suricatin."
            );

            const multimedia = document.getElementById(
                "modalMultimedia"
            );

            const premios = obtenerPremios();

            if (!premios.length) {

                const texto = document.createElement("p");

                texto.textContent =
                    "Aún no tienes premios. Pronto comenzará nuestra aventura.";

                multimedia.appendChild(texto);

                return;
            }

            premios.sort((a, b) => a.dia - b.dia);

            premios.forEach(premio => {

                const item = document.createElement("div");

                item.className = "premio-item";

                const titulo = document.createElement("strong");

                titulo.textContent = premio.premio;

                const fecha = document.createElement("p");

                fecha.textContent =
                    `Ganado en el regalo del día ${premio.dia}`;

                item.append(titulo, fecha);

                multimedia.appendChild(item);
            });
        };

        controles.appendChild(boton);
    }

    instalarColeccion();

    console.log(
        "Hasta el 24 - Minijuegos instalados."
    );

})();
