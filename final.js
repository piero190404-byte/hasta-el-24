
(() => {

    "use strict";

    /* ==========================================
       HASTA EL 24 - VERSION 9.0 FINAL
       SURICATIN & TAMALITO
    ========================================== */

    const CONFIG_FINAL = {

        inicioRelacion: "2026-03-14",

        nombre: "Tamalito",

        autor: "Suricatin",

        portada: "stickers/PORTADA.png",

        pareja: "stickers/PAREJA.png",

        whatsapp: "",

        bienvenida: true

    };

    /* ==========================================
       PERSONALIZACION DE LOS 24 REGALOS
    ========================================== */

    const MENSAJES = {

        1: {
            titulo: "Bienvenida a nuestra Navidad",
            mensaje: "Mi Tamalito preciado:\n\nHoy comienza una pequeña aventura que preparé especialmente para ti. Quería regalarte algo diferente, algo que te acompañe durante diciembre y que te recuerde cuánto te amo.\n\nCada día encontrarás un pedacito de mi corazón escondido en este calendario. Algunos días habrá cartitas, otros juegos, recuerdos y pequeñas sorpresas.\n\nEspero que disfrutes cada detalle tanto como yo disfruté preparándolo.\n\n¡Feliz vida juntos, mi amor!\n\nTu Suricatin. ❤️"
        },

        2: {
            titulo: "Un abracito para ti",
            mensaje: "Si pudiera estar a tu ladito en este momento, te abrazaría muy fuerte y te llenaría de besitos.\n\nHoy tienes un vale por un abrazo de esos que duran muchísimo y que no queremos que terminen.\n\nGuárdalo para cuando nos encontremos, mi Tamalito."
        },

        3: {
            titulo: "Mi compañero de aventuras",
            mensaje: "Me encanta pensar que nuestra historia comenzó con pequeños momentos que poco a poco se hicieron importantes.\n\nGracias por compartir tus días conmigo, por nuestras conversaciones, nuestras risas y nuestras ocurrencias.\n\nSuricatin y Tamalito todavía tienen muchísimas aventuras por vivir."
        },

        4: {
            titulo: "Un premio escondido",
            mensaje: "Hoy tu Suricatin preparó una tarjeta misteriosa.\n\nDebajo de ella se esconde un regalito que podrás reclamar cuando estemos juntitos.\n\n¡Vamos a descubrir qué te tocó, mi amor!"
        },

        5: {
            titulo: "Una canción para nosotros",
            mensaje: "Hay canciones que, apenas comienzan a sonar, me hacen pensar en ti.\n\nMe recuerdan nuestras conversaciones, nuestros momentos y todas esas pequeñas cosas que hacen bonita nuestra historia.\n\nOjalá podamos seguir encontrando canciones que se conviertan en recuerdos nuestros."
        },

        6: {
            titulo: "Mi regalito favorito",
            mensaje: "Esta Navidad podría preparar muchísimos regalos, pero ninguno sería tan especial como compartir mis momentos contigo.\n\nHoy te regalo un vale por tu chocolate favorito y, por supuesto, muchos besitos de tu Suricatin."
        },

        7: {
            titulo: "Los besitos de Suricatin",
            mensaje: "Mi Tamalito precioso, hoy quiero recordarte que tienes una reserva infinita de besitos.\n\nBesitos para cuando estés feliz, cuando estés triste, cuando me extrañes y también cuando simplemente tengas ganas de recibirlos.\n\n¡Muak, muak, muak!"
        },

        8: {
            titulo: "Dulces sueños, mi amor",
            mensaje: "Cuando llegue la noche, espero que puedas descansar tranquilamente.\n\nImagina a tu Suricatin abrazándote, acomodándote la mantita y dándote un besito en la frente.\n\nQue tengas sueños bonitos, mi Tamalito. Mañana nos espera otra pequeña aventura."
        },

        9: {
            titulo: "El juego de nuestros recuerdos",
            mensaje: "Hoy preparé un pequeño desafío para ti.\n\nTendrás que encontrar las parejas escondidas, así como nosotros nos encontramos en esta vida.\n\nNo importa cuántos intentos necesites. Lo importante es que disfrutes jugando."
        },

        10: {
            titulo: "Una cita pendiente",
            mensaje: "Hoy tienes un vale por una cita conmigo.\n\nPodemos ver películas, comer algo rico, caminar, conversar o simplemente quedarnos abrazaditos.\n\nEl plan puede cambiar, pero mi parte favorita siempre será compartirlo contigo."
        },

        11: {
            titulo: "Nuestros pequeños detalles",
            mensaje: "A veces son las cosas más pequeñas las que terminan convirtiéndose en los recuerdos más bonitos.\n\nUn mensaje inesperado, una sonrisa, una conversación o un abrazo.\n\nGracias por todos esos pequeños detalles que hemos compartido."
        },

        12: {
            titulo: "La mitad de nuestra aventura",
            mensaje: "¡Ya llegamos a la mitad de nuestro calendario!\n\nEspero que estos doce días hayan conseguido regalarte algunas sonrisas.\n\nTodavía nos quedan doce sorpresas y muchísimos besitos por descubrir.\n\nTe amo, mi Tamalito."
        },

        13: {
            titulo: "Nuestra ruleta del amor",
            mensaje: "Hoy dejaremos que nuestra pequeña ruleta decida tu regalito.\n\nPuede tocarte un abrazo, una cita, chocolates o muchísimos besitos.\n\nSea cual sea tu premio, tu Suricatin lo preparó con mucho amor."
        },

        14: {
            titulo: "Felices nueve meses, mi amor",
            mensaje: "Mi Tamalito preciado:\n\nHoy celebramos nueve meses desde que comenzó nuestra pequeña gran historia.\n\nGracias por cada momento compartido, por nuestras aventuras, por las risas y por todo lo que hemos aprendido juntos.\n\nQuiero seguir construyendo recuerdos contigo, aprendiendo a cuidarnos y disfrutando de las pequeñas cosas que hacen especial nuestra relación.\n\nEspero que sigamos celebrando muchos días 14, con nuestros personajes, nuestros abrazos y nuestras ocurrencias.\n\n¡Felices nueve meses y feliz vida juntos!\n\nCon muchísimo amor,\nTu Suricatin. ❤️"
        },

        15: {
            titulo: "Nuestros sueños",
            mensaje: "Me gusta imaginar todas las aventuras que todavía nos esperan.\n\nLugares por conocer, comidas por probar, fotografías por tomar y conversaciones que aún no hemos tenido.\n\nQuiero seguir descubriendo la vida contigo, poquito a poquito."
        },

        16: {
            titulo: "Nuestra pequeña historia",
            mensaje: "Había una vez un Suricatin que encontró a un Tamalito muy especial.\n\nJuntos comenzaron a llenar sus días de aventuras, abrazos y pequeños recuerdos.\n\nLo bonito de esta historia es que todavía quedan muchísimas páginas por escribir."
        },

        17: {
            titulo: "Besitos sin fecha de vencimiento",
            mensaje: "Este es un vale muy especial.\n\nNo tiene fecha de vencimiento, no necesita renovarse y puedes utilizarlo todas las veces que quieras.\n\nEs tu pase oficial para recibir besitos ilimitados de Suricatin.\n\n¡Muak!"
        },

        18: {
            titulo: "¿Cuánto conoces a tu Suricatin?",
            mensaje: "Hoy tenemos un pequeño cuestionario sobre nuestra aventura.\n\nQuiero que lo disfrutes y te diviertas recordando nuestros personajes y nuestras sorpresas.\n\nAl final te espera otro regalito de amor."
        },

        19: {
            titulo: "Una promesa bonita",
            mensaje: "Quiero seguir aprendiendo a escucharte, comprenderte y acompañarte.\n\nQuiero que podamos disfrutar nuestros días bonitos y conversar con cariño cuando las cosas no sean tan fáciles.\n\nGracias por permitirme compartir esta historia contigo."
        },

        20: {
            titulo: "El tesoro de Suricatin",
            mensaje: "Hoy tendrás que resolver algunas pistas para encontrar un tesoro escondido.\n\nPero te contaré un pequeño secreto: los tesoros más importantes no siempre están hechos de oro.\n\nA veces están hechos de recuerdos, abrazos y momentos compartidos."
        },

        21: {
            titulo: "Atrapa mi corazón",
            mensaje: "Hoy tu Suricatin dejó escapar algunos corazones por accidente.\n\nNecesita tu ayuda para atraparlos todos.\n\nAunque hay uno que no necesitas atrapar, porque hace tiempo que te lo regaló."
        },

        22: {
            titulo: "Ya casi es Navidad",
            mensaje: "Faltan solamente dos días para abrir nuestro gran regalo.\n\nEspero que hayas disfrutado cada juego, cada cartita y cada recuerdo.\n\nPreparar esta pequeña Navidad para ti fue una forma de expresar todo el cariño que siento."
        },

        23: {
            titulo: "Una noche antes de Navidad",
            mensaje: "Mañana será nuestro último día de Adviento.\n\nHoy quiero que disfrutes este pequeño rompecabezas y recuerdes que cada momento que compartimos es una pieza importante de nuestra historia.\n\nDescansa bonito, mi Tamalito. Mañana te espera nuestro gran regalo."
        },

        24: {
            titulo: "Feliz Navidad, mi Tamalito preciado",
            mensaje: "Mi amor:\n\nLlegamos al final de nuestra pequeña aventura navideña.\n\nDurante estos 24 días quise regalarte sonrisas, recuerdos, besitos y pequeñas experiencias que pudieran acompañarte.\n\nCada ilustración, cada juego y cada cartita fueron preparados pensando en ti.\n\nGracias por compartir tu historia conmigo, por todas nuestras aventuras y por los momentos que hemos vivido.\n\nEspero que sigamos construyendo una relación llena de cariño, respeto, confianza y muchísimas sonrisas.\n\nNuestro calendario termina hoy, pero todavía tenemos muchas páginas por escribir.\n\n¡Feliz Navidad y feliz vida juntos, mi Tamalito preciado!\n\nTe amo muchísimo.\n\nTu Suricatin. ❤️"
        }

    };

    /* CONSERVAR ICONOS Y ARCHIVOS ANTERIORES */

    Object.entries(MENSAJES).forEach(([dia,datos]) => {

        if (REGALOS[dia]) {

            Object.assign(
                REGALOS[dia],
                datos
            );

        }

    });

    /* ==========================================
       DISEÑO FINAL RESPONSIVE
    ========================================== */

    const estilos = document.createElement("style");

    estilos.textContent = `

        html {
            scroll-behavior: smooth;
            scroll-padding-top: 85px;
        }

        body {
            padding-bottom: 30px;
        }

        .final-nav {
            position: sticky;
            top: 0;
            z-index: 60;
            background: #203520f5;
            border-bottom: 1px solid #d1ad68;
            box-shadow: 0 5px 20px #0003;
            backdrop-filter: blur(12px);
            padding: 10px 12px;
        }

        .final-nav-interior {
            max-width: 1200px;
            margin: auto;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 8px;
            overflow-x: auto;
            scrollbar-width: none;
        }

        .final-nav-interior::-webkit-scrollbar {
            display: none;
        }

        .final-nav-boton {
            flex-shrink: 0;
            background: transparent;
            color: #f5e6d0;
            border: 1px solid transparent;
            padding: 10px 14px;
            border-radius: 24px;
            cursor: pointer;
            font: inherit;
            font-size: 12px;
        }

        .final-nav-boton:hover,
        .final-nav-boton.activo {
            background: #a62b22;
            border-color: #d4b36e;
        }

        .final-nav-boton span {
            margin-right: 5px;
        }

        .final-seccion-oculta {
            display: none !important;
        }

        .final-regalo-hoy {
            max-width: 1200px;
            margin: 25px auto 15px;
            padding: 18px 22px;
            border: 1px solid #dbbd77;
            border-radius: 17px;
            background: linear-gradient(
                135deg,#f5e6d0,#e4c27c
            );
            color: #77291f;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            box-shadow: 0 8px 20px #0003;
        }

        .final-regalo-hoy h3 {
            font-family: Georgia,serif;
            font-size: 23px;
            margin: 0 0 7px;
        }

        .final-regalo-hoy p {
            font-size: 12px;
            margin: 0;
            line-height: 1.6;
        }

        .final-boton {
            border: 1px solid #d7b36c;
            border-radius: 30px;
            background: #ac2b20;
            padding: 14px 22px;
            color: #fff4dd;
            font: inherit;
            font-weight: 600;
            cursor: pointer;
        }

        .final-boton:disabled {
            opacity: .6;
            cursor: default;
        }

        .final-bienvenida {
            position: fixed;
            inset: 0;
            background: #14251a;
            z-index: 20000;
            overflow: auto;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 22px;
        }

        .final-bienvenida-carta {
            max-width: 620px;
            width: 100%;
            background: #f5e6d0;
            color: #81291d;
            border: 3px double #c7a25e;
            border-radius: 24px;
            padding: 22px;
            text-align: center;
            box-shadow: 0 0 70px #e2bb6233;
            animation: final-entrada .8s ease;
        }

        .final-bienvenida-carta img {
            display: block;
            width: 100%;
            max-height: 46vh;
            object-fit: contain;
            border-radius: 15px;
        }

        .final-bienvenida-carta h1 {
            font-family: Georgia,serif;
            font-size: clamp(27px,5vw,44px);
            margin: 20px 0 12px;
        }

        .final-bienvenida-carta p {
            font-size: 14px;
            line-height: 1.8;
        }

        .final-bienvenida-carta small {
            display: block;
            margin-top: 15px;
            font-family: Georgia,serif;
            font-style: italic;
        }

        .final-aniversario {
            max-width: 1150px;
            padding: 25px;
            margin: 25px auto;
            text-align: center;
            background: #f4dfb2;
            color: #81291f;
            border: 3px double #b99451;
            border-radius: 20px;
        }

        .final-aniversario h2 {
            font-family: Georgia,serif;
            font-size: clamp(26px,5vw,40px);
        }

        .final-aniversario img {
            display: block;
            width: 100%;
            max-width: 500px;
            margin: 15px auto;
            border-radius: 15px;
        }

        .final-dia-actual {
            outline: 3px solid #ffe6a0;
            outline-offset: 2px;
        }

        .final-sello-hoy {
            position: absolute;
            bottom: 3px;
            left: 3px;
            background: #f7e5b1;
            color: #81291f;
            border-radius: 5px;
            font-size: 9px;
            padding: 3px 5px;
            font-weight: 700;
        }

        @keyframes final-entrada {

            from {
                opacity: 0;
                transform: scale(.95);
            }

            to {
                opacity: 1;
                transform: scale(1);
            }

        }

        @media(max-width:750px) {

            body {
                overflow-x: hidden;
            }

            .final-nav-interior {
                justify-content: flex-start;
            }

            .final-nav-boton {
                font-size: 11px;
                padding: 9px 12px;
            }

            .final-regalo-hoy {
                margin: 18px 12px;
                padding: 17px;
                flex-direction: column;
                text-align: center;
            }

            .final-regalo-hoy .final-boton {
                width: 100%;
            }

            .final-bienvenida-carta {
                padding: 15px;
            }

            .final-aniversario {
                margin: 20px 12px;
                padding: 18px;
            }

            .personajes-portada {
                padding: 0 12px;
            }

            .personajes-marco img {
                max-height: 330px;
            }

            .contenedor {
                padding: 25px 12px;
            }

            .presentacion h1 {
                font-size: 42px;
            }

            .marco {
                padding: 10px;
            }

            .calendario {
                gap: 6px;
            }

            .modal {
                padding: 10px;
            }

            .carta {
                max-height: 88dvh;
            }

            .controles-navidad {
                bottom: 12px;
                right: 12px;
            }

        }

        @media(prefers-reduced-motion:reduce) {

            html {
                scroll-behavior: auto;
            }

            .final-bienvenida-carta {
                animation: none;
            }

        }

    `;

    document.head.appendChild(estilos);

    /* ==========================================
       FUNCIONES AUXILIARES
    ========================================== */

    function celebrar(cantidad = 35) {

        if (
            typeof lanzarCorazones === "function"
        ) {

            lanzarCorazones(cantidad);

        }

    }

    function diaDeAdviento() {

        const hoy = fechaPeru();

        if (hoy < "2026-12-01") return 0;

        if (hoy > "2026-12-24") return 25;

        return Number(hoy.slice(-2));

    }

    /* ==========================================
       MENU DE NAVEGACION ORGANIZADO
    ========================================== */

    const GRUPOS = [

        {
            id: "calendario",
            icono: "🎁",
            nombre: "Calendario",
            selectores: [
                ".personajes-portada",
                ".final-regalo-hoy",
                ".contenedor",
                ".final-aniversario"
            ]
        },

        {
            id: "mundo",
            icono: "🧸",
            nombre: "Mi mundo",
            selectores: [
                ".mundo-seccion"
            ]
        },

        {
            id: "universo",
            icono: "🌌",
            nombre: "Universo",
            selectores: [
                ".universo-seccion"
            ]
        },

        {
            id: "album",
            icono: "📸",
            nombre: "Álbum",
            selectores: [
                ".album-seccion"
            ]
        },

        {
            id: "amor",
            icono: "❤️",
            nombre: "Nuestro amor",
            selectores: [
                ".amor-seccion"
            ]
        },

        {
            id: "especial",
            icono: "🎵",
            nombre: "Especial",
            selectores: [
                ".especial-seccion"
            ]
        }

    ];

    let grupoActivo = "calendario";

    function mostrarGrupo(id, desplazar = true) {

        grupoActivo = id;

        GRUPOS.forEach(grupo => {

            grupo.selectores.forEach(selector => {

                document.querySelectorAll(selector)
                    .forEach(elemento => {

                        elemento.classList.toggle(
                            "final-seccion-oculta",
                            grupo.id !== id
                        );

                    });

            });

        });

        document.querySelectorAll(".final-nav-boton")
            .forEach(boton => {

                const activo =
                    boton.dataset.grupo === id;

                boton.classList.toggle(
                    "activo",
                    activo
                );

                boton.setAttribute(
                    "aria-pressed",
                    String(activo)
                );

            });

        if (desplazar) {

            document.querySelector(".final-nav")
                ?.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

        }

    }

    function instalarMenu() {

        const nav = document.createElement("nav");

        nav.className = "final-nav";

        nav.setAttribute(
            "aria-label",
            "Menú principal"
        );

        const interior =
            document.createElement("div");

        interior.className =
            "final-nav-interior";

        GRUPOS.forEach(grupo => {

            const existe = grupo.selectores.some(
                selector =>
                    document.querySelector(selector)
            );

            if (!existe) return;

            const boton =
                document.createElement("button");

            boton.type = "button";

            boton.className =
                "final-nav-boton";

            boton.dataset.grupo =
                grupo.id;

            boton.innerHTML =
                `<span>${grupo.icono}</span>${grupo.nombre}`;

            boton.onclick = () => {

                mostrarGrupo(grupo.id);

            };

            interior.appendChild(boton);

        });

        nav.appendChild(interior);

        document.querySelector("header")
            .after(nav);

        mostrarGrupo("calendario",false);

    }

    /* ==========================================
       REGALO DEL DIA DESTACADO
    ========================================== */

    function instalarRegaloHoy() {

        const tarjeta =
            document.createElement("section");

        tarjeta.className =
            "final-regalo-hoy";

        tarjeta.id = "finalRegaloHoy";

        tarjeta.innerHTML = `

            <div>

                <h3 id="finalHoyTitulo">
                    Nuestra próxima sorpresa
                </h3>

                <p id="finalHoyMensaje"></p>

            </div>

            <button class="final-boton"
                    id="finalHoyBoton">

                Ver mi calendario 🎁

            </button>

        `;

        document.querySelector("main")
            .before(tarjeta);

        actualizarRegaloHoy();

    }

    function actualizarRegaloHoy() {

        const dia = diaDeAdviento();

        const titulo = document.getElementById(
            "finalHoyTitulo"
        );

        const mensaje = document.getElementById(
            "finalHoyMensaje"
        );

        const boton = document.getElementById(
            "finalHoyBoton"
        );

        if (!titulo || !mensaje || !boton) {
            return;
        }

        boton.disabled = false;

        if (dia === 0) {

            titulo.textContent =
                "Nuestra Navidad comienza pronto";

            mensaje.textContent =
                "Tu primera sorpresa te espera el 1 de diciembre.";

            boton.textContent =
                "Esperando nuestro primer regalo 🎄";

            boton.disabled = true;

            boton.onclick = null;

        } else if (dia === 25) {

            titulo.textContent =
                "¡Feliz vida juntos!";

            mensaje.textContent =
                "Nuestra aventura navideña ha terminado, pero nuestra historia continúa.";

            boton.textContent =
                "Volver a nuestros recuerdos ❤️";

            boton.onclick = () => {

                mostrarGrupo("album");

            };

        } else {

            const abierto = estaAbierto(dia);

            titulo.textContent =
                dia === 24
                    ? "¡Llegó nuestra Nochebuena!"
                    : `Tu sorpresa del día ${dia}`;

            mensaje.textContent =
                abierto
                    ? "Ya descubriste tu regalito de hoy. Puedes volver a disfrutarlo."
                    : "Tu Suricatin dejó una sorpresa especialmente para ti.";

            boton.textContent =
                abierto
                    ? "Volver a ver mi regalo ❤️"
                    : "Abrir mi regalo de hoy 🎁";

            boton.onclick = () => {

                abrirRegalo(dia);

            };

        }

        document.querySelectorAll(".puerta")
            .forEach(puerta => {

                const numero = Number(
                    puerta.querySelector(".numero")
                        ?.textContent
                );

                puerta.classList.toggle(
                    "final-dia-actual",
                    numero === dia
                );

                const sello = puerta.querySelector(
                    ".final-sello-hoy"
                );

                if (numero !== dia && sello) {

                    sello.remove();

                }

                if (numero === dia && !sello) {

                    const etiqueta =
                        document.createElement("span");

                    etiqueta.className =
                        "final-sello-hoy";

                    etiqueta.textContent =
                        "HOY";

                    puerta.appendChild(etiqueta);

                }

            });

    }

    /* ==========================================
       BIENVENIDA ESPECIAL
    ========================================== */

    function instalarBienvenida() {

        if (!CONFIG_FINAL.bienvenida) return;

        let vista = false;

        try {

            vista = sessionStorage.getItem(
                "tamalito-bienvenida-2026"
            ) === "si";

        } catch {}

        if (vista) return;

        const bienvenida =
            document.createElement("section");

        bienvenida.className =
            "final-bienvenida";

        bienvenida.setAttribute(
            "role",
            "dialog"
        );

        bienvenida.setAttribute(
            "aria-modal",
            "true"
        );

        bienvenida.innerHTML = `

            <div class="final-bienvenida-carta">

                <img src="${CONFIG_FINAL.portada}"
                     alt="Suricatin y Tamalito">

                <h1>Para mi Tamalito preciado</h1>

                <p>
                    Esta Navidad quería regalarte
                    algo diferente.
                </p>

                <p>
                    Preparé 24 días de sorpresas,
                    juegos, cartitas y recuerdos,
                    especialmente para ti.
                </p>

                <p>
                    Bienvenida a nuestra pequeña
                    Navidad, mi amor.
                </p>

                <button class="final-boton">
                    Comenzar nuestra aventura ❤️
                </button>

                <small>
                    Con muchísimo amor, tu Suricatin.
                </small>

            </div>

        `;

        document.body.appendChild(bienvenida);

        const overflowAnterior =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const boton =
            bienvenida.querySelector("button");

        boton.focus();

        boton.onclick = () => {

            try {

                sessionStorage.setItem(
                    "tamalito-bienvenida-2026",
                    "si"
                );

            } catch {}

            bienvenida.remove();

            document.body.style.overflow =
                overflowAnterior;

            celebrar(45);

        };

    }

    /* ==========================================
       ANIVERSARIO DEL 14 DE DICIEMBRE
    ========================================== */

    function actualizarAniversario() {

        const existente = document.querySelector(
            ".final-aniversario"
        );

        if (fechaPeru() !== "2026-12-14") {

            existente?.remove();

            return;

        }

        if (existente) return;

        const seccion =
            document.createElement("section");

        seccion.className =
            "final-aniversario";

        seccion.innerHTML = `

            <small>
                HOY CELEBRAMOS NUESTRO AMOR
            </small>

            <h2>
                ¡Felices nueve meses!
            </h2>

            <img
                src="${CONFIG_FINAL.pareja}"
                alt="Feliz aniversario">

            <p>
                Un mes más de nuestra pequeña
                gran historia.
            </p>

            <button class="final-boton">
                Leer mi carta especial 💌
            </button>

        `;

        seccion.querySelector("button")
            .onclick = () => {

                abrirRegalo(14);

            };

        document.querySelector("main")
            .after(seccion);

        mostrarGrupo(
            grupoActivo,
            false
        );

    }

    /* ==========================================
       MEJORAS DEL BUZON
    ========================================== */

    function configurarBuzon() {

        const boton = document.querySelector(
            ".mundo-panel .enviar"
        );

        if (
            !boton ||
            boton.dataset.finalConfigurado
        ) return;

        const numero =
            CONFIG_FINAL.whatsapp.replace(/\D/g,"");

        if (!numero) return;

        boton.dataset.finalConfigurado =
            "si";

        boton.onclick = () => {

            const texto = document.querySelector(
                ".buzon-texto"
            )?.value.trim();

            if (!texto) {

                alert(
                    "Primero escribe tu cartita, mi amor."
                );

                return;

            }

            const mensaje =
                "💌 Carta de Tamalito para Suricatin\n\n"
                + texto
                + "\n\nCon amor, tu Tamalito. ❤️";

            window.open(

                `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`,

                "_blank",

                "noopener,noreferrer"

            );

        };

    }

    const observadorBuzon =
        new MutationObserver(configurarBuzon);

    observadorBuzon.observe(

        document.getElementById("modalMultimedia"),

        {
            childList: true,
            subtree: true
        }

    );

    /* ==========================================
       PIE DE PAGINA FINAL
    ========================================== */

    document.querySelector("footer").innerHTML = `

        <div style="
            font-family:Georgia,serif;
            font-size:23px;
            color:#e9cd8b;
            margin-bottom:12px
        ">

            Suricatin &amp; Tamalito

        </div>

        <div>

            24 días · 24 sorpresas · Un solo amor

        </div>

        <div style="
            margin-top:12px;
            font-size:11px
        ">

            Hecho especialmente para ti,
            con muchísimo amor. ❤️

        </div>

    `;

    /* ==========================================
       INICIAR VERSION FINAL
    ========================================== */

    instalarRegaloHoy();

    instalarMenu();

    actualizarAniversario();

    instalarBienvenida();

    setInterval(() => {

        actualizarRegaloHoy();

        actualizarAniversario();

    },1000);

    console.log(
        "Hasta el 24 - Version 9.0 FINAL instalada."
    );

})();
