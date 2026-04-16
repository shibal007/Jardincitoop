// *********************************************
// 1. CONFIGURACIÓN DE EMAILJS (CAMBIA TU PUBLIC KEY)
// *********************************************
emailjs.init("vW1DJVoHmoj5Y6W_h");   // <--- REEMPLAZA ESTO

// *********************************************
// 2. ELEMENTOS DEL DOM
// *********************************************
const stem = document.getElementById('stem');
const leavesArea = document.getElementById('leavesArea');
const flowersArea = document.getElementById('flowersArea');
const listaDiv = document.getElementById('listaMensajes');
const enviarBtn = document.getElementById('enviarBtn');
const resetBtn = document.getElementById('resetBtn');
const mensajeInput = document.getElementById('mensajeInput');
const musica = document.getElementById('musicaFondo');
const controlMusicaBtn = document.getElementById('controlMusicaBtn');
const rainbowBg = document.getElementById('rainbowBg');
const butterfly1 = document.getElementById('butterfly1');
const butterfly2 = document.getElementById('butterfly2');

let mensajes = [];
let contadorMensajes = 0;

// *********************************************
// 3. FUNCIONES DE CRECIMIENTO
// *********************************************
function agregarHoja() {
    const leaf = document.createElement('div');
    leaf.classList.add('leaf');
    leavesArea.appendChild(leaf);
}

function agregarFlorCSS() {
    const flower = document.createElement('div');
    flower.classList.add('css-flower');
    const colores = ['pink', 'yellow', 'purple'];
    const randomColor = colores[Math.floor(Math.random() * colores.length)];
    flower.classList.add(randomColor);
    flower.innerHTML = `
        <div class="petal"></div>
        <div class="petal"></div>
        <div class="petal"></div>
        <div class="petal"></div>
        <div class="flower-center"></div>
    `;
    flowersArea.appendChild(flower);
}

function crecerPlanta(cantidad) {
    // Tallo crece hacia arriba
    let nuevaAltura = Math.min(30 + cantidad * 8, 210);
    stem.style.height = nuevaAltura + 'px';
    
    // Hojas: cada 2 mensajes
    let hojasNecesarias = Math.min(Math.floor(cantidad / 2), 10);
    while (leavesArea.children.length < hojasNecesarias) agregarHoja();
    
    // Flores: cada 3 mensajes
    let floresNecesarias = Math.min(Math.floor(cantidad / 3), 8);
    while (flowersArea.children.length < floresNecesarias) agregarFlorCSS();
    
    // Mariposas y arcoíris desde 15 mensajes
    if (cantidad >= 15) {
        butterfly1.classList.remove('hidden');
        butterfly2.classList.remove('hidden');
        rainbowBg.classList.add('show');
    } else {
        butterfly1.classList.add('hidden');
        butterfly2.classList.add('hidden');
        rainbowBg.classList.remove('show');
    }
    
    // Estaciones por fecha
    const body = document.body;
    const mes = new Date().getMonth();
    body.classList.remove('spring', 'summer', 'autumn', 'winter');
    if (mes >= 2 && mes <= 4) body.classList.add('spring');
    else if (mes >= 5 && mes <= 7) body.classList.add('summer');
    else if (mes >= 8 && mes <= 10) body.classList.add('autumn');
    else body.classList.add('winter');
}

function actualizarLista() {
    listaDiv.innerHTML = '';
    for (let msg of mensajes) {
        const div = document.createElement('div');
        div.classList.add('single-msg');
        div.textContent = msg;
        listaDiv.appendChild(div);
    }
    localStorage.setItem('jardinMensajes', JSON.stringify(mensajes));
}

function cargarDatos() {
    const guardado = localStorage.getItem('jardinMensajes');
    if (guardado) {
        mensajes = JSON.parse(guardado);
        contadorMensajes = mensajes.length;
        actualizarLista();
        crecerPlanta(contadorMensajes);
    }
}

async function enviarCorreo(mensajeTexto) {
    try {
        const templateParams = { mensaje: mensajeTexto };
        const respuesta = await emailjs.send('service_1qohr0n', 'template_mav8kzd', templateParams);
        console.log('Correo enviado', respuesta);
        return true;
    } catch (error) {
        console.error('Error al enviar correo:', error);
        return false;
    }
}

enviarBtn.addEventListener('click', async () => {
    const texto = mensajeInput.value.trim();
    if (texto === "") {
        alert("✏️ Escribe algo bonito para regar la planta 🌱");
        return;
    }
    mensajes.push(texto);
    contadorMensajes++;
    actualizarLista();
    crecerPlanta(contadorMensajes);
    
    const garden = document.querySelector('.garden');
    garden.style.transition = '0.2s';
    garden.style.boxShadow = '0 0 20px gold';
    setTimeout(() => garden.style.boxShadow = '', 400);
    
    await enviarCorreo(texto);
    mensajeInput.value = '';
    document.querySelector('.message-list').scrollTop = document.querySelector('.message-list').scrollHeight;
});

resetBtn.addEventListener('click', () => {
    if (confirm("⚠️ ¿Estás segura? Se borrarán todos los mensajes y la planta volverá a ser un brote.")) {
        mensajes = [];
        contadorMensajes = 0;
        actualizarLista();
        stem.style.height = '0px';
        leavesArea.innerHTML = '';
        flowersArea.innerHTML = '';
        butterfly1.classList.add('hidden');
        butterfly2.classList.add('hidden');
        rainbowBg.classList.remove('show');
        localStorage.removeItem('jardinMensajes');
        alert("🌱 Jardín reiniciado. ¡Escribe nuevos recuerdos!");
    }
});

let musicaActiva = true;
controlMusicaBtn.addEventListener('click', () => {
    if (musicaActiva) {
        musica.pause();
        controlMusicaBtn.textContent = '🔇 Activar música';
    } else {
        musica.play().catch(e => console.log("Autoplay bloqueado"));
        controlMusicaBtn.textContent = '🔊 Pausar música';
    }
    musicaActiva = !musicaActiva;
});

document.body.addEventListener('click', function iniciarAudio() {
    musica.play().catch(() => {});
}, { once: true });

cargarDatos();