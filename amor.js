
(() => {

    "use strict";

    /* =========================================
       HASTA EL 24 - VERSION 7.0
       NUESTRO PEQUENO MUNDO DE AMOR
    ========================================= */

    const CONFIG = {
        inicio: "2026-03-14",
        horaInicio: "00:00:00",
        pareja: "stickers/PAREJA.png",
        abrazo: "stickers/Abrazo navideño entre amigos-2.png",
        besitos: "stickers/Suricata y tamalito celebran la Navidad-4.png",
        navidad: "stickers/Suricatin y Tamalito junto al árbol de Navidad-6.png"
    };

    const FRASES = [

        "Eres mi regalito favorito de Navidad.",
        "Te amo de aquí hasta las estrellitas.",
        "Tu Suricatin siempre tendrá besitos para ti.",
        "Mi momento favorito es cuando estamos juntitos.",
        "Que nunca nos falten aventuras ni abrazos.",
        "Feliz vida juntos, mi Tamalito preciado.",
        "Gracias por formar parte de mi historia.",
        "Contigo quiero crear muchísimos recuerdos.",
        "Te mando un abracito lleno de amor.",
        "Mi Navidad es más bonita contigo.",
        "Suricatin y Tamalito, un pequeño gran amor.",
        "Que nuestros sueños sigan creciendo juntos.",
        "Hoy también tienes besitos ilimitados.",
        "Eres una parte muy bonita de mis días.",
        "Nuestra historia es mi cuento favorito.",
        "Quiero seguir celebrando la vida contigo."

    ];

    const estilos = document.createElement("style");

    estilos.textContent = `

        .amor-seccion {
            max-width: 1200px;
            padding: 25px 20px;
            margin: 30px auto;
        }

        .amor-titulo {
            text-align: center;
            color: #f5e6d0;
            font-family: Georgia, serif;
            font-size: clamp(30px, 5vw, 48px);
        }

        .amor-subtitulo {
            text-align: center;
            color: #e6c982;
            font-size: 12px;
            letter-spacing: 2px;
        }

        .amor-contenedor {
            display: grid;
            grid-template-columns: 1.3fr 1fr;
            gap: 18px;
        }

        .amor-tarjeta {
            position: relative;
            padding: 25px 20px;
            border: 2px solid #cba65c;
            border-radius: 22px;
            background: linear-gradient(
                145deg, #304b30, #172c1d
            );
            color: #f5e6d0;
            text-align: center;
            overflow: hidden;
            box-shadow: 0 10px 30px #0003;
        }

        .amor-tarjeta h3 {
            font-family: Georgia, serif;
            font-size: 27px;
            color: #f7dda3;
        }

        .amor-foto {
            display: block;
            width: 100%;
            max-height: 220px;
            object-fit: contain;
            border-radius: 15px;
            margin: 15px auto;
        }

        .amor-numeros {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
            margin: 20px 0;
        }

        .amor-unidad {
            border: 1px solid #d7b86b66;
            padding: 14px 3px;
            border-radius: 12px;
            background: #ffffff0a;
        }

        .amor-unidad strong {
            font-family: Georgia, serif;
            font-size: clamp(24px, 4vw, 38px);
            color: #f2d28a;
            display: block;
        }

        .amor-unidad small {
            font-size: 10px;
            letter-spacing: 1px;
        }

        .amor-total {
            font-family: Georgia, serif;
            color: #e9cb85;
            font-size: 18px;
        }

        .amor-boton {
            border: 1px solid #d9bb79;
            border-radius: 30px;
            padding: 13px 24px;
            background: #aa291f;
            color: #fff2d9;
            cursor: pointer;
            font-family: inherit;
            font-weight: 600;
        }

        /* BOLA MAGICA */

        .bola-escenario {
            position: relative;
            width: min(270px, 100%);
            margin: 20px auto;
        }

        .bola-cristal {
            position: relative;
            overflow: hidden;
            border-radius: 50%;
            aspect-ratio: 1;
            border: 5px solid #cbb775;
            background: radial-gradient(
                circle at 30% 20%,
                #fff6d9,
                #a5bca0
            );
            box-shadow:
                inset 0 0 25px #ffffff88,
                0 0 30px #e2c37566;
            cursor: pointer;
            padding: 0;
            display: block;
            width: 100%;
        }

        .bola-cristal img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .bola-cristal::after {
            content: "";
            position: absolute;
            left: 13%;
            top: 10%;
            width: 25%;
            height: 35%;
            background: #ffffff44;
            border-radius: 50%;
            transform: rotate(35deg);
            pointer-events: none;
        }

        .bola-base {
            background: linear-gradient(
                #e3bc6b, #805922
            );
            width: 85%;
            margin: -15px auto 0;
            position: relative;
            padding: 20px 6px;
            color: #fff2d9;
            border-radius: 12px 12px 22px 22px;
            font-family: Georgia, serif;
            border: 2px solid #f0d89c;
            box-shadow: 0 8px 15px #0003;
        }

        .bola-nieve {
            position: absolute;
            top: -12px;
            color: white;
            pointer-events: none;
            animation: bola-caer linear forwards;
            z-index: 5;
        }

        @keyframes bola-caer {
            to {
                transform: translateY(290px) rotate(360deg);
                opacity: .3;
            }
        }

        .bola-mensaje {
            min-height: 85px;
            border: 1px dashed #d1b778;
            background: #ffffff0c;
            border-radius: 15px;
            padding: 18px 12px;
            margin: 15px 0;
            font-family: Georgia, serif;
            font-size: 19px;
            line-height: 1.5;
        }

        .bola-agitada {
            animation: bola-agitar .6s ease;
        }

        @keyframes bola-agitar {
            0%,100% { transform: rotate(0); }
            25% { transform: rotate(-6deg); }
            75% { transform: rotate(6deg); }
        }

        @media (max-width: 750px) {
            .amor-contenedor {
                grid-template-columns: 1fr;
            }

            .amor-tarjeta {
                padding: 20px 12px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .bola-nieve,
            .bola-agitada {
                animation: none;
            }
        }

    `;

    document.head.appendChild(estilos);

    /* =========================================
       CONTADOR DE LA RELACION
    ========================================= */

    function sumarMeses(fecha, cantidad) {

        const resultado = new Date(fecha);

        const dia = resultado.getUTCDate();

        resultado.setUTCDate(1);

        resultado.setUTCMonth(
            resultado.getUTCMonth() + cantidad
        );

        const ultimoDia = new Date(Date.UTC(
            resultado.getUTCFullYear(),
            resultado.getUTCMonth() + 1,
            0
        )).getUTCDate();

        resultado.setUTCDate(
            Math.min(dia, ultimoDia)
        );

        return resultado;
    }

    function calcularTiempo() {

        const inicio = new Date(
            `${CONFIG.inicio}T${CONFIG.horaInicio}-05:00`
        );

        const ahora = new Date();

        if (
            !Number.isFinite(inicio.getTime()) ||
            ahora < inicio
        ) return {
            anios: 0,
            meses: 0,
            dias: 0,
            horas: 0,
            minutos: 0,
            segundos: 0,
            totalDias: 0
        };

        const totalDias = Math.floor(
            (ahora - inicio) / 86400000
        );

        let mesesTotales = (
            ahora.getUTCFullYear() -
            inicio.getUTCFullYear()
        ) * 12
        + ahora.getUTCMonth()
        - inicio.getUTCMonth();

        while (
            sumarMeses(inicio, mesesTotales) > ahora
        ) {
            mesesTotales--;
        }

        const referencia = sumarMeses(
            inicio,
            mesesTotales
        );

        const restante = Math.floor(
            (ahora - referencia) / 1000
        );

        return {

            anios: Math.floor(mesesTotales / 12),

            meses: mesesTotales % 12,

            dias: Math.floor(restante / 86400),

            horas: Math.floor(restante / 3600) % 24,

            minutos: Math.floor(restante / 60) % 60,

            segundos: restante % 60,

            totalDias: totalDias

        };
    }

    function actualizarContadorAmor() {

        const tiempo = calcularTiempo();

        Object.entries(tiempo).forEach(
            ([clave, valor]) => {

                const elemento = document.getElementById(
                    `amor-${clave}`
                );

                if (elemento) {

                    elemento.textContent =
                        String(valor).padStart(2, "0");

                }
            }
        );

        const total = document.getElementById(
            "amor-total-texto"
        );

        if (total) {

            total.textContent =
                `${tiempo.totalDias} días compartiendo nuestra historia. ❤️`;
        }
    }

    /* =========================================
       BOLA MAGICA DE NAVIDAD
    ========================================= */

    function activarBola() {

        const bola = document.getElementById(
            "bolaCristal"
        );

        const mensaje = document.getElementById(
            "bolaMensaje"
        );

        if (!bola || !mensaje) return;

        const indice = Math.floor(
            Math.random() * FRASES.length
        );

        mensaje.textContent = FRASES[indice];

        bola.classList.remove("bola-agitada");

        void bola.offsetWidth;

        bola.classList.add("bola-agitada");

        bola.querySelectorAll(".bola-nieve")
            .forEach(n => n.remove());

        for (let i = 0; i < 35; i++) {

            const copo = document.createElement("span");

            copo.className = "bola-nieve";

            copo.textContent = i % 2 ? "❄" : "✦";

            copo.style.left =
                `${Math.random() * 100}%`;

            copo.style.fontSize =
                `${8 + Math.random() * 13}px`;

            copo.style.animationDuration =
                `${2 + Math.random() * 3}s`;

            copo.style.animationDelay =
                `${Math.random() * 1.5}s`;

            bola.appendChild(copo);

            setTimeout(() => copo.remove(), 7000);
        }

        if (typeof lanzarCorazones === "function") {
            lanzarCorazones(20);
        }
    }

    /* =========================================
       INSTALAR NUEVA SECCION
    ========================================= */

    function instalarAmor() {

        if (document.getElementById("nuestroAmor")) {
            return;
        }

        const seccion = document.createElement("section");

        seccion.id = "nuestroAmor";

        seccion.className = "amor-seccion";

        seccion.innerHTML = `

            <p class="amor-subtitulo">
                NUESTRA HISTORIA CONTINUA
            </p>

            <h2 class="amor-titulo">
                Feliz vida juntos
            </h2>

            <div class="amor-contenedor">

                <article class="amor-tarjeta">

                    <h3>Nuestro tiempo juntos</h3>

                    <img
                        class="amor-foto"
                        src="${CONFIG.pareja}"
                        alt="Suricatin y Tamalito">

                    <p>
                        Desde el día que comenzó
                        nuestra pequeña aventura.
                    </p>

                    <div class="amor-numeros">

                        ${[
                            ["anios", "AÑOS"],
                            ["meses", "MESES"],
                            ["dias", "DÍAS"],
                            ["horas", "HORAS"],
                            ["minutos", "MINUTOS"],
                            ["segundos", "SEGUNDOS"]
                        ].map(([clave, etiqueta]) => `

                            <div class="amor-unidad">

                                <strong id="amor-${clave}">
                                    00
                                </strong>

                                <small>${etiqueta}</small>

                            </div>

                        `).join("")}

                    </div>

                    <p class="amor-total"
                       id="amor-total-texto"></p>

                    <p>
                        Y todavía nos quedan muchísimas
                        aventuras por vivir.
                    </p>

                </article>

                <article class="amor-tarjeta">

                    <h3>Mi bola mágica de Navidad</h3>

                    <div class="bola-escenario">

                        <button class="bola-cristal"
                                id="bolaCristal"
                                aria-label="Agitar bola mágica">

                            <img
                                src="${CONFIG.pareja}"
                                alt="Nuestra bola navideña">

                        </button>

                        <div class="bola-base">
                            SURICATIN & TAMALITO
                        </div>

                    </div>

                    <div class="bola-mensaje"
                         id="bolaMensaje"
                         aria-live="polite">

                        Agita nuestra bolita mágica
                        para descubrir un mensaje.

                    </div>

                    <button
                        class="amor-boton"
                        id="agitarBola">

                        Agitar mi bolita ✨

                    </button>

                </article>

            </div>

        `;

        document.querySelector("footer")
            .before(seccion);

        seccion.querySelectorAll("img")
            .forEach(img => {

                img.onerror = () => {

                    img.onerror = null;

                    img.src = "stickers/PORTADA.png";
                };
            });

        document.getElementById("bolaCristal")
            .onclick = activarBola;

        document.getElementById("agitarBola")
            .onclick = activarBola;

        actualizarContadorAmor();

        setInterval(
            actualizarContadorAmor,
            1000
        );
    }

    instalarAmor();

    console.log(
        "Hasta el 24 - Contador y bola mágica instalados."
    );

})();
