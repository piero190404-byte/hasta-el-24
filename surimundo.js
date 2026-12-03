
(() => {
    "use strict";

    /* =========================================
       HASTA EL 24 - VERSION 10.0
       SURIMUNDO - NUESTRA CASITA VIRTUAL
    ========================================= */

    const CLAVE = "surimundo-2026-v1";

    const IMG = {
        pareja: "stickers/PAREJA.png",
        portada: "stickers/PORTADA.png",
        abrazo: "stickers/Abrazo navideño entre amigos-2.png",
        besitos: "stickers/Suricata y tamalito celebran la Navidad-4.png",
        dormir: "stickers/Sueños navideños junto a la ventana-5.png",
        regalos: "stickers/Regalos navideños bajo el árbol-1.png",
        arbol: "stickers/Navidad acogedora junto al árbol-3.png"
    };

    const ALIMENTOS = [
        {id:"pizza", emoji:"🍕", nombre:"Pizza", precio:15, valor:30},
        {id:"tamal", emoji:"🫔", nombre:"Tamalito", precio:10, valor:25},
        {id:"chocolate", emoji:"🍫", nombre:"Chocolate", precio:12, valor:20},
        {id:"galleta", emoji:"🍪", nombre:"Galletitas", precio:5, valor:12},
        {id:"leche", emoji:"🥛", nombre:"Lechita", precio:5, valor:15},
        {id:"fruta", emoji:"🍓", nombre:"Fresitas", precio:8, valor:18}
    ];

    const PREMIOS = [
        {id:"besos", emoji:"😘", nombre:"20 besitos", precio:20},
        {id:"abrazo", emoji:"🫂", nombre:"Abrazo infinito", precio:30},
        {id:"choco", emoji:"🍫", nombre:"Un chocolate", precio:50},
        {id:"pelicula", emoji:"🎬", nombre:"Tarde de películas", precio:80},
        {id:"cita", emoji:"🍕", nombre:"Cita comiendo pizza", precio:100},
        {id:"sorpresa", emoji:"🎁", nombre:"Regalo misterioso", precio:200}
    ];

    const DECORACIONES = [
        {id:"arbol", emoji:"🎄", nombre:"Arbolito navideño", precio:40},
        {id:"oso", emoji:"🧸", nombre:"Osito de peluche", precio:25},
        {id:"planta", emoji:"🪴", nombre:"Plantita de amor", precio:20},
        {id:"cuadro", emoji:"🖼️", nombre:"Nuestro retrato", precio:35},
        {id:"estrella", emoji:"🌟", nombre:"Estrella dorada", precio:50},
        {id:"regalo", emoji:"🎁", nombre:"Regalo decorativo", precio:30},
        {id:"luna", emoji:"🌙", nombre:"Lamparita lunar", precio:45},
        {id:"flores", emoji:"💐", nombre:"Flores para Tamalito", precio:30}
    ];

    const LOGROS = [
        {id:"primero", emoji:"🌱", nombre:"Una nueva aventura", premio:10,
            validar:s=>s.visitas>=1},
        {id:"chef", emoji:"👨‍🍳", nombre:"Chef del amor", premio:25,
            validar:s=>s.acciones.comer>=5},
        {id:"besitos", emoji:"💋", nombre:"Besitos infinitos", premio:25,
            validar:s=>s.acciones.beso>=10},
        {id:"limpio", emoji:"🫧", nombre:"Suricatin limpito", premio:20,
            validar:s=>s.acciones.bano>=5},
        {id:"dormilon", emoji:"🌙", nombre:"Dulces sueños", premio:20,
            validar:s=>s.acciones.dormir>=5},
        {id:"decorador", emoji:"🏠", nombre:"Nuestro hogar", premio:50,
            validar:s=>s.decoraciones.length>=4},
        {id:"comprador", emoji:"🎁", nombre:"Coleccionista de amor", premio:30,
            validar:s=>s.canjes.length>=3},
        {id:"semana", emoji:"📅", nombre:"Una semanita juntos", premio:50,
            validar:s=>s.visitas>=7},
        {id:"nivel5", emoji:"👑", nombre:"Maestro del cariño", premio:75,
            validar:s=>s.xp>=400},
        {id:"navidad", emoji:"⭐", nombre:"Nuestra Navidad completa", premio:500,
            validar:s=>s.recompensas.filter(x=>x.startsWith("regalo-")).length===24}
    ];

    /* =========================================
       BASE DE DATOS LOCAL
    ========================================= */

    function hoy() {
        return new Intl.DateTimeFormat("en-CA",{
            timeZone:"America/Lima",
            year:"numeric",
            month:"2-digit",
            day:"2-digit"
        }).formatToParts(new Date())
          .filter(p=>p.type!=="literal")
          .reduce((o,p)=>({...o,[p.type]:p.value}),{});
    }

    function fecha() {
        const f=hoy();
        return `${f.year}-${f.month}-${f.day}`;
    }

    const inicial = {
        monedas:100,
        xp:0,
        saciedad:75,
        felicidad:80,
        higiene:85,
        energia:90,
        carino:90,
        visitas:0,
        ultimaVisita:"",
        ultimoCuidado:"",
        ultimoCambio:Date.now(),
        inventario:{galleta:2,leche:1,tamal:1},
        decoraciones:[],
        logros:[],
        canjes:[],
        recompensas:[],
        historial:[],
        acciones:{
            comer:0,
            beso:0,
            bano:0,
            dormir:0,
            jugar:0
        }
    };

    let estado;

    try {
        const guardado = JSON.parse(
            localStorage.getItem(CLAVE) || "null"
        );

        estado = guardado
            ? {
                ...inicial,
                ...guardado,
                acciones:{
                    ...inicial.acciones,
                    ...guardado.acciones
                }
            }
            : inicial;

    } catch {
        estado = inicial;
    }

    let errorGuardado = false;

    function guardar() {
        try {
            localStorage.setItem(
                CLAVE,
                JSON.stringify(estado)
            );
            errorGuardado = false;
        } catch {
            errorGuardado = true;
        }
    }

    function limitar(v) {
        return Math.max(0,Math.min(100,v));
    }

    function nivel() {
        return 1+Math.floor(estado.xp/100);
    }

    function registrar(texto) {
        estado.historial.unshift({
            texto,
            fecha:new Date().toISOString()
        });

        estado.historial =
            estado.historial.slice(0,100);
    }

    function ganar(cantidad,motivo,id) {

        if(id && estado.recompensas.includes(id)){
            return false;
        }

        if(id) estado.recompensas.push(id);

        estado.monedas += cantidad;

        registrar(`+${cantidad} SC · ${motivo}`);

        guardar();

        return true;
    }

    function gastar(cantidad,motivo) {

        if(estado.monedas<cantidad){
            return false;
        }

        estado.monedas-=cantidad;

        registrar(`-${cantidad} SC · ${motivo}`);

        guardar();

        return true;
    }

    function comprobarLogros() {

        LOGROS.forEach(logro=>{

            if(
                !estado.logros.includes(logro.id)
                && logro.validar(estado)
            ){

                estado.logros.push(logro.id);

                ganar(
                    logro.premio,
                    `Logro: ${logro.nombre}`,
                    `logro-${logro.id}`
                );
            }

        });

        guardar();
    }

    /* =========================================
       SINCRONIZAR CON CALENDARIO EXISTENTE
    ========================================= */

    function sincronizar() {

        if(typeof estaAbierto==="function"){

            for(let dia=1;dia<=24;dia++){

                if(estaAbierto(dia)){

                    ganar(
                        10,
                        `Regalo del día ${dia}`,
                        `regalo-${dia}`
                    );
                }
            }
        }

        try {

            const premios=JSON.parse(
                localStorage.getItem(
                    "tamalito-premios-2026"
                )||"[]"
            );

            if(Array.isArray(premios)){

                premios.forEach(p=>{

                    const dia=Number(p.dia);

                    if(
                        Number.isInteger(dia)
                        && dia>=1
                        && dia<=24
                        && typeof estaAbierto==="function"
                        && estaAbierto(dia)
                    ){
                        ganar(
                            30,
                            `Minijuego del día ${dia}`,
                            `juego-${dia}`
                        );
                    }

                });
            }

        } catch {}

        if(estado.ultimaVisita!==fecha()){

            estado.ultimaVisita=fecha();

            estado.visitas++;

            ganar(
                5,
                "Visita diaria",
                `visita-${fecha()}`
            );
        }

        if(fecha()==="2026-12-14"){

            ganar(
                100,
                "Nuestro aniversario",
                "aniversario-diciembre"
            );
        }

        comprobarLogros();
    }

    /* =========================================
       EVOLUCION SUAVE DE LA MASCOTA
    ========================================= */

    function actualizarNecesidades(){

        const horas=Math.max(
            0,
            (Date.now()-estado.ultimoCambio)/3600000
        );

        if(horas<1) return;

        const tiempo=Math.min(
            24,
            Math.floor(horas)
        );

        estado.saciedad=Math.max(
            35,
            estado.saciedad-tiempo*2
        );

        estado.higiene=Math.max(
            40,
            estado.higiene-tiempo
        );

        estado.felicidad=Math.max(
            50,
            estado.felicidad-tiempo
        );

        estado.ultimoCambio=Date.now();

        guardar();
    }

    function premiarCuidado(){

        if(estado.ultimoCuidado!==fecha()){

            estado.ultimoCuidado=fecha();

            ganar(
                10,
                "Cuidaste a Suricatin",
                `cuidado-${fecha()}`
            );
        }
    }

    /* =========================================
       DISEÑO PREMIUM
    ========================================= */

    const css=document.createElement("style");

    css.textContent=`

        .sm-app{
            position:fixed;
            inset:0;
            z-index:30000;
            background:#14291f;
            color:#f5e6ce;
            overflow-y:auto;
            font-family:Georgia,serif;
        }

        .sm-app *{
            box-sizing:border-box;
        }

        .sm-header{
            position:sticky;
            top:0;
            z-index:10;
            background:#203b2df5;
            border-bottom:1px solid #bda166;
            padding:14px;
            display:flex;
            align-items:center;
            gap:12px;
        }

        .sm-header-info{
            flex:1;
        }

        .sm-header h2{
            color:#f4d391;
            font-size:20px;
            margin:0;
        }

        .sm-header small{
            font-size:11px;
        }

        .sm-saldo{
            background:#e6c67f;
            color:#68471e;
            padding:10px 14px;
            border-radius:25px;
            font-weight:bold;
            white-space:nowrap;
        }

        .sm-cerrar{
            border:1px solid #d4b879;
            background:transparent;
            color:#fff;
            border-radius:50%;
            width:36px;
            height:36px;
            cursor:pointer;
            font-size:22px;
        }

        .sm-contenido{
            max-width:1050px;
            margin:auto;
            padding:22px 15px 110px;
        }

        .sm-menu{
            position:sticky;
            bottom:0;
            z-index:10;
            background:#203b2df8;
            border-top:1px solid #c3a466;
            padding:12px 8px;
            display:flex;
            justify-content:center;
            gap:5px;
            overflow:auto;
        }

        .sm-menu button{
            min-width:65px;
            border:0;
            background:transparent;
            color:#f4e5c5;
            border-radius:12px;
            padding:10px 9px;
            cursor:pointer;
            font-family:inherit;
            font-size:11px;
        }

        .sm-menu button span{
            display:block;
            font-size:22px;
            margin-bottom:4px;
        }

        .sm-menu button.activo{
            background:#9e3025;
        }

        .sm-hero{
            border:1px solid #c7a568;
            background:linear-gradient(
                145deg,#34513b,#213426
            );
            border-radius:22px;
            padding:20px;
            text-align:center;
            margin-bottom:18px;
        }

        .sm-hero h1{
            color:#f1d290;
            font-size:clamp(25px,5vw,42px);
            margin:10px 0;
        }

        .sm-habitacion{
            position:relative;
            border:3px double #c6a567;
            border-radius:22px;
            overflow:hidden;
            background:#bda27d;
            min-height:300px;
            margin:15px 0;
        }

        .sm-habitacion img{
            width:100%;
            height:clamp(270px,45vw,430px);
            object-fit:contain;
            display:block;
            background:#e9d9bc;
        }

        .sm-habitacion.animar img{
            animation:sm-saltar .65s ease;
        }

        @keyframes sm-saltar{
            0%,100%{transform:translateY(0)}
            40%{transform:translateY(-12px) scale(1.03)}
        }

        .sm-ambiente{
            position:absolute;
            top:12px;
            left:12px;
            padding:8px 12px;
            color:#fff;
            border-radius:15px;
            background:#193724dd;
            font-size:12px;
        }

        .sm-decoracion{
            display:flex;
            gap:10px;
            justify-content:center;
            flex-wrap:wrap;
            background:#423423;
            padding:14px;
            font-size:30px;
        }

        .sm-dialogo{
            position:relative;
            background:#f5e5c8;
            color:#7c3226;
            border:1px solid #d8b77a;
            border-radius:16px;
            padding:17px;
            line-height:1.6;
            min-height:65px;
            margin:15px 0;
            font-size:17px;
        }

        .sm-grid{
            display:grid;
            grid-template-columns:repeat(3,1fr);
            gap:12px;
        }

        .sm-item{
            padding:17px 12px;
            background:#f6e7cd;
            border:1px solid #d6b77a;
            border-radius:17px;
            color:#773025;
            text-align:center;
        }

        .sm-item h3{
            font-size:17px;
            margin:10px 0;
        }

        .sm-emoji{
            font-size:43px;
            display:block;
            margin:8px 0;
        }

        .sm-item p{
            font-size:13px;
            line-height:1.5;
        }

        .sm-btn{
            border:1px solid #d3b777;
            background:#a92e23;
            color:#fff0d4;
            padding:11px 16px;
            border-radius:22px;
            font-family:inherit;
            cursor:pointer;
            font-size:13px;
            margin:4px;
        }

        .sm-btn:disabled{
            opacity:.5;
            cursor:not-allowed;
        }

        .sm-stats{
            display:grid;
            grid-template-columns:repeat(2,1fr);
            gap:10px;
            margin:20px 0;
        }

        .sm-stat{
            background:#ffffff0a;
            padding:12px;
            border-radius:13px;
            border:1px solid #b59a6333;
        }

        .sm-stat-label{
            display:flex;
            justify-content:space-between;
            font-size:12px;
            margin-bottom:8px;
        }

        .sm-barra{
            height:8px;
            background:#ffffff20;
            border-radius:20px;
            overflow:hidden;
        }

        .sm-barra div{
            height:100%;
            border-radius:20px;
            background:#d6bc77;
        }

        .sm-titulo{
            font-size:27px;
            color:#efd294;
            text-align:center;
            margin:18px 0;
        }

        .sm-toast{
            position:fixed;
            bottom:100px;
            left:50%;
            transform:translateX(-50%);
            max-width:90%;
            padding:14px 20px;
            background:#f1d89f;
            color:#702b23;
            border-radius:16px;
            box-shadow:0 8px 30px #0005;
            z-index:31000;
            text-align:center;
            font-weight:bold;
        }

        .sm-logro{
            opacity:.48;
        }

        .sm-logro.desbloqueado{
            opacity:1;
            background:linear-gradient(
                #fff0c8,#dfc17e
            );
        }

        .sm-historial{
            padding:13px;
            margin:8px 0;
            background:#ffffff09;
            border-radius:12px;
            border:1px solid #ffffff12;
        }

        .sm-entrada{
            max-width:1100px;
            margin:18px auto;
            padding:20px;
            background:linear-gradient(
                120deg,#284b33,#162c20
            );
            border:2px solid #c6a15b;
            color:#f5e7cc;
            border-radius:20px;
            text-align:center;
        }

        .sm-entrada h2{
            color:#efd194;
            font-family:Georgia,serif;
        }

        .sm-particula{
            position:absolute;
            bottom:30%;
            pointer-events:none;
            font-size:30px;
            z-index:5;
            animation:sm-flotar 1.7s ease-out forwards;
        }

        @keyframes sm-flotar{
            to{
                transform:translateY(-150px) scale(1.5);
                opacity:0;
            }
        }

        @media(max-width:650px){

            .sm-grid{
                grid-template-columns:repeat(2,1fr);
                gap:8px;
            }

            .sm-item{
                padding:12px 7px;
            }

            .sm-header{
                gap:6px;
                padding:10px;
            }

            .sm-header h2{
                font-size:16px;
            }

            .sm-saldo{
                font-size:12px;
                padding:9px;
            }

            .sm-menu{
                justify-content:space-between;
            }

            .sm-menu button{
                min-width:52px;
                font-size:10px;
                padding:8px 5px;
            }

            .sm-entrada{
                margin:15px 10px;
            }
        }

        @media(prefers-reduced-motion:reduce){
            .sm-habitacion img,
            .sm-particula{
                animation:none!important;
            }
        }

    `;

    document.head.appendChild(css);

    /* =========================================
       INTERFAZ DEL MUNDO
    ========================================= */

    let app=null;
    let contenido=null;
    let pagina="casa";
    let habitacion="sala";
    let mensaje="¡Hola, mi Tamalito! Te estaba esperando.";
    let overflowAnterior="";
    let temporizadorToast;

    const HABITACIONES={
        sala:{nombre:"Nuestra salita",imagen:IMG.pareja},
        cocina:{nombre:"Cocina de Suricatin",imagen:IMG.pareja},
        dormitorio:{nombre:"Dulces sueños",imagen:IMG.dormir},
        bano:{nombre:"Nuestro bañito",imagen:IMG.pareja},
        juegos:{nombre:"Cuarto de juegos",imagen:IMG.regalos},
        amor:{nombre:"Rincón de los mimitos",imagen:IMG.besitos}
    };

    function aviso(texto){

        document.querySelector(".sm-toast")?.remove();

        clearTimeout(temporizadorToast);

        const toast=document.createElement("div");

        toast.className="sm-toast";

        toast.textContent=texto;

        toast.setAttribute("role","status");

        document.body.appendChild(toast);

        temporizadorToast=setTimeout(
            ()=>toast.remove(),3000
        );
    }

    function actualizarSaldo(){

        if(app){

            app.querySelector(".sm-saldo")
                .textContent=`🪙 ${estado.monedas} SC`;

            app.querySelector(".sm-nivel")
                .textContent=`Nivel ${nivel()} · ${estado.xp} XP`;
        }

        const saldo=document.getElementById(
            "smSaldoEntrada"
        );

        if(saldo){
            saldo.textContent=estado.monedas;
        }
    }

    function imagenRuta(ruta){
        return ruta.split("/")
            .map(encodeURIComponent)
            .join("/");
    }

    function particulas(emoji){

        const cuarto=app?.querySelector(
            ".sm-habitacion"
        );

        if(!cuarto)return;

        cuarto.classList.remove("animar");

        void cuarto.offsetWidth;

        cuarto.classList.add("animar");

        for(let i=0;i<12;i++){

            const p=document.createElement("span");

            p.className="sm-particula";

            p.textContent=emoji;

            p.style.left=`${5+Math.random()*85}%`;

            p.style.animationDelay=
                `${Math.random()*.4}s`;

            cuarto.appendChild(p);

            setTimeout(()=>p.remove(),2200);
        }
    }

    function cuidar(tipo){

        let emoji="❤️";

        switch(tipo){

            case "beso":

                if(estado.carino>=100){
                    aviso("¡Suricatin está llenito de amor!");
                    return;
                }

                estado.carino=limitar(estado.carino+15);
                estado.felicidad=limitar(estado.felicidad+8);
                estado.acciones.beso++;

                mensaje="¡Muak, muak! Te amo, mi Tamalito.";

                habitacion="amor";

                emoji="💋";

                break;

            case "bano":

                if(estado.higiene>=100){
                    aviso("Suricatin ya está limpito.");
                    return;
                }

                estado.higiene=limitar(estado.higiene+25);
                estado.acciones.bano++;

                mensaje="¡Burbujitas! Ahora huelo muy rico.";

                habitacion="bano";

                emoji="🫧";

                break;

            case "dormir":

                if(estado.energia>=100){
                    aviso("¡Ya descansé muchísimo!");
                    return;
                }

                estado.energia=limitar(estado.energia+30);
                estado.acciones.dormir++;

                mensaje="Zzz... soñando con mi Tamalito.";

                habitacion="dormitorio";

                emoji="💤";

                break;

            case "jugar":

                if(estado.energia<10){
                    aviso("Primero déjame descansar.");
                    return;
                }

                if(estado.felicidad>=100){
                    aviso("¡Estoy demasiado feliz!");
                    return;
                }

                estado.energia=limitar(estado.energia-10);
                estado.felicidad=limitar(estado.felicidad+20);
                estado.carino=limitar(estado.carino+5);
                estado.acciones.jugar++;

                mensaje="¡Yupi! Me encanta jugar contigo.";

                habitacion="juegos";

                emoji="🎉";

                break;
        }

        estado.xp+=5;

        premiarCuidado();

        comprobarLogros();

        guardar();

        mostrar();

        particulas(emoji);
    }

    function comprarComida(id){

        const comida=ALIMENTOS.find(
            a=>a.id===id
        );

        if(!comida)return;

        if(!gastar(comida.precio,comida.nombre)){

            aviso("Necesitas más Suricoins.");

            return;
        }

        estado.inventario[id]=
            (estado.inventario[id]||0)+1;

        guardar();

        mostrar();

        aviso(`${comida.emoji} Guardado en tu alacena.`);
    }

    function alimentar(id){

        const comida=ALIMENTOS.find(
            a=>a.id===id
        );

        if(!comida)return;

        if(!estado.inventario[id]){

            aviso("Primero compra este alimento.");

            return;
        }

        if(estado.saciedad>=100){

            aviso("¡Mi pancita ya está llenita!");

            return;
        }

        estado.inventario[id]--;

        estado.saciedad=limitar(
            estado.saciedad+comida.valor
        );

        estado.felicidad=limitar(
            estado.felicidad+5
        );

        estado.acciones.comer++;

        estado.xp+=5;

        mensaje=`¡Ñam, ñam! Gracias por mi ${comida.nombre.toLowerCase()}, mi amor.`;

        habitacion="cocina";

        premiarCuidado();

        comprobarLogros();

        guardar();

        mostrar();

        particulas(comida.emoji);

        aviso("¡Suricatin comió feliz!");
    }

    /* =========================================
       HABITACIONES
    ========================================= */

    function barra(nombre,valor){

        return `
            <div class="sm-stat">
                <div class="sm-stat-label">
                    <span>${nombre}</span>
                    <strong>${valor}%</strong>
                </div>
                <div class="sm-barra">
                    <div style="width:${valor}%"></div>
                </div>
            </div>
        `;
    }

    function vistaCasa(){

        const cuarto=HABITACIONES[habitacion];

        contenido.innerHTML=`

            <div class="sm-hero">

                <small>BIENVENIDA A NUESTRO HOGAR</small>

                <h1>La casita de Suricatin</h1>

                <p>Un lugarcito hecho con amor.</p>

                <div class="sm-habitacion">

                    <span class="sm-ambiente">
                        ${cuarto.nombre}
                    </span>

                    <img id="smMascotaImagen"
                        src="${imagenRuta(cuarto.imagen)}"
                        alt="Suricatin y Tamalito">

                    <div class="sm-decoracion">

                        ${estado.decoraciones.map(id=>
                            DECORACIONES.find(d=>d.id===id)?.emoji||""
                        ).join(" ")||"🏠 ❤️"}

                    </div>

                </div>

                <div class="sm-dialogo"
                    id="smDialogo"></div>

                <div class="sm-grid">

                    ${[
                        ["cocina","🍕","Cocina"],
                        ["dormitorio","🛏️","Dormitorio"],
                        ["bano","🛁","Baño"],
                        ["juegos","🧸","Juguetes"],
                        ["amor","💋","Mimitos"],
                        ["sala","🏠","Salita"]
                    ].map(([id,e,n])=>`

                        <button class="sm-item"
                            data-habitacion="${id}"
                            style="cursor:pointer;font-family:inherit">

                            <span class="sm-emoji">${e}</span>

                            <strong>${n}</strong>

                        </button>

                    `).join("")}

                </div>

                <div class="sm-stats">

                    ${barra("🍕 Saciedad",estado.saciedad)}
                    ${barra("😊 Felicidad",estado.felicidad)}
                    ${barra("🫧 Higiene",estado.higiene)}
                    ${barra("⚡ Energía",estado.energia)}
                    ${barra("❤️ Cariño",estado.carino)}

                    <div class="sm-stat">
                        <div class="sm-stat-label">
                            <span>⭐ Experiencia</span>
                            <strong>${estado.xp%100}/100</strong>
                        </div>
                        <div class="sm-barra">
                            <div style="width:${estado.xp%100}%"></div>
                        </div>
                    </div>

                </div>

            </div>

            <div id="smActividad"></div>

        `;

        contenido.querySelector(
            "#smDialogo"
        ).textContent=mensaje;

        const img=contenido.querySelector(
            "#smMascotaImagen"
        );

        img.onerror=()=>{
            img.onerror=null;
            img.src=IMG.pareja;
        };

        contenido.querySelectorAll(
            "[data-habitacion]"
        ).forEach(b=>{

            b.onclick=()=>{

                habitacion=b.dataset.habitacion;

                const textos={
                    sala:"¡Qué bonito es nuestro hogar!",
                    cocina:"¿Qué comidita prepararemos hoy?",
                    dormitorio:"Ven a dormir juntito conmigo.",
                    bano:"¡Hora de las burbujitas!",
                    juegos:"¡Vamos a jugar, mi Tamalito!",
                    amor:"Tengo muchos besitos guardados para ti."
                };

                mensaje=textos[habitacion];

                mostrar();

                contenido.querySelector(
                    "#smActividad"
                )?.scrollIntoView({
                    behavior:"smooth",
                    block:"nearest"
                });
            };
        });

        const actividad=contenido.querySelector(
            "#smActividad"
        );

        if(habitacion==="cocina"){

            actividad.innerHTML=`

                <h2 class="sm-titulo">
                    Nuestra alacena
                </h2>

                <div class="sm-grid">

                    ${ALIMENTOS.map(a=>`

                        <article class="sm-item">

                            <span class="sm-emoji">${a.emoji}</span>

                            <h3>${a.nombre}</h3>

                            <p>
                                Disponibles:
                                <strong>
                                    ${estado.inventario[a.id]||0}
                                </strong>
                            </p>

                            <p>+${a.valor}% saciedad</p>

                            <button class="sm-btn"
                                data-comer="${a.id}"
                                ${!estado.inventario[a.id]?"disabled":""}>
                                Alimentar
                            </button>

                            <button class="sm-btn"
                                data-comprar="${a.id}"
                                ${estado.monedas<a.precio?"disabled":""}>
                                🪙 ${a.precio}
                            </button>

                        </article>

                    `).join("")}

                </div>

            `;

            actividad.querySelectorAll(
                "[data-comer]"
            ).forEach(b=>{
                b.onclick=()=>alimentar(b.dataset.comer);
            });

            actividad.querySelectorAll(
                "[data-comprar]"
            ).forEach(b=>{
                b.onclick=()=>comprarComida(b.dataset.comprar);
            });

        }else{

            const actividades={
                dormitorio:["🌙","Arropar a Suricatin","dormir"],
                bano:["🫧","Preparar un bañito","bano"],
                juegos:["🧸","Jugar juntitos","jugar"],
                amor:["💋","Llenarlo de besitos","beso"],
                sala:["❤️","Darle un mimito","beso"]
            };

            const [e,n,t]=actividades[habitacion];

            actividad.innerHTML=`

                <div class="sm-hero">

                    <span class="sm-emoji">${e}</span>

                    <h2>${n}</h2>

                    <button class="sm-btn"
                        id="smCuidar">
                        ${n}
                    </button>

                </div>

            `;

            actividad.querySelector(
                "#smCuidar"
            ).onclick=()=>cuidar(t);
        }
    }

    /* =========================================
       TIENDA DE AMOR
    ========================================= */

    function vistaTienda(){

        contenido.innerHTML=`

            <h1 class="sm-titulo">
                Nuestra tiendita de amor
            </h1>

            <div class="sm-hero">
                Canjea tus Suricoins por premios
                de tu Suricatin.
            </div>

            <div class="sm-grid">

                ${PREMIOS.map(p=>`

                    <article class="sm-item">

                        <span class="sm-emoji">${p.emoji}</span>

                        <h3>${p.nombre}</h3>

                        <p>🪙 ${p.precio} SC</p>

                        <button class="sm-btn"
                            data-premio="${p.id}"
                            ${estado.monedas<p.precio?"disabled":""}>

                            Canjear premio

                        </button>

                    </article>

                `).join("")}

            </div>

        `;

        contenido.querySelectorAll(
            "[data-premio]"
        ).forEach(b=>{

            b.onclick=()=>{

                const p=PREMIOS.find(
                    x=>x.id===b.dataset.premio
                );

                if(!p)return;

                if(!confirm(
                    `¿Canjear ${p.nombre} por ${p.precio} Suricoins?`
                ))return;

                if(!gastar(p.precio,p.nombre)){

                    aviso("No tienes suficientes monedas.");

                    return;
                }

                estado.canjes.unshift({

                    id:globalThis.crypto?.randomUUID?.()
                        ||`${Date.now()}-${Math.random()}`,

                    nombre:p.nombre,

                    emoji:p.emoji,

                    precio:p.precio,

                    fecha:fecha()

                });

                guardar();

                comprobarLogros();

                mostrar();

                aviso("¡Vale romántico guardado!");
            };
        });
    }

    /* =========================================
       DECORACION DE NUESTRA CASITA
    ========================================= */

    function vistaDecorar(){

        contenido.innerHTML=`

            <h1 class="sm-titulo">
                Construyamos nuestro hogar
            </h1>

            <div class="sm-hero">
                Compra adornitos para personalizar
                la casita de Suricatin.
            </div>

            <div class="sm-grid">

                ${DECORACIONES.map(d=>{

                    const comprado=
                        estado.decoraciones.includes(d.id);

                    return `

                        <article class="sm-item">

                            <span class="sm-emoji">${d.emoji}</span>

                            <h3>${d.nombre}</h3>

                            <p>🪙 ${d.precio}</p>

                            <button class="sm-btn"
                                data-decoracion="${d.id}"
                                ${comprado||estado.monedas<d.precio?"disabled":""}>

                                ${comprado?"En tu casita ✓":"Comprar"}

                            </button>

                        </article>

                    `;

                }).join("")}

            </div>

        `;

        contenido.querySelectorAll(
            "[data-decoracion]"
        ).forEach(b=>{

            b.onclick=()=>{

                const d=DECORACIONES.find(
                    x=>x.id===b.dataset.decoracion
                );

                if(!d)return;

                if(estado.decoraciones.includes(d.id))return;

                if(!gastar(d.precio,d.nombre))return;

                estado.decoraciones.push(d.id);

                estado.xp+=10;

                guardar();

                comprobarLogros();

                mostrar();

                aviso("¡Nuevo adornito en nuestra casita!");
            };
        });
    }

    /* =========================================
       LOGROS SECRETOS
    ========================================= */

    function vistaLogros(){

        contenido.innerHTML=`

            <h1 class="sm-titulo">
                Nuestros logros secretos
            </h1>

            <div class="sm-hero">

                <span class="sm-emoji">🏆</span>

                <h2>
                    ${estado.logros.length}
                    de ${LOGROS.length}
                </h2>

                <p>Medallitas coleccionadas</p>

            </div>

            <div class="sm-grid">

                ${LOGROS.map(l=>{

                    const obtenido=
                        estado.logros.includes(l.id);

                    return `

                        <article class="sm-item sm-logro
                            ${obtenido?"desbloqueado":""}">

                            <span class="sm-emoji">
                                ${obtenido?l.emoji:"🔒"}
                            </span>

                            <h3>
                                ${obtenido?l.nombre:"Logro misterioso"}
                            </h3>

                            <p>
                                ${obtenido
                                    ?`Obtenido · +${l.premio} SC`
                                    :"Sigue explorando"}
                            </p>

                        </article>

                    `;

                }).join("")}

            </div>

        `;
    }

    /* =========================================
       VALES ROMANTICOS
    ========================================= */

    function vistaVales(){

        contenido.innerHTML=`

            <h1 class="sm-titulo">
                Mis vales de amor
            </h1>

            <div class="sm-hero">
                Aquí estarán todos los premios
                que puedes reclamarle a Suricatin.
            </div>

            <div id="smListaVales"
                class="sm-grid"></div>

        `;

        const lista=contenido.querySelector(
            "#smListaVales"
        );

        if(!estado.canjes.length){

            const p=document.createElement("p");

            p.textContent=
                "Todavía no tienes vales. Visita nuestra tiendita.";

            lista.appendChild(p);

            return;
        }

        estado.canjes.forEach(v=>{

            const tarjeta=document.createElement("article");

            tarjeta.className="sm-item";

            const emoji=document.createElement("span");

            emoji.className="sm-emoji";

            emoji.textContent=v.emoji;

            const nombre=document.createElement("h3");

            nombre.textContent=v.nombre;

            const fechaVale=document.createElement("p");

            fechaVale.textContent=
                `Canjeado: ${v.fecha}`;

            const boton=document.createElement("button");

            boton.className="sm-btn";

            boton.textContent="Compartir vale 💌";

            boton.onclick=()=>{

                const texto=
                    `VALE DE AMOR ❤️\n\n${v.nombre}\nCanjeado por ${v.precio} Suricoins.\nFecha: ${v.fecha}\n\nDe Tamalito para Suricatin.`;

                if(navigator.share){

                    navigator.share({text:texto})
                        .catch(()=>{});

                }else{

                    window.open(
                        `https://wa.me/?text=${encodeURIComponent(texto)}`,
                        "_blank",
                        "noopener,noreferrer"
                    );
                }
            };

            tarjeta.append(
                emoji,nombre,fechaVale,boton
            );

            lista.appendChild(tarjeta);
        });
    }

    /* =========================================
       CARTERA E HISTORIAL
    ========================================= */

    function vistaCartera(){

        contenido.innerHTML=`

            <h1 class="sm-titulo">
                Mi cartera de Suricoins
            </h1>

            <div class="sm-hero">

                <span class="sm-emoji">🪙</span>

                <h1>${estado.monedas} SC</h1>

                <p>Saldo disponible</p>

                <p>
                    Nivel ${nivel()} · ${estado.xp} XP
                </p>

                <p>${estado.visitas} días visitados</p>

            </div>

            <h2 class="sm-titulo">
                Mis movimientos
            </h2>

            <div id="smHistorial"></div>

        `;

        const lista=contenido.querySelector(
            "#smHistorial"
        );

        estado.historial.forEach(m=>{

            const item=document.createElement("div");

            item.className="sm-historial";

            item.textContent=m.texto;

            lista.appendChild(item);
        });
    }

    /* =========================================
       NAVEGACION GENERAL
    ========================================= */

    function mostrar(){

        if(!app)return;

        const vistas={
            casa:vistaCasa,
            tienda:vistaTienda,
            decorar:vistaDecorar,
            logros:vistaLogros,
            vales:vistaVales,
            cartera:vistaCartera
        };

        vistas[pagina]();

        app.querySelectorAll(
            "[data-pagina]"
        ).forEach(b=>{

            b.classList.toggle(
                "activo",
                b.dataset.pagina===pagina
            );
        });

        actualizarSaldo();

        if(errorGuardado){

            aviso(
                "El navegador no permite guardar el progreso."
            );
        }
    }

    function cerrar(){

        if(!app)return;

        guardar();

        app.remove();

        app=null;

        contenido=null;

        document.body.style.overflow=overflowAnterior;

        document.removeEventListener(
            "keydown",escape
        );

        actualizarSaldo();
    }

    function escape(e){

        if(e.key==="Escape")cerrar();
    }

    function abrir(){

        if(app)return;

        sincronizar();

        actualizarNecesidades();

        app=document.createElement("section");

        app.className="sm-app";

        app.innerHTML=`

            <header class="sm-header">

                <div class="sm-header-info">

                    <h2>Surimundo</h2>

                    <small class="sm-nivel"></small>

                </div>

                <div class="sm-saldo"></div>

                <button class="sm-cerrar"
                    aria-label="Cerrar Surimundo">
                    ×
                </button>

            </header>

            <main class="sm-contenido"></main>

            <nav class="sm-menu">

                ${[
                    ["casa","🏠","Casita"],
                    ["tienda","🛍️","Tienda"],
                    ["decorar","🪴","Decorar"],
                    ["logros","🏆","Logros"],
                    ["vales","🎫","Vales"],
                    ["cartera","🪙","Cartera"]
                ].map(([id,e,n])=>`

                    <button data-pagina="${id}">

                        <span>${e}</span>

                        ${n}

                    </button>

                `).join("")}

            </nav>

        `;

        document.body.appendChild(app);

        overflowAnterior=document.body.style.overflow;

        document.body.style.overflow="hidden";

        contenido=app.querySelector(
            ".sm-contenido"
        );

        app.querySelector(
            ".sm-cerrar"
        ).onclick=cerrar;

        app.querySelectorAll(
            "[data-pagina]"
        ).forEach(b=>{

            b.onclick=()=>{

                pagina=b.dataset.pagina;

                mostrar();

                app.scrollTop=0;
            };
        });

        document.addEventListener(
            "keydown",escape
        );

        mostrar();
    }

    /* =========================================
       INSTALAR ACCESO PRINCIPAL
    ========================================= */

    function instalar(){

        if(document.getElementById("smEntrada"))return;

        sincronizar();

        actualizarNecesidades();

        const entrada=document.createElement("section");

        entrada.id="smEntrada";

        entrada.className="sm-entrada";

        entrada.innerHTML=`

            <small>NUEVA AVENTURA DESBLOQUEADA</small>

            <h2>🏠 Bienvenida a Surimundo</h2>

            <p>
                Cuida a tu Suricatin, gana monedas,
                compra regalitos y decora nuestro hogar.
            </p>

            <p>

                🪙 <strong id="smSaldoEntrada">
                    ${estado.monedas}
                </strong> Suricoins

            </p>

            <button class="sm-btn">
                Entrar a nuestra casita ❤️
            </button>

        `;

        entrada.querySelector("button")
            .onclick=abrir;

        const nav=document.querySelector(
            ".final-nav"
        );

        if(nav){

            nav.after(entrada);

            const menu=nav.querySelector(
                ".final-nav-interior"
            );

            if(menu){

                const boton=document.createElement(
                    "button"
                );

                boton.className="final-nav-boton";

                boton.textContent="🏠 Surimundo";

                boton.onclick=abrir;

                menu.appendChild(boton);
            }

        }else{

            const main=document.querySelector("main");

            if(main){

                main.before(entrada);

            }else{

                document.body.prepend(entrada);
            }
        }

        setInterval(()=>{

            sincronizar();

            actualizarNecesidades();

            actualizarSaldo();

        },15000);

        console.log(
            "Surimundo V10.0 instalado correctamente."
        );
    }

    instalar();

})();
