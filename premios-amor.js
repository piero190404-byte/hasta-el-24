
(() => {

    "use strict";

    if (
        document.getElementById("premiosAmor")
    ) return;

    const css = document.createElement("style");

    css.textContent = `

        .pa-entrada {
            max-width:1100px;
            margin:25px auto;
            padding:28px 20px;
            text-align:center;
            background:linear-gradient(
                135deg,#465637,#223b2b
            );
            border:2px solid #d4b36d;
            color:#fff0d5;
            border-radius:24px;
        }

        .pa-entrada h2 {
            color:#f2d491;
            font-family:Georgia,serif;
            font-size:clamp(28px,5vw,42px);
        }

        .pa-saldo {
            display:inline-block;
            background:#e8c77e;
            color:#704426;
            font-size:23px;
            font-weight:bold;
            border-radius:25px;
            padding:12px 25px;
            margin:15px;
        }

        .pa-grid {
            display:grid;
            grid-template-columns:repeat(2,1fr);
            gap:15px;
        }

        .pa-card {
            padding:25px 12px;
            background:#fff0d5;
            color:#833a2c;
            border:2px solid #cca866;
            border-radius:20px;
            box-shadow:0 8px 18px #0003;
        }

        .pa-icono {
            font-size:65px;
            display:block;
            margin-bottom:12px;
        }

        .pa-card h3 {
            font-size:24px;
            color:#8c5328;
        }

        .pa-btn {
            padding:13px 18px;
            border-radius:25px;
            border:1px solid #d3ae68;
            background:#aa3328;
            color:#fff3dc;
            font:inherit;
            font-weight:bold;
            cursor:pointer;
            margin:6px;
        }

        .pa-btn:disabled {
            background:#d9c9a8;
            color:#89734d;
            cursor:default;
        }

        .pa-mensaje {
            min-height:25px;
            color:#f5d89e;
            font-weight:bold;
        }

        .pa-tabla {
            width:100%;
            margin:20px 0;
            border-collapse:collapse;
            font-size:14px;
        }

        .pa-tabla td {
            padding:10px 6px;
            border-bottom:1px solid #ffffff25;
            text-align:left;
        }

        .pa-tabla td:last-child {
            text-align:right;
            color:#f5d493;
            font-weight:bold;
        }

        .pa-entrada details {
            margin-top:18px;
        }

        .pa-entrada summary {
            cursor:pointer;
            color:#f5d493;
        }

        @media(max-width:650px) {
            .pa-grid {
                grid-template-columns:1fr;
            }

            .pa-entrada {
                margin:20px 10px;
                padding:20px 12px;
            }
        }

    `;

    document.head.appendChild(css);

    const entrada =
        document.createElement("section");

    entrada.id = "premiosAmor";

    entrada.className = "pa-entrada";

    entrada.innerHTML = `

        <small>REGALITOS DE TU SURICATIN</small>

        <h2>🪙 Nuestra bóveda del amor</h2>

        <p>
            Mi Tamalito merece muchos regalitos.
            Aquí podrás conseguir más Suricoins
            para nuestra casita y vestuario.
        </p>

        <div class="pa-saldo" id="paSaldo">
            🪙 Cargando...
        </div>

        <div class="pa-grid">

            <article class="pa-card">

                <span class="pa-icono">🎁</span>

                <small>REGALITO EXTRAORDINARIO</small>

                <h3>500 Suricoins</h3>

                <p>
                    Un regalito de tu Suricatin,
                    para que compres las cositas
                    que más te gusten.
                </p>

                <button class="pa-btn"
                    id="paEspecial">

                    Reclamar mi regalito ❤️

                </button>

            </article>

            <article class="pa-card">

                <span class="pa-icono">🧰</span>

                <small>COFRE DIARIO DEL AMOR</small>

                <h3>50 Suricoins</h3>

                <p>
                    Una pequeña sorpresita
                    que puedes recibir todos los días.
                </p>

                <button class="pa-btn"
                    id="paDiario">

                    Abrir mi cofre 🪙

                </button>

            </article>

        </div>

        <p class="pa-mensaje"
            id="paMensaje"
            aria-live="polite"></p>

        <details>

            <summary>
                ¿Cómo consigo más Suricoins?
            </summary>

            <table class="pa-tabla">

                <tr>
                    <td>Visitar nuestra casita</td>
                    <td>40 SC diarios</td>
                </tr>

                <tr>
                    <td>Cuidar a Suricatin</td>
                    <td>40 SC diarios</td>
                </tr>

                <tr>
                    <td>Abrir un regalo</td>
                    <td>35 SC</td>
                </tr>

                <tr>
                    <td>Recuperar un regalo olvidado</td>
                    <td>+25 SC</td>
                </tr>

                <tr>
                    <td>Minijuegos del calendario</td>
                    <td>75 SC</td>
                </tr>

                <tr>
                    <td>Jugar en el Arcade</td>
                    <td>Hasta 100 SC por partida</td>
                </tr>

                <tr>
                    <td>Cofre del amor</td>
                    <td>50 SC diarios</td>
                </tr>

            </table>

        </details>

        <button class="pa-btn" id="paTienda">
            🛍️ Visitar nuestra casita
        </button>

    `;

    const ref =

        document.getElementById("swEntry") ||

        document.getElementById("baulEntrada") ||

        document.querySelector(".final-nav");

    if (ref) {

        ref.after(entrada);

    } else {

        document.body.appendChild(entrada);
    }

    function actualizar() {

        if (
            typeof window.SurimundoEstadoPremios
            !== "function"
        ) {

            entrada.querySelector("#paSaldo")
                .textContent =
                "Conexión con Surimundo pendiente";

            entrada.querySelector("#paEspecial")
                .disabled = true;

            entrada.querySelector("#paDiario")
                .disabled = true;

            return;
        }

        const estado =
            window.SurimundoEstadoPremios();

        entrada.querySelector("#paSaldo")
            .textContent =
            `🪙 ${estado.saldo} Suricoins`;

        const especial =
            entrada.querySelector("#paEspecial");

        especial.disabled = estado.especial;

        especial.textContent = estado.especial

            ? "✓ Regalito recibido"

            : "Reclamar 500 Suricoins ❤️";

        const diario =
            entrada.querySelector("#paDiario");

        diario.disabled = estado.diario;

        diario.textContent = estado.diario

            ? "✓ Vuelve mañana, mi amor"

            : "Abrir mi cofre diario 🪙";
    }

    function reclamar(tipo) {

        const funcion = tipo === "especial"

            ? window.SurimundoRegaloEspecial

            : window.SurimundoCofreDiario;

        if (typeof funcion !== "function") return;

        const resultado = funcion();

        const mensaje =
            entrada.querySelector("#paMensaje");

        if (resultado.ok) {

            mensaje.textContent =

                `¡Sorpresita! Recibiste ${resultado.monedas} Suricoins. ` +

                "Disfrútalos, mi Tamalito preciado. ❤️";

            if (
                typeof lanzarCorazones === "function"
            ) {

                lanzarCorazones(50);
            }

        } else {

            mensaje.textContent =
                "Ya recibiste este regalito.";
        }

        actualizar();
    }

    entrada.querySelector("#paEspecial")
        .onclick = () => reclamar("especial");

    entrada.querySelector("#paDiario")
        .onclick = () => reclamar("diario");

    entrada.querySelector("#paTienda")
        .onclick = () => {

            const casa =
                document.getElementById("swEntry");

            if (!casa) return;

            const boton =
                casa.querySelector("button");

            if (boton) {

                boton.click();

            } else {

                casa.scrollIntoView({
                    behavior:"smooth"
                });
            }
        };

    const nav =
        document.querySelector(".final-nav-interior");

    if (nav) {

        const b = document.createElement("button");

        b.className = "final-nav-boton";

        b.textContent = "🪙 Premios";

        b.onclick = () => {

            entrada.scrollIntoView({
                behavior:"smooth"
            });
        };

        nav.appendChild(b);
    }

    /* ESTILO PARA REGALOS RECUPERABLES */

    const estiloPuertas =
        document.createElement("style");

    estiloPuertas.textContent = `

        .puerta.recuperable {

            border:2px solid #e3acbb !important;

            background:linear-gradient(
                145deg,#993c4d,#632c3b
            ) !important;

            box-shadow:0 0 14px #dc688955;

            cursor:pointer;

            color:#fff0d8;

        }

        .puerta.recuperable .estado {

            font-size:22px;

        }

    `;

    document.head.appendChild(estiloPuertas);

    window.addEventListener(

        "surimundo:wardrobeChanged",

        actualizar

    );

    setInterval(actualizar, 3000);

    actualizar();

    console.log(
        "V15.0 - Bóveda del amor instalada."
    );

})();
