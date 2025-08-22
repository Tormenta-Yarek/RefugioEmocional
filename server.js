// Variables de DOM
const registro = document.getElementById('registro');
const principal = document.getElementById('principal');
const entrarBtn = document.getElementById('entrar');
const telefonoInput = document.getElementById('telefono');
const mensajeRegistro = document.getElementById('mensaje-registro');

const botonesEmociones = document.querySelectorAll('.emociones-buttons button');
const emocionSeleccionada = document.getElementById('emocion-seleccionada');
const diarioTexto = document.getElementById('diario-texto');
const guardarDiarioBtn = document.getElementById('guardar-diario');
const mensajeDiario = document.getElementById('mensaje-diario');
const historialDiv = document.getElementById('historial');
const contactarWhatsapp = document.getElementById('contactar-whatsapp');

let usuario = null;

// Función para cargar historial
function cargarHistorial() {
    historialDiv.innerHTML = '';
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || {};
    if (!usuarios[usuario]) return;
    usuarios[usuario].forEach(item => {
        const div = document.createElement('div');
        div.className = 'historial-item';
        div.innerHTML = `<strong>${item.fecha}</strong>: ${item.emocion} - ${item.diario}`;
        historialDiv.appendChild(div);
    });
}

// Función para guardar registro
function guardarRegistro(emocion, diario) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || {};
    if (!usuarios[usuario]) usuarios[usuario] = [];
    usuarios[usuario].push({
        fecha: new Date().toLocaleString(),
        emocion,
        diario
    });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    cargarHistorial();
}

// Registro simple por teléfono
entrarBtn.addEventListener('click', () => {
    const tel = telefonoInput.value.trim();
    if (!tel) {
        mensajeRegistro.textContent = 'Ingresa un número válido.';
        mensajeRegistro.style.color = 'red';
        return;
    }
    usuario = tel;
    registro.classList.add('oculto');
    principal.classList.remove('oculto');
    mensajeRegistro.textContent = '';
    cargarHistorial();
});

// Manejo de emociones
botonesEmociones.forEach(btn => {
    btn.addEventListener('click', () => {
        emocionSeleccionada.textContent = `Hoy te sientes: ${btn.dataset.emocion}`;
        guardarRegistro(btn.dataset.emocion, diarioTexto.value.trim());
        diarioTexto.value = '';
        mensajeDiario.textContent = 'Registro guardado ✅';
        mensajeDiario.style.color = 'green';
    });
});

// Guardar diario manual
guardarDiarioBtn.addEventListener('click', () => {
    const texto = diarioTexto.value.trim();
    if (!texto) {
        mensajeDiario.textContent = 'Escribe algo antes de guardar.';
        mensajeDiario.style.color = 'red';
    }
    guardarRegistro(emocionSeleccionada.textContent.replace('Hoy te sientes: ', '') || 'Sin emoción', texto);
    diarioTexto.value = '';
    mensajeDiario.textContent = 'Registro guardado ✅';
    mensajeDiario.style.color = 'green';
});

// Botón WhatsApp
contactarWhatsapp.addEventListener('click', () => {
    if (!usuario) return;
    const url = `https://wa.me/${usuario.replace(/\D/g,'')}`;
    window.open(url, '_blank');
});
