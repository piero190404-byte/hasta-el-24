
(() => {

    "use strict";

    if(document.getElementById("hiEntrada"))return;

    /* =======================================
       ILUSTRACIONES EXISTENTES
    ======================================= */

    const IMG={

        portada:"stickers/PORTADA.png",

        pareja:"stickers/PAREJA.png",

        regalos:"stickers/Regalos navideños bajo el árbol-1.png",

        abrazo:"stickers/Abrazo navideño entre amigos-2.png",

        arbol:"stickers/Navidad acogedora junto al árbol-3.png",

        besos:"stickers/Suricata y tamalito celebran la Navidad-4.png",

        dormir:"stickers/Sueños navideños junto a la ventana-5.png",

        navidad:"stickers/Suricatin y Tamalito junto al árbol de Navidad-6.png"

    };

    /* =======================================
       OCHO CAPITULOS - 24 ESCENAS
    ======================================= */

    const CAPITULOS=[

        {
            id:1,
            dia:5,
            titulo:"Había una vez un Suricatin",
            portada:IMG.portada,

            escenas:[

                {
                    imagen:IMG.pareja,

                    narracion:
                        "Había una vez un pequeño Suricatin que caminaba por el mundo buscando aventuras. Tenía unos ojitos curiosos y un corazón lleno de sueños.",

                    personaje:"Suricatin",

                    dialogo:
                        "¿Qué aventura bonita me esperará hoy?"
                },

                {
                    imagen:IMG.arbol,

                    narracion:
                        "Un día descubrió que las aventuras más bonitas no siempre necesitan mapas ni tesoros. A veces solamente hace falta encontrar una compañía especial.",

                    personaje:"Suricatin",

                    dialogo:
                        "Creo que me falta alguien con quien compartir mis ocurrencias."
                },

                {
                    imagen:IMG.abrazo,

                    narracion:
                        "Y sin imaginarlo, estaba a punto de comenzar una historia que cambiaría sus pequeños días para siempre.",

                    personaje:"Narrador",

                    dialogo:
                        "Así comenzó nuestra pequeña gran aventura..."
                }

            ]
        },

        {
            id:2,
            dia:7,
            titulo:"Un Tamalito muy especial",
            portada:IMG.pareja,

            escenas:[

                {
                    imagen:IMG.pareja,

                    narracion:
                        "En una de sus aventuras, Suricatin encontró a un Tamalito muy especial, con una sonrisa capaz de alegrar hasta los días más grises.",

                    personaje:"Suricatin",

                    dialogo:
                        "¡Holaaa! ¿Quieres acompañarme en mis aventuras?"
                },

                {
                    imagen:IMG.besos,

                    narracion:
                        "Tamalito descubrió que aquel pequeño personaje tenía una gran colección de ocurrencias, abrazos y besitos.",

                    personaje:"Tamalito",

                    dialogo:
                        "Jajaja, pero qué Suricatin tan ocurrente."
                },

                {
                    imagen:IMG.abrazo,

                    narracion:
                        "Desde entonces comenzaron a escribir juntos una historia llena de momentos sencillos, pero maravillosos.",

                    personaje:"Suricatin",

                    dialogo:
                        "Qué bonito fue encontrarte, mi Tamalito preciado."
                }

            ]
        },

        {
            id:3,
            dia:9,
            titulo:"La aventura de los besitos perdidos",
            portada:IMG.besos,

            escenas:[

                {
                    imagen:IMG.besos,

                    narracion:
                        "Una mañana, Suricatin descubrió que todos los besitos que había guardado para Tamalito habían escapado de su cajita.",

                    personaje:"Suricatin",

                    dialogo:
                        "¡Noooo! ¿Dónde están mis besitos?"
                },

                {
                    imagen:IMG.regalos,

                    narracion:
                        "Los buscaron entre los regalitos, detrás del arbolito y hasta debajo de las mantitas.",

                    personaje:"Tamalito",

                    dialogo:
                        "¿Y si mejor me das unos nuevos?"
                },

                {
                    imagen:IMG.abrazo,

                    narracion:
                        "Suricatin descubrió que sus besitos nunca podían terminarse, porque siempre tenía muchísimos más para compartir.",

                    personaje:"Suricatin",

                    dialogo:
                        "¡Muak, muak, muak! Besitos ilimitados para mi Tamalito."
                }

            ]
        },

        {
            id:4,
            dia:12,
            titulo:"Nuestra primera casita",
            portada:IMG.arbol,

            escenas:[

                {
                    imagen:IMG.arbol,

                    narracion:
                        "Suricatin y Tamalito imaginaron una casita donde pudieran guardar todas sus aventuras y recuerdos.",

                    personaje:"Tamalito",

                    dialogo:
                        "Aquí pondremos nuestro arbolito."
                },

                {
                    imagen:IMG.regalos,

                    narracion:
                        "Llenaron su pequeño hogar de luces, regalitos, juguetes y muchísimas ocurrencias.",

                    personaje:"Suricatin",

                    dialogo:
                        "¡Y también tendremos una cocina para preparar pizzas!"
                },

                {
                    imagen:IMG.navidad,

                    narracion:
                        "Pero comprendieron que lo más importante de una casita no eran sus muebles ni sus adornos, sino el cariño con el que se construía.",

                    personaje:"Suricatin",

                    dialogo:
                        "Nuestro hogar será bonito porque lo construiremos juntitos."
                }

            ]
        },

        {
            id:5,
            dia:14,
            titulo:"Nueve meses de aventuras",
            portada:IMG.abrazo,

            escenas:[

                {
                    imagen:IMG.pareja,

                    narracion:
                        "Llegó el día catorce, una fecha muy importante para nuestros pequeños personajes. Celebraban nueve meses de su historia.",

                    personaje:"Suricatin",

                    dialogo:
                        "¡Felices nueve meses, mi Tamalito!"
                },

                {
                    imagen:IMG.abrazo,

                    narracion:
                        "Recordaron sus aventuras, sus risas, sus viajes y todas las pequeñas cosas que habían compartido.",

                    personaje:"Suricatin",

                    dialogo:
                        "Gracias por cada momentito que hemos vivido."
                },

                {
                    imagen:IMG.besos,

                    narracion:
                        "Y juntos imaginaron todas las páginas que todavía les faltaban por escribir.",

                    personaje:"Suricatin",

                    dialogo:
                        "Feliz vida juntos, mi Tamalito preciado."
                }

            ]
        },

        {
            id:6,
            dia:17,
            titulo:"El misterio de los regalos",
            portada:IMG.regalos,

            escenas:[

                {
                    imagen:IMG.regalos,

                    narracion:
                        "Debajo del arbolito apareció una misteriosa caja dorada. Tamalito sentía muchísima curiosidad.",

                    personaje:"Tamalito",

                    dialogo:
                        "Suricatin, ¿qué escondiste ahí?"
                },

                {
                    imagen:IMG.arbol,

                    narracion:
                        "Suricatin explicó que había preparado pequeñas sorpresas para recordar lo bonito que era compartir diciembre.",

                    personaje:"Suricatin",

                    dialogo:
                        "¡Es una sorpresita! Todavía no puedes abrirla."
                },

                {
                    imagen:IMG.abrazo,

                    narracion:
                        "Mientras esperaban, descubrieron que podían regalarse algo bonito todos los días: un poquito de su tiempo y de su cariño.",

                    personaje:"Suricatin",

                    dialogo:
                        "Mientras tanto, tienes todos mis abracitos."
                }

            ]
        },

        {
            id:7,
            dia:21,
            titulo:"Una noche de dulces sueños",
            portada:IMG.dormir,

            escenas:[

                {
                    imagen:IMG.navidad,

                    narracion:
                        "Después de un largo día de aventuras, los dos pequeños personajes regresaron a su casita.",

                    personaje:"Suricatin",

                    dialogo:
                        "Es hora de descansar, mi amor."
                },

                {
                    imagen:IMG.dormir,

                    narracion:
                        "Se acomodaron debajo de una mantita mientras las estrellas iluminaban la ventanita.",

                    personaje:"Suricatin",

                    dialogo:
                        "Que tengas los sueños más bonitos, mi Tamalito."
                },

                {
                    imagen:IMG.dormir,

                    narracion:
                        "Y aquella noche soñaron con nuevos lugares, nuevas aventuras y muchos recuerdos por construir.",

                    personaje:"Narrador",

                    dialogo:
                        "Dulces sueños, pequeños aventureros."
                }

            ]
        },

        {
            id:8,
            dia:24,
            titulo:"Feliz vida juntos",
            portada:IMG.navidad,

            escenas:[

                {
                    imagen:IMG.arbol,

                    narracion:
                        "Finalmente llegó Nochebuena. El arbolito brillaba, la casita estaba llena de luces y Suricatin tenía preparada su última sorpresa.",

                    personaje:"Suricatin",

                    dialogo:
                        "Llegamos al final de nuestra Navidad, mi amor."
                },

                {
                    imagen:IMG.regalos,

                    narracion:
                        "Recordaron las veinticuatro sorpresas, los videojuegos, las cartitas y todos los momentos de esta pequeña aventura.",

                    personaje:"Suricatin",

                    dialogo:
                        "Cada detallito de este mundo fue preparado pensando en ti."
                },

                {
                    imagen:IMG.navidad,

                    narracion:
                        "Y aunque aquel cuento terminaba, su historia continuaba. Porque todavía quedaban muchísimos días, abrazos y aventuras por compartir.",

                    personaje:"Suricatin",

                    dialogo:
                        "Feliz Navidad y feliz vida juntos, mi Tamalito preciado. Te amo muchísimo."
                }

            ]
        }

    ];

    /* =======================================
       FECHAS Y PROGRESO
    ======================================= */

    const CLAVE="suricatin-historietas-v1";

    let leidos=[];

    try{

        const raw=JSON.parse(
            localStorage.getItem(CLAVE)||"[]"
        );

        if(Array.isArray(raw))leidos=raw;

    }catch{}

    function guardar(){

        try{

            localStorage.setItem(
                CLAVE,
                JSON.stringify(leidos)
            );

        }catch{}
    }

    function hoy(){

        const partes=new Intl.DateTimeFormat(
            "en-CA",
            {
                timeZone:"America/Lima",
                year:"numeric",
                month:"2-digit",
                day:"2-digit"
            }
        ).formatToParts(new Date());

        const f={};

        partes.forEach(p=>{
            f[p.type]=p.value;
        });

        return `${f.year}-${f.month}-${f.day}`;
    }

    function disponible(c){

        return hoy()>=
            `2026-12-${String(c.dia).padStart(2,"0")}`;
    }

    function ruta(s){

        return s.split("/")
            .map(encodeURIComponent)
            .join("/");
    }

    /* =======================================
       DISEÑO DEL LIBRO
    ======================================= */

    const css=document.createElement("style");

    css.textContent=`

        .hi-entrada{
            max-width:1100px;
            margin:25px auto;
            padding:25px;
            border-radius:24px;
            border:2px solid #c5a464;
            background:#304c37;
            color:#f6e7c9;
            text-align:center;
        }

        .hi-entrada h2{
            color:#f0d297;
            font-family:Georgia,serif;
            font-size:clamp(26px,5vw,40px);
        }

        .hi-btn{
            padding:12px 19px;
            margin:5px;
            border-radius:24px;
            border:1px solid #cda968;
            background:#a42e24;
            color:#fff2d8;
            font-family:inherit;
            font-weight:bold;
            cursor:pointer;
        }

        .hi-btn:disabled{
            opacity:.45;
            cursor:default;
        }

        .hi-app{
            position:fixed;
            inset:0;
            z-index:50000;
            overflow:auto;
            background:#1d3024;
            color:#f5e5c8;
            font-family:Georgia,serif;
        }

        .hi-app *{
            box-sizing:border-box;
        }

        .hi-header{
            position:sticky;
            top:0;
            z-index:5;
            display:flex;
            align-items:center;
            justify-content:space-between;
            padding:14px;
            background:#263e2d;
            border-bottom:1px solid #bf9e60;
        }

        .hi-header h2{
            color:#eed195;
            margin:0;
            font-size:20px;
        }

        .hi-main{
            max-width:1100px;
            margin:auto;
            padding:25px 15px 60px;
            text-align:center;
        }

        .hi-grid{
            display:grid;
            grid-template-columns:repeat(4,1fr);
            gap:15px;
        }

        .hi-capitulo{
            border:2px solid #c9a767;
            background:#f6e6c8;
            color:#803025;
            padding:10px 10px 16px;
            border-radius:16px;
            cursor:pointer;
            font-family:inherit;
        }

        .hi-capitulo img{
            width:100%;
            height:160px;
            object-fit:cover;
            border-radius:9px;
        }

        .hi-capitulo h3{
            font-size:16px;
            line-height:1.4;
        }

        .hi-secreto{
            height:160px;
            display:flex;
            justify-content:center;
            align-items:center;
            font-size:42px;
            border-radius:9px;
            background:repeating-linear-gradient(
                45deg,
                #e4d1aa,
                #e4d1aa 10px,
                #eddfc0 10px,
                #eddfc0 20px
            );
        }

        .hi-libro{
            max-width:800px;
            margin:auto;
            background:#f8e8c9;
            color:#753c29;
            border:3px double #c59f5b;
            border-radius:12px 24px 24px 12px;
            padding:25px;
            box-shadow:inset 12px 0 20px #6b422112,
                0 15px 35px #0004;
        }

        .hi-libro h1{
            color:#873528;
            font-size:clamp(26px,5vw,39px);
        }

        .hi-ilustracion{
            width:100%;
            max-height:49vh;
            object-fit:contain;
            border-radius:12px;
            border:1px solid #cdae78;
            background:#ecdabb;
        }

        .hi-narracion{
            font-size:18px;
            line-height:1.85;
            margin:25px 0;
        }

        .hi-dialogo{
            position:relative;
            background:#fff7e5;
            border:2px solid #c9a367;
            border-radius:22px;
            padding:20px;
            line-height:1.7;
            margin:22px 0;
            font-size:18px;
        }

        .hi-dialogo strong{
            display:block;
            color:#a32e25;
            margin-bottom:10px;
        }

        .hi-progreso{
            height:7px;
            border-radius:20px;
            background:#d9c49d;
            overflow:hidden;
            margin:20px 0;
        }

        .hi-progreso div{
            background:#a86e32;
            height:100%;
        }

        .hi-pagina{
            animation:hiPasar .55s ease;
        }

        @keyframes hiPasar{
            from{
                opacity:0;
                transform:translateX(12px);
            }
            to{
                opacity:1;
                transform:translateX(0);
            }
        }

        @media(max-width:750px){

            .hi-grid{
                grid-template-columns:repeat(2,1fr);
                gap:10px;
            }

            .hi-capitulo img,
            .hi-secreto{
                height:150px;
            }

            .hi-libro{
                padding:15px;
            }

            .hi-narracion,
            .hi-dialogo{
                font-size:16px;
            }

            .hi-entrada{
                margin:20px 10px;
            }
        }

        @media(prefers-reduced-motion:reduce){

            .hi-pagina{
                animation:none;
            }
        }

    `;

    document.head.appendChild(css);

    let app=null;
    let main=null;
    let actual=null;
    let pagina=0;
    let overflowAnterior="";
    let automatico=null;

    const audio=new Audio(
        "musica/cancion01.mp3"
    );

    audio.loop=true;

    audio.volume=.35;

    function detenerAuto(){

        clearInterval(automatico);

        automatico=null;

        const b=app?.querySelector("#hiAuto");

        if(b)b.textContent="▶ Lectura automática";
    }

    function imagen(src,clase){

        const img=document.createElement("img");

        img.className=clase||"";

        img.alt="Suricatin y Tamalito";

        img.onerror=()=>{

            img.onerror=null;

            img.src=ruta(IMG.pareja);
        };

        img.src=ruta(src);

        return img;
    }

    /* =======================================
       BIBLIOTECA DE CUENTOS
    ======================================= */

    function biblioteca(){

        detenerAuto();

        audio.pause();

        actual=null;

        main.innerHTML=`

            <small>
                NUESTRA COLECCION DE CUENTOS
            </small>

            <h1 style="color:#f0d395">

                Las aventuras de Suricatin
                y Tamalito

            </h1>

            <p>
                Ocho capítulos y una pequeña
                gran historia de amor.
            </p>

            <p>

                📖 ${leidos.length} de 8
                capítulos leídos

            </p>

            <div class="hi-grid"></div>

        `;

        const grid=main.querySelector(
            ".hi-grid"
        );

        CAPITULOS.forEach(c=>{

            const abierto=disponible(c);

            const b=document.createElement(
                "button"
            );

            b.className="hi-capitulo";

            if(abierto){

                b.appendChild(
                    imagen(c.portada)
                );

            }else{

                const secreto=
                    document.createElement("div");

                secreto.className="hi-secreto";

                secreto.textContent="🔒";

                b.appendChild(secreto);
            }

            const h=document.createElement("h3");

            h.textContent=abierto
                ?c.titulo
                :"Capítulo secreto";

            const p=document.createElement("p");

            p.textContent=
                `${c.dia} de diciembre`;

            const small=document.createElement(
                "small"
            );

            small.textContent=leidos.includes(c.id)
                ?"✓ Leído"
                :abierto
                    ?"Disponible"
                    :"Próximamente";

            b.append(h,p,small);

            b.onclick=()=>{

                if(!disponible(c)){

                    alert(
                        `Este capítulo se estrenará el ${c.dia} de diciembre.`
                    );

                    return;
                }

                actual=c;

                pagina=0;

                mostrarPagina();
            };

            grid.appendChild(b);
        });

        app.scrollTop=0;
    }

    /* =======================================
       LEER PAGINAS
    ======================================= */

    function mostrarPagina(){

        if(!actual || !disponible(actual))return;

        const escena=actual.escenas[pagina];

        if(!escena)return;

        const ultima=
            pagina===actual.escenas.length-1;

        main.innerHTML=`

            <article class="hi-libro hi-pagina">

                <small>

                    CAPÍTULO ${actual.id}
                    · ${actual.dia} DE DICIEMBRE

                </small>

                <h1>
                    ${actual.titulo}
                </h1>

                <div id="hiFoto"></div>

                <p class="hi-narracion">

                    ${escena.narracion}

                </p>

                <div class="hi-dialogo">

                    <strong>

                        ${escena.personaje}

                    </strong>

                    “${escena.dialogo}”

                </div>

                <div class="hi-progreso">

                    <div style="width:${
                        (pagina+1)/
                        actual.escenas.length*100
                    }%"></div>

                </div>

                <p>

                    Página ${pagina+1}
                    de ${actual.escenas.length}

                </p>

                <button class="hi-btn"
                    id="hiAnterior"
                    ${pagina===0?"disabled":""}>

                    ← Anterior

                </button>

                <button class="hi-btn"
                    id="hiSiguiente">

                    ${ultima
                        ?"Finalizar capítulo ❤️"
                        :"Siguiente →"}

                </button>

                <div>

                    <button class="hi-btn"
                        id="hiMusica">

                        ${audio.paused
                            ?"🎵 Escuchar música"
                            :"⏸ Pausar música"}

                    </button>

                    <button class="hi-btn"
                        id="hiAuto">

                        ${automatico
                            ?"⏸ Detener lectura"
                            :"▶ Lectura automática"}

                    </button>

                    <button class="hi-btn"
                        id="hiBiblioteca">

                        📚 Biblioteca

                    </button>

                </div>

            </article>

        `;

        main.querySelector("#hiFoto")
            .appendChild(
                imagen(
                    escena.imagen,
                    "hi-ilustracion"
                )
            );

        main.querySelector("#hiAnterior")
            .onclick=()=>{

                if(pagina>0){

                    pagina--;

                    mostrarPagina();
                }
            };

        main.querySelector("#hiSiguiente")
            .onclick=avanzar;

        main.querySelector("#hiBiblioteca")
            .onclick=biblioteca;

        main.querySelector("#hiMusica")
            .onclick=async function(){

                if(audio.paused){

                    try{

                        await audio.play();

                        this.textContent=
                            "⏸ Pausar música";

                    }catch{

                        this.textContent=
                            "Música no disponible";
                    }

                }else{

                    audio.pause();

                    this.textContent=
                        "🎵 Escuchar música";
                }
            };

        main.querySelector("#hiAuto")
            .onclick=()=>{

                if(automatico){

                    detenerAuto();

                }else{

                    automatico=setInterval(
                        avanzar,16000
                    );

                    mostrarPagina();
                }
            };

        app.scrollTop=0;
    }

    function avanzar(){

        if(!actual)return;

        if(pagina<actual.escenas.length-1){

            pagina++;

            mostrarPagina();

        }else{

            terminarCapitulo();
        }
    }

    /* =======================================
       FINAL DE CADA CAPITULO
    ======================================= */

    function terminarCapitulo(){

        detenerAuto();

        const id=actual.id;

        if(!leidos.includes(id)){

            leidos.push(id);

            guardar();
        }

        const todos=
            CAPITULOS.every(
                c=>leidos.includes(c.id)
            );

        main.innerHTML=`

            <article class="hi-libro">

                <div style="font-size:65px">

                    ${todos?"🏆":"❤️"}

                </div>

                <h1>

                    ${todos
                        ?"Nuestra historia continúa"
                        :"¡Capítulo completado!"}

                </h1>

                <p>

                    ${todos
                        ?"Has leído todas nuestras pequeñas aventuras."
                        :"Una nueva paginita de nuestra historia quedó guardada."}

                </p>

                <h3>

                    ${leidos.length} de 8
                    capítulos leídos

                </h3>

                <p>

                    Feliz vida juntos,
                    mi Tamalito preciado.

                </p>

                <button class="hi-btn"
                    id="hiRegresar">

                    📚 Volver a nuestros cuentos

                </button>

            </article>

        `;

        main.querySelector("#hiRegresar")
            .onclick=biblioteca;

        if(typeof lanzarCorazones==="function"){

            lanzarCorazones(40);
        }
    }

    /* =======================================
       ABRIR Y CERRAR
    ======================================= */

    function cerrar(){

        detenerAuto();

        audio.pause();

        if(!app)return;

        app.remove();

        app=null;

        main=null;

        document.body.style.overflow=
            overflowAnterior;

        document.removeEventListener(
            "keydown",escape
        );
    }

    function escape(e){

        if(e.key==="Escape")cerrar();
    }

    function abrir(){

        if(app)return;

        app=document.createElement("section");

        app.className="hi-app";

        app.innerHTML=`

            <header class="hi-header">

                <h2>📖 Nuestros cuentos</h2>

                <button class="hi-btn"
                    id="hiCerrar">

                    × Cerrar

                </button>

            </header>

            <main class="hi-main"></main>

        `;

        overflowAnterior=
            document.body.style.overflow;

        document.body.style.overflow="hidden";

        document.body.appendChild(app);

        main=app.querySelector(".hi-main");

        app.querySelector("#hiCerrar")
            .onclick=cerrar;

        document.addEventListener(
            "keydown",escape
        );

        biblioteca();
    }

    /* =======================================
       INSTALAR EN EL MENU
    ======================================= */

    const entrada=document.createElement(
        "section"
    );

    entrada.id="hiEntrada";

    entrada.className="hi-entrada";

    entrada.innerHTML=`

        <small>
            NUESTRAS PEQUEÑAS AVENTURAS
        </small>

        <h2>

            📖 Las historietas de
            Suricatin y Tamalito

        </h2>

        <p>

            Ocho capítulos ilustrados para
            recordar nuestra historia.

        </p>

        <p id="hiCantidad"></p>

        <button class="hi-btn">

            Abrir nuestro libro de cuentos ❤️

        </button>

    `;

    entrada.querySelector("button")
        .onclick=abrir;

    const anterior=

        document.getElementById("saEntrada")||

        document.getElementById("rxEntrada")||

        document.getElementById("baulEntrada")||

        document.querySelector(".final-nav");

    if(anterior){

        anterior.after(entrada);

    }else{

        document.body.appendChild(entrada);
    }

    function actualizarCantidad(){

        entrada.querySelector("#hiCantidad")
            .textContent=

                `${CAPITULOS.filter(disponible).length} de 8 capítulos disponibles`;
    }

    actualizarCantidad();

    let fechaAnterior=hoy();

    setInterval(()=>{

        actualizarCantidad();

        if(fechaAnterior!==hoy()){

            fechaAnterior=hoy();

            if(app&&!actual)biblioteca();
        }

    },15000);

    const nav=document.querySelector(
        ".final-nav-interior"
    );

    if(nav){

        const b=document.createElement(
            "button"
        );

        b.className="final-nav-boton";

        b.textContent="📖 Historietas";

        b.onclick=abrir;

        nav.appendChild(b);
    }

})();

