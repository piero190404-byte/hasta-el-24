
(() => {
    "use strict";

    if (document.getElementById("saEntrada")) return;

    const CLAVE = "suricatin-arcade-v1";

    const JUEGOS = [
        {
            id: "runner",
            icono: "🐾",
            titulo: "Suricatin Adventures",
            descripcion: "Salta obstáculos y recoge monedas."
        },
        {
            id: "laberinto",
            icono: "🗺️",
            titulo: "Encuentra a Tamalito",
            descripcion: "Encuentra el camino hacia tu Tamalito."
        },
        {
            id: "chef",
            icono: "🍕",
            titulo: "Suricatin Chef",
            descripcion: "Prepara los pedidos correctamente."
        },
        {
            id: "pesca",
            icono: "🎣",
            titulo: "Pesca de regalitos",
            descripcion: "Atrapa tesoros en nuestro lago mágico."
        }
    ];

    let datos = { records: {}, partidas: 0 };

    try {
        const anterior = JSON.parse(
            localStorage.getItem(CLAVE) || "null"
        );

        if (anterior) {
            datos = {
                ...datos,
                ...anterior
            };
        }
    } catch {}

    function guardar() {
        try {
            localStorage.setItem(
                CLAVE,
                JSON.stringify(datos)
            );
        } catch {}
    }

    function fechaPeruArcade() {
        return new Intl.DateTimeFormat("en-CA", {
            timeZone: "America/Lima",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(new Date());
    }

    function premiar(juego, puntos) {

        const monedas = Math.min(
            30,
            Math.floor(puntos / 10)
        );

        let entregadas = 0;

        if (
            monedas > 0 &&
            typeof window.SurimundoArcadePremio === "function"
        ) {
            entregadas = window.SurimundoArcadePremio(
                juego,
                monedas
            );
        }

        return entregadas;
    }

    /* =======================================
       DISEÑO ARCADE
    ======================================= */

    const css = document.createElement("style");

    css.textContent = `
        .sa-entrada {
            max-width:1100px;
            margin:25px auto;
            padding:25px;
            text-align:center;
            background:linear-gradient(135deg,#354f36,#1b2f24);
            border:2px solid #c6a460;
            border-radius:24px;
            color:#f5e5c7;
        }

        .sa-entrada h2 {
            color:#f0d291;
            font-family:Georgia,serif;
            font-size:clamp(26px,5vw,42px);
        }

        .sa-app {
            position:fixed;
            inset:0;
            z-index:49000;
            background:#14291e;
            color:#f4e6cb;
            overflow:auto;
            font-family:Georgia,serif;
        }

        .sa-app * {
            box-sizing:border-box;
        }

        .sa-header {
            position:sticky;
            top:0;
            z-index:10;
            display:flex;
            align-items:center;
            justify-content:space-between;
            padding:15px;
            border-bottom:1px solid #c6a460;
            background:#20392c;
        }

        .sa-header h2 {
            margin:0;
            color:#f2d69b;
        }

        .sa-main {
            max-width:1000px;
            margin:auto;
            padding:20px 15px 45px;
            text-align:center;
        }

        .sa-grid {
            display:grid;
            grid-template-columns:repeat(2,1fr);
            gap:15px;
        }

        .sa-card {
            background:#f6e8cc;
            color:#823226;
            border:2px solid #cfb276;
            border-radius:20px;
            padding:20px 12px;
            box-shadow:0 8px 20px #0003;
        }

        .sa-icono {
            font-size:55px;
            display:block;
        }

        .sa-btn {
            border:1px solid #d4b474;
            border-radius:22px;
            background:#a52d24;
            color:#fff1d6;
            padding:12px 18px;
            margin:5px;
            font-family:inherit;
            font-weight:bold;
            cursor:pointer;
            touch-action:manipulation;
        }

        .sa-btn:disabled {
            opacity:.5;
        }

        .sa-panel {
            background:#ffffff09;
            border:1px solid #c6a460;
            border-radius:18px;
            padding:15px;
            margin:15px 0;
        }

        .sa-marcador {
            display:flex;
            justify-content:space-around;
            flex-wrap:wrap;
            padding:15px;
            background:#e6c781;
            color:#703b24;
            border-radius:15px;
            font-weight:bold;
            margin:10px 0;
        }

        .sa-canvas {
            display:block;
            width:100%;
            max-width:760px;
            height:auto;
            margin:15px auto;
            border:2px solid #dbbd7d;
            border-radius:16px;
            touch-action:none;
        }

        .sa-controles {
            display:flex;
            justify-content:center;
            flex-wrap:wrap;
            gap:8px;
        }

        .sa-flecha {
            width:65px;
            height:55px;
            font-size:25px;
        }

        .sa-ingredientes {
            display:grid;
            grid-template-columns:repeat(3,1fr);
            gap:10px;
        }

        .sa-ingrediente {
            background:#f7e8ca;
            color:#803226;
            border:2px solid #caab70;
            padding:18px 5px;
            border-radius:16px;
            cursor:pointer;
            font-size:16px;
            touch-action:manipulation;
        }

        .sa-ingrediente span {
            display:block;
            font-size:35px;
            margin-bottom:8px;
        }

        .sa-pedido {
            padding:25px 10px;
            background:#f7e8cc;
            color:#843428;
            border:2px dashed #bd9959;
            border-radius:18px;
            margin:15px 0;
        }

        .sa-resultado {
            max-width:650px;
            margin:25px auto;
            padding:25px;
            background:#f6e8cc;
            color:#823226;
            border:3px double #c5a05c;
            border-radius:25px;
        }

        @media(max-width:650px) {
            .sa-grid {
                gap:8px;
            }

            .sa-card {
                padding:14px 8px;
            }

            .sa-card h3 {
                font-size:16px;
            }

            .sa-header h2 {
                font-size:17px;
            }

            .sa-entrada {
                margin:20px 10px;
            }
        }
    `;

    document.head.appendChild(css);

    let app = null;
    let main = null;
    let raf = null;
    let intervalo = null;
    let tecla = null;
    let activo = false;
    let overflowAnterior = "";
    let partidaId = 0;

    function limpiar() {

        activo = false;

        partidaId++;

        cancelAnimationFrame(raf);

        clearInterval(intervalo);

        if (tecla) {

            document.removeEventListener(
                "keydown", tecla
            );

            tecla = null;
        }
    }

    function marco(titulo, instrucciones) {

        limpiar();

        main.innerHTML = `
            <button class="sa-btn" id="saVolver">
                ← Sala de juegos
            </button>

            <h1>${titulo}</h1>

            <p>${instrucciones}</p>

            <div id="saMarcador"
                 class="sa-marcador"></div>

            <div id="saJuego"></div>
        `;

        main.querySelector("#saVolver")
            .onclick = menu;

        activo = true;

        return main.querySelector("#saJuego");
    }

    function marcador(texto) {

        const el = main?.querySelector(
            "#saMarcador"
        );

        if (el) el.textContent = texto;
    }

    function finalizar(id, puntos, mensaje) {

        if (!activo) return;

        limpiar();

        puntos = Math.max(
            0, Math.floor(puntos)
        );

        const anterior = datos.records[id] || 0;

        const nuevoRecord = puntos > anterior;

        datos.records[id] = Math.max(
            anterior, puntos
        );

        datos.partidas++;

        guardar();

        const monedas = premiar(id, puntos);

        main.innerHTML = `

            <div class="sa-resultado">

                <div style="font-size:65px">
                    ${nuevoRecord ? "🏆" : "⭐"}
                </div>

                <h1>
                    ${nuevoRecord
                        ? "¡Nuevo récord!"
                        : "¡Bien jugado, mi Tamalito!"}
                </h1>

                <p>${mensaje}</p>

                <h2>${puntos} puntos</h2>

                <h3>
                    🪙 +${monedas} Suricoins
                </h3>

                <p>
                    Récord: ${datos.records[id]}
                </p>

                <small>
                    Las monedas están sujetas
                    al límite diario del Arcade.
                </small>

                <div>
                    <button class="sa-btn"
                        id="saOtra">
                        Jugar otra vez
                    </button>

                    <button class="sa-btn"
                        id="saMenu">
                        Otros juegos
                    </button>
                </div>

            </div>
        `;

        main.querySelector("#saOtra")
            .onclick = () => iniciar(id);

        main.querySelector("#saMenu")
            .onclick = menu;

        if (typeof lanzarCorazones === "function") {
            lanzarCorazones(25);
        }
    }

    function canvasEn(contenedor, w, h) {

        const canvas =
            document.createElement("canvas");

        canvas.width = w;
        canvas.height = h;
        canvas.className = "sa-canvas";

        contenedor.appendChild(canvas);

        return {
            canvas,
            ctx: canvas.getContext("2d")
        };
    }

    /* =======================================
       JUEGO 1 - SURICATIN ADVENTURES
    ======================================= */

    function runner() {

        const zona = marco(
            "🐾 Suricatin Adventures",
            "Toca la pantalla o pulsa espacio para saltar."
        );

        const {canvas, ctx} =
            canvasEn(zona, 760, 340);

        const boton = document.createElement(
            "button"
        );

        boton.className = "sa-btn";

        boton.textContent = "⬆ Saltar";

        zona.appendChild(boton);

        const suelo = 275;

        let jugador = {
            x:100,
            y:suelo-45,
            w:42,
            h:45,
            vy:0
        };

        let obstaculos = [];
        let monedas = [];
        let puntos = 0;
        let velocidad = 4.5;
        let tiempo = 0;
        let anterior = 0;
        let ultimoObstaculo = 0;

        const personaje = new Image();

        personaje.src =
            "surimundo/personaje/jugando.png";

        function saltar() {

            if (
                activo &&
                jugador.y + jugador.h >= suelo-1
            ) {
                jugador.vy = -13;
            }
        }

        boton.onclick = saltar;

        canvas.addEventListener(
            "pointerdown", saltar
        );

        tecla = e => {

            if (
                e.code === "Space" ||
                e.code === "ArrowUp"
            ) {

                e.preventDefault();

                if (!e.repeat) saltar();
            }
        };

        document.addEventListener(
            "keydown", tecla
        );

        function choque(a,b) {

            return (
                a.x < b.x+b.w &&
                a.x+a.w > b.x &&
                a.y < b.y+b.h &&
                a.y+a.h > b.y
            );
        }

        function fondo() {

            const grad = ctx.createLinearGradient(
                0,0,0,340
            );

            grad.addColorStop(0,"#183956");
            grad.addColorStop(1,"#a3cbd6");

            ctx.fillStyle = grad;
            ctx.fillRect(0,0,760,340);

            ctx.fillStyle = "#f5de9a";
            ctx.beginPath();
            ctx.arc(650,65,29,0,Math.PI*2);
            ctx.fill();

            for(let i=0;i<8;i++){

                const x =
                    ((i*120-tiempo*.3)%960+960)%960-60;

                ctx.fillStyle="#285541";

                ctx.beginPath();
                ctx.moveTo(x,80);
                ctx.lineTo(x-42,240);
                ctx.lineTo(x+42,240);
                ctx.closePath();
                ctx.fill();
            }

            ctx.fillStyle="#eff5ed";
            ctx.fillRect(0,suelo,760,65);

            ctx.fillStyle="#bd9461";
            ctx.fillRect(0,suelo+20,760,45);
        }

        function frame(t) {

            if (!activo) return;

            const dt = anterior
                ? Math.min(2,(t-anterior)/16.67)
                : 1;

            anterior = t;

            tiempo += dt;

            puntos += dt*.12;

            velocidad =
                Math.min(9,4.5+tiempo/1200);

            jugador.vy += .62*dt;

            jugador.y += jugador.vy*dt;

            if (jugador.y+jugador.h >= suelo) {

                jugador.y=suelo-jugador.h;
                jugador.vy=0;
            }

            if (
                tiempo-ultimoObstaculo >
                Math.max(60,110-velocidad*4)
            ) {

                ultimoObstaculo=tiempo;

                const h=26+Math.random()*18;

                obstaculos.push({
                    x:770,
                    y:suelo-h,
                    w:30,
                    h:h
                });

                monedas.push({
                    x:830,
                    y:suelo-100,
                    w:24,
                    h:24
                });
            }

            obstaculos.forEach(o=>{
                o.x-=velocidad*dt;
            });

            monedas.forEach(m=>{
                m.x-=velocidad*dt;
            });

            monedas=monedas.filter(m=>{

                if(choque(jugador,m)){
                    puntos+=15;
                    return false;
                }

                return m.x>-30;
            });

            obstaculos=obstaculos.filter(
                o=>o.x>-50
            );

            if(obstaculos.some(
                o=>choque(jugador,o)
            )){

                finalizar(
                    "runner",
                    puntos,
                    "Suricatin terminó su aventura."
                );

                return;
            }

            fondo();

            ctx.font="32px Arial";

            obstaculos.forEach(o=>{
                ctx.fillText(
                    "🎁",o.x,o.y+o.h
                );
            });

            monedas.forEach(m=>{
                ctx.fillText(
                    "🪙",m.x,m.y+24
                );
            });

            if(
                personaje.complete &&
                personaje.naturalWidth>0
            ){

                ctx.drawImage(
                    personaje,
                    jugador.x-8,
                    jugador.y-15,
                    60,60
                );

            }else{

                ctx.font="45px Arial";

                ctx.fillText(
                    "🐾",
                    jugador.x,
                    jugador.y+40
                );
            }

            marcador(
                `Puntos: ${Math.floor(puntos)} · Nivel ${Math.floor(tiempo/900)+1}`
            );

            raf=requestAnimationFrame(frame);
        }

        raf=requestAnimationFrame(frame);
    }

    /* =======================================
       JUEGO 2 - ENCUENTRA A TAMALITO
    ======================================= */

    function laberinto() {

        const zona=marco(
            "🗺️ Encuentra a Tamalito",
            "Mueve a Suricatin hasta encontrar el corazón."
        );

        const MAPAS=[
            [
                "11111111111",
                "10000010001",
                "10111010101",
                "10100000101",
                "10101111101",
                "10001000001",
                "11101011101",
                "10000010001",
                "11111111111"
            ],
            [
                "11111111111",
                "10001000001",
                "11101011101",
                "10000010001",
                "10111110111",
                "10000010001",
                "11111010101",
                "10000000101",
                "11111111111"
            ]
        ];

        const {canvas,ctx}=
            canvasEn(zona,660,540);

        const tam=60;

        let nivel=0;
        let x=1;
        let y=1;
        let pasos=0;
        let puntos=0;

        const controles=document.createElement(
            "div"
        );

        controles.className="sa-controles";

        [
            ["⬅",-1,0],
            ["⬆",0,-1],
            ["⬇",0,1],
            ["➡",1,0]
        ].forEach(([e,dx,dy])=>{

            const b=document.createElement(
                "button"
            );

            b.className="sa-btn sa-flecha";

            b.textContent=e;

            b.onclick=()=>mover(dx,dy);

            controles.appendChild(b);
        });

        zona.appendChild(controles);

        function dibujar(){

            const mapa=MAPAS[nivel];

            ctx.fillStyle="#f4e3bc";

            ctx.fillRect(0,0,660,540);

            mapa.forEach((fila,j)=>{

                [...fila].forEach((v,i)=>{

                    if(v==="1"){

                        ctx.fillStyle="#335943";

                        ctx.fillRect(
                            i*tam,j*tam,tam,tam
                        );

                        ctx.fillStyle="#527c55";

                        ctx.fillRect(
                            i*tam+5,
                            j*tam+5,
                            tam-10,
                            tam-10
                        );
                    }
                });
            });

            ctx.font="40px Arial";

            ctx.textAlign="center";

            ctx.textBaseline="middle";

            ctx.fillText(
                "❤️",9*tam+30,7*tam+30
            );

            ctx.fillText(
                "🐾",x*tam+30,y*tam+30
            );

            marcador(
                `Nivel ${nivel+1}/2 · Pasos: ${pasos}`
            );
        }

        function mover(dx,dy){

            if(!activo)return;

            const nx=x+dx;
            const ny=y+dy;

            if(
                MAPAS[nivel][ny]?.[nx]!=="0"
            )return;

            x=nx;
            y=ny;
            pasos++;

            if(x===9 && y===7){

                puntos+=Math.max(
                    50,150-pasos
                );

                nivel++;

                if(nivel===MAPAS.length){

                    finalizar(
                        "laberinto",
                        puntos,
                        "¡Suricatin encontró a su Tamalito!"
                    );

                    return;
                }

                x=1;
                y=1;
                pasos=0;
            }

            dibujar();
        }

        tecla=e=>{

            const direcciones={
                ArrowLeft:[-1,0],
                ArrowRight:[1,0],
                ArrowUp:[0,-1],
                ArrowDown:[0,1]
            };

            if(direcciones[e.key]){

                e.preventDefault();

                mover(...direcciones[e.key]);
            }
        };

        document.addEventListener(
            "keydown",tecla
        );

        dibujar();
    }

    /* =======================================
       JUEGO 3 - SURICATIN CHEF
    ======================================= */

    function chef(){

        const zona=marco(
            "🍕 Suricatin Chef",
            "Selecciona los ingredientes en el orden del pedido."
        );

        const ingredientes=[
            ["🍞","Masa"],
            ["🍅","Tomate"],
            ["🧀","Queso"],
            ["🍄","Champiñón"],
            ["🥓","Tocino"],
            ["🍍","Piña"]
        ];

        const recetas=[
            {
                nombre:"Pizza clásica",
                lista:[0,1,2]
            },
            {
                nombre:"Pizza de champiñones",
                lista:[0,1,2,3]
            },
            {
                nombre:"Pizza especial",
                lista:[0,1,2,4]
            },
            {
                nombre:"Pizza tropical",
                lista:[0,1,2,5]
            }
        ];

        let tiempo=60;
        let puntos=0;
        let pedidos=0;
        let actual=0;
        let receta;

        zona.innerHTML=`

            <div class="sa-pedido">
                <h2 id="saPedido"></h2>

                <p id="saReceta"
                   style="font-size:30px"></p>

                <p id="saPreparado"></p>

                <p id="saChefMensaje"></p>
            </div>

            <div class="sa-ingredientes">
            </div>

        `;

        function pedido(){

            receta=recetas[
                Math.floor(
                    Math.random()*recetas.length
                )
            ];

            actual=0;

            zona.querySelector("#saPedido")
                .textContent=receta.nombre;

            zona.querySelector("#saReceta")
                .textContent=receta.lista
                    .map(i=>ingredientes[i][0])
                    .join(" ");

            zona.querySelector("#saPreparado")
                .textContent="Tu pizza: ";
        }

        ingredientes.forEach(([e,n],i)=>{

            const boton=document.createElement(
                "button"
            );

            boton.className="sa-ingrediente";

            boton.innerHTML=
                `<span>${e}</span>${n}`;

            boton.onclick=()=>{

                if(!activo)return;

                const mensaje=zona.querySelector(
                    "#saChefMensaje"
                );

                if(i!==receta.lista[actual]){

                    tiempo=Math.max(0,tiempo-3);

                    mensaje.textContent=
                        "¡Ups! Ingrediente equivocado. -3 segundos";

                    if(tiempo===0){

                        finalizar(
                            "chef",puntos,
                            `Preparaste ${pedidos} pizzas.`
                        );

                        return;
                    }

                }else{

                    actual++;

                    zona.querySelector("#saPreparado")
                        .textContent=
                            "Tu pizza: "+
                            receta.lista
                                .slice(0,actual)
                                .map(j=>ingredientes[j][0])
                                .join(" ");

                    mensaje.textContent=
                        "¡Ingrediente correcto!";

                    if(actual===receta.lista.length){

                        puntos+=40;

                        pedidos++;

                        mensaje.textContent=
                            "¡Pedido entregado! +40 puntos";

                        pedido();
                    }
                }

                marcador(
                    `⏱️ ${tiempo}s · Puntos ${puntos} · Pedidos ${pedidos}`
                );
            };

            zona.querySelector(".sa-ingredientes")
                .appendChild(boton);
        });

        pedido();

        marcador("⏱️ 60s · Puntos 0");

        intervalo=setInterval(()=>{

            if(!activo)return;

            tiempo--;

            marcador(
                `⏱️ ${tiempo}s · Puntos ${puntos} · Pedidos ${pedidos}`
            );

            if(tiempo<=0){

                finalizar(
                    "chef",
                    puntos,
                    `Preparaste ${pedidos} deliciosas pizzas.`
                );
            }

        },1000);
    }

    /* =======================================
       JUEGO 4 - PESCA DE REGALITOS
    ======================================= */

    function pesca(){

        const zona=marco(
            "🎣 Pesca de regalitos",
            "Lanza el anzuelo cuando pase un regalo debajo de él."
        );

        const {canvas,ctx}=
            canvasEn(zona,700,360);

        let puntos=0;
        let tiempo=40;
        let ultimo=0;
        let anzuelo=350;
        let espera=0;

        let tesoros=Array.from(
            {length:6},(_,i)=>({

                x:i*145+20,
                y:190+Math.random()*110,
                velocidad:1.4+Math.random()*2,
                raro:i===4

            })
        );

        function pescar(){

            if(!activo || espera>0)return;

            espera=38;

            let objetivo=tesoros
                .filter(t=>Math.abs(t.x-anzuelo)<32)
                .sort((a,b)=>a.y-b.y)[0];

            if(objetivo){

                puntos+=objetivo.raro?50:20;

                objetivo.x=-90;

            }

            marcador(
                `⏱️ ${tiempo}s · Puntos ${puntos}`
            );
        }

        const botones=document.createElement(
            "div"
        );

        botones.className="sa-controles";

        [
            ["⬅",()=>anzuelo=Math.max(45,anzuelo-55)],
            ["🎣 Pescar",pescar],
            ["➡",()=>anzuelo=Math.min(655,anzuelo+55)]
        ].forEach(([texto,accion])=>{

            const b=document.createElement(
                "button"
            );

            b.className="sa-btn";

            b.textContent=texto;

            b.onclick=accion;

            botones.appendChild(b);
        });

        zona.appendChild(botones);

        canvas.addEventListener(
            "pointerdown",e=>{

                const rect=canvas.getBoundingClientRect();

                anzuelo=Math.max(
                    25,
                    Math.min(
                        675,
                        (e.clientX-rect.left)*700/rect.width
                    )
                );
            }
        );

        tecla=e=>{

            if(
                ["ArrowLeft","ArrowRight","Space"]
                    .includes(e.code)
            )e.preventDefault();

            if(e.code==="ArrowLeft"){
                anzuelo=Math.max(30,anzuelo-25);
            }

            if(e.code==="ArrowRight"){
                anzuelo=Math.min(670,anzuelo+25);
            }

            if(e.code==="Space"&&!e.repeat){
                pescar();
            }
        };

        document.addEventListener(
            "keydown",tecla
        );

        function frame(t){

            if(!activo)return;

            const dt=ultimo
                ?Math.min(2,(t-ultimo)/16.67)
                :1;

            ultimo=t;

            espera=Math.max(0,espera-dt);

            ctx.fillStyle="#b9e2dd";

            ctx.fillRect(0,0,700,130);

            const grad=ctx.createLinearGradient(
                0,130,0,360
            );

            grad.addColorStop(0,"#398d9e");
            grad.addColorStop(1,"#194b69");

            ctx.fillStyle=grad;

            ctx.fillRect(0,130,700,230);

            ctx.fillStyle="#d6af70";

            ctx.fillRect(anzuelo-40,100,80,20);

            ctx.font="32px Arial";

            ctx.fillText("🐾",anzuelo-15,96);

            ctx.strokeStyle="#ead8af";

            ctx.lineWidth=2;

            ctx.beginPath();

            ctx.moveTo(anzuelo,105);

            ctx.lineTo(
                anzuelo,
                espera>0?280:165
            );

            ctx.stroke();

            ctx.fillText(
                "🪝",
                anzuelo-14,
                espera>0?300:185
            );

            tesoros.forEach(obj=>{

                obj.x+=obj.velocidad*dt;

                if(obj.x>750){

                    obj.x=-50;

                    obj.y=
                        190+Math.random()*110;
                }

                ctx.font="35px Arial";

                ctx.fillText(
                    obj.raro?"💎":"🎁",
                    obj.x-17,obj.y
                );
            });

            raf=requestAnimationFrame(frame);
        }

        intervalo=setInterval(()=>{

            if(!activo)return;

            tiempo--;

            marcador(
                `⏱️ ${tiempo}s · Puntos ${puntos}`
            );

            if(tiempo<=0){

                finalizar(
                    "pesca",puntos,
                    "¡Terminó nuestra pesca mágica!"
                );
            }

        },1000);

        marcador("⏱️ 40s · Puntos 0");

        raf=requestAnimationFrame(frame);
    }

    /* =======================================
       MENU PRINCIPAL
    ======================================= */

    function iniciar(id){

        const funciones={
            runner,
            laberinto,
            chef,
            pesca
        };

        funciones[id]?.();
    }

    function menu(){

        limpiar();

        main.innerHTML=`

            <small>
                SURICATIN &amp; TAMALITO
            </small>

            <h1>🎮 Suricatin Arcade</h1>

            <p>
                Juega, supera tus récords y
                consigue Suricoins.
            </p>

            <div class="sa-panel">

                Partidas jugadas:
                ${datos.partidas}

            </div>

            <div class="sa-grid">

                ${JUEGOS.map(j=>`

                    <article class="sa-card">

                        <span class="sa-icono">
                            ${j.icono}
                        </span>

                        <h3>${j.titulo}</h3>

                        <p>${j.descripcion}</p>

                        <p>
                            🏆 Récord:
                            ${datos.records[j.id]||0}
                        </p>

                        <button class="sa-btn"
                            data-juego="${j.id}">

                            Jugar

                        </button>

                    </article>

                `).join("")}

            </div>

        `;

        main.querySelectorAll("[data-juego]")
            .forEach(b=>{

                b.onclick=()=>
                    iniciar(b.dataset.juego);
            });

        app.scrollTop=0;
    }

    function cerrar(){

        limpiar();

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

        app.className="sa-app";

        app.innerHTML=`

            <header class="sa-header">

                <h2>🎮 Suricatin Arcade</h2>

                <button class="sa-btn"
                    id="saCerrar">

                    × Salir

                </button>

            </header>

            <main class="sa-main"></main>
        `;

        overflowAnterior=
            document.body.style.overflow;

        document.body.style.overflow="hidden";

        document.body.appendChild(app);

        main=app.querySelector(".sa-main");

        app.querySelector("#saCerrar")
            .onclick=cerrar;

        document.addEventListener(
            "keydown",escape
        );

        menu();
    }

    const entrada=document.createElement(
        "section"
    );

    entrada.id="saEntrada";

    entrada.className="sa-entrada";

    entrada.innerHTML=`

        <small>NUEVA AVENTURA</small>

        <h2>🎮 Suricatin Arcade</h2>

        <p>
            Cuatro videojuegos, nuevos récords
            y premios en Suricoins.
        </p>

        <button class="sa-btn">
            Entrar a nuestra sala de juegos
        </button>

    `;

    entrada.querySelector("button")
        .onclick=abrir;

    const anterior=
        document.getElementById("rxEntrada")||
        document.getElementById("baulEntrada")||
        document.getElementById("swEntry")||
        document.getElementById("smEntrada")||
        document.querySelector(".final-nav");

    if(anterior){

        anterior.after(entrada);

    }else{

        document.body.appendChild(entrada);
    }

    const nav=document.querySelector(
        ".final-nav-interior"
    );

    if(nav){

        const b=document.createElement(
            "button"
        );

        b.className="final-nav-boton";

        b.textContent="🎮 Arcade";

        b.onclick=abrir;

        nav.appendChild(b);
    }

})();

