
/* =========================================
   HASTA EL 24 - VERSION 2.0
   EXPERIENCIA INTERACTIVA
========================================= */

(() => {

    "use strict";

    const CONFIG = {
        musica: "musica/navidad.mp3",
        sticker: "stickers/pareja.png",
        volumen: 0.25,
        nombre: "Tamalito"
    };

    const PREVIEW =
        new URLSearchParams(window.location.search)
            .get("preview") === "1";

    const abrirOriginal = window.abrirRegalo;
    const cerrarOriginal = window.cerrarModal;

    const modal = document.getElementById("modal");
    const carta = modal.querySelector(".carta");

    let aperturaActiva = false;
    let temporizador = null;

    /* =====================================
       LUCES NAVIDEÑAS
    ===================================== */

    function instalarLuces() {

        const header = document.querySelector("header");

        const luces = document.createElement("div");

        luces.className = "luces-navidad";

        const colores = [
            "#ff5252",
            "#ffdd70",
            "#8bdf87",
            "#fff3d0"
        ];

        for (let i = 0; i < 32; i++) {

            const luz = document.createElement("span");

            luz.className = "luz-navidad";

            luz.style.setProperty(
                "--color-luz",
                colores[i % colores.length]
            );

            luz.style.setProperty(
                "--retraso",
                `${Math.random() * 2}s`
            );

            luces.appendChild(luz);
        }

        header.appendChild(luces);
    }

    /* =====================================
       MUSICA DE FONDO
    ===================================== */

    function instalarMusica() {

        const audio = new Audio(CONFIG.musica);

        audio.loop = true;
        audio.volume = CONFIG.volumen;
        audio.preload = "none";

        const controles = document.createElement("div");

        controles.className = "controles-navidad";

        const boton = document.createElement("button");

        boton.className = "control-navidad";
        boton.textContent = "🔇";
        boton.title = "Activar música";
        boton.setAttribute("aria-label", "Activar música");

        boton.addEventListener("click", async () => {

            if (audio.paused) {

                try {

                    await audio.play();

                    boton.textContent = "🎵";
                    boton.title = "Pausar música";

                } catch (error) {

                    alert(
                        "La música navideña todavía no está disponible."
                    );
                }

            } else {

                audio.pause();

                boton.textContent = "🔇";
                boton.title = "Activar música";
            }

            boton.setAttribute(
                "aria-label",
                boton.title
            );
        });

        controles.appendChild(boton);

        document.body.appendChild(controles);
    }

    /* =====================================
       STICKER DE LA PAREJA
    ===================================== */

    function instalarSticker() {

        const imagen = new Image();

        imagen.onload = () => {

            imagen.className = "sticker-navideno";

            imagen.alt = "Suricatin y Tamalito";

            const firma = document.querySelector(".firma");

            if (firma) {
                firma.after(imagen);
            }
        };

        imagen.onerror = () => {

            console.info(
                "Sticker pendiente de personalización."
            );
        };

        imagen.src = CONFIG.sticker;
    }

    /* =====================================
       PREVISUALIZACION
       NO MODIFICA EL PROGRESO REAL
    ===================================== */

    function instalarPreview() {

        if (!PREVIEW) return;

        const aviso = document.createElement("div");

        aviso.className = "aviso-preview";

        aviso.textContent =
            "MODO PREVISUALIZACIÓN - Los regalos no se registrarán como abiertos.";

        const salir = document.createElement("a");

        salir.href = window.location.pathname;

        salir.textContent = "Salir";

        aviso.appendChild(salir);

        document.body.prepend(aviso);
    }

    /* =====================================
       REVELAR CONTENIDO DEL REGALO
    ===================================== */

    function revelarRegalo(dia) {

        aperturaActiva = false;

        if (PREVIEW) {

            const regalo = REGALOS[dia];

            mostrarModal(
                regalo.icono,
                `PREVISUALIZACIÓN - DÍA ${dia}`,
                regalo.titulo,
                regalo.mensaje,
                regalo
            );

            lanzarCorazones(dia === 24 ? 100 : 35);

        } else {

            abrirOriginal(dia);

        }

        if (dia === 24 && (PREVIEW || estaAbierto(24))) {

            carta.classList.add("gran-final");

        } else {

            carta.classList.remove("gran-final");
        }
    }

    /* =====================================
       PRESENTAR REGALO CERRADO
    ===================================== */

    function presentarRegalo(dia) {

        if (aperturaActiva) return;

        aperturaActiva = true;

        carta.classList.toggle(
            "gran-final",
            dia === 24
        );

        mostrarModal(

            "✨",

            PREVIEW
                ? `PREVISUALIZACIÓN - DÍA ${dia}`
                : `${dia} DE DICIEMBRE`,

            dia === 24
                ? "El gran regalo de Navidad"
                : "Una sorpresa para ti",

            dia === 24
                ? "Llegó el momento más especial de nuestra Navidad."
                : "Tu Suricatin dejó algo especial dentro de este regalo."

        );

        const multimedia =
            document.getElementById("modalMultimedia");

        multimedia.innerHTML = `
            <div class="regalo-escenario">

                <div
                    class="regalo-caja ${dia === 24 ? "dorado" : ""}"
                    id="cajaInteractiva"
                    role="button"
                    tabindex="0"
                    aria-label="Desenvolver regalo">

                    <div class="regalo-tapa"></div>

                    <div class="regalo-lazo">🎀</div>

                </div>

            </div>
        `;

        const botonOriginal = carta.querySelector(".boton");

        const boton = botonOriginal.cloneNode(true);

        boton.removeAttribute("onclick");

        boton.id = "botonDesenvolver";

        boton.textContent = "Desenvolver mi regalo 🎁";

        botonOriginal.replaceWith(boton);

        const caja = document.getElementById(
            "cajaInteractiva"
        );

        let ejecutado = false;

        const restaurarBoton = () => {

            boton.replaceWith(botonOriginal);
        };

        const desenvolver = () => {

            if (ejecutado) return;

            ejecutado = true;

            boton.disabled = true;

            boton.textContent = "Con mucho amor...";

            caja.classList.add("abriendo");

            lanzarCorazones(dia === 24 ? 80 : 20);

            temporizador = setTimeout(() => {

                temporizador = null;

                restaurarBoton();

                revelarRegalo(dia);

            }, 900);
        };

        boton.addEventListener("click", desenvolver);

        caja.addEventListener("click", desenvolver);

        caja.addEventListener("keydown", e => {

            if (e.key === "Enter" || e.key === " ") {

                e.preventDefault();

                desenvolver();
            }
        });

        /* Recuperar el botón si se cierra antes de abrir */

        window.cerrarModal = function() {

            if (temporizador) {

                clearTimeout(temporizador);

                temporizador = null;
            }

            if (boton.isConnected) {

                restaurarBoton();
            }

            aperturaActiva = false;

            carta.classList.remove("gran-final");

            cerrarOriginal();
        };
    }

    /* =====================================
       INTEGRACION CON EL CALENDARIO
    ===================================== */

    window.abrirRegalo = function(dia) {

        if (PREVIEW) {

            presentarRegalo(dia);

            return;
        }

        if (estaAbierto(dia)) {

            revelarRegalo(dia);

            return;
        }

        if (!estaDisponible(dia)) {

            carta.classList.remove("gran-final");

            abrirOriginal(dia);

            return;
        }

        presentarRegalo(dia);
    };

    /* CIERRE NORMAL DEL MODAL */

    window.cerrarModal = function() {

        carta.classList.remove("gran-final");

        cerrarOriginal();
    };

    /* =====================================
       INICIALIZAR VERSION 2.0
    ===================================== */

    instalarLuces();

    instalarMusica();

    instalarSticker();

    instalarPreview();

    console.log(
        "Hasta el 24 - Edición navideña 2.0"
    );

})();
