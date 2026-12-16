const botonMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.navbar');

botonMenu.addEventListener('click', function () {
    menu.classList.toggle('active');
});

const btnToggle = document.querySelector('#theme-toggle');
const body = document.querySelector('body');
const header = document.querySelector('header');

// Aplica el tema (claro u oscuro) a la página y actualiza el ícono
function aplicarTema(claro) {
    body.classList.toggle('light-mode', claro);
    header.classList.toggle('light-mode', claro);
    btnToggle.innerHTML = claro
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
}

// Al cargar la página: recupera el tema guardado (si no hay, queda oscuro)
let temaGuardado = null;
try {
    temaGuardado = localStorage.getItem('tema');
} catch (e) {}
aplicarTema(temaGuardado === 'claro');

// Al hacer clic: cambia el tema y lo guarda
btnToggle.addEventListener('click', () => {
    const claro = !body.classList.contains('light-mode');
    aplicarTema(claro);
    try {
        localStorage.setItem('tema', claro ? 'claro' : 'oscuro');
    } catch (e) {}
});
//Service Worker registration
// Verificamos si el navegador admite Service Workers
if ("serviceWorker" in navigator) {

    // Esperamos a que la página termine de cargar
    window.addEventListener("load", () => {

        // Registramos el Service Worker
        navigator.serviceWorker.register("./sw.js")

            // Si se registra correctamente
            .then((registro) => {
                console.log("Service Worker registrado correctamente");
                console.log(registro);
            })

            // Si ocurre algún error
            .catch((error) => {
                console.error("Error al registrar el Service Worker:", error);
            });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contacto');
    const estado = document.getElementById('estado-envio');

    if (!form) return;

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        estado.textContent = 'Enviando mensaje...';
        estado.style.color = '#555';

        const formData = new FormData(form);
        const datos = Object.fromEntries(formData);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(datos)
            });

            const resultado = await response.json();

            if (resultado.success) {
                estado.textContent = '¡Mensaje enviado correctamente!';
                estado.style.color = 'green';
                form.reset();
            } else {
                estado.textContent = 'No se pudo enviar el mensaje. Intentá nuevamente.';
                estado.style.color = 'red';
            }
        } catch (error) {
            estado.textContent = 'Error de conexión. Verificá tu internet.';
            estado.style.color = 'red';
        }
    });
});


// Visor: al hacer clic en una captura se muestra en grande
const visor = document.getElementById('visor');
document.querySelectorAll('.proyecto-demo img, .proyecto-galeria img').forEach((img) => {
    img.addEventListener('click', () => {
        visor.querySelector('img').src = img.src;
        visor.showModal();
    });
});
// Un clic en cualquier parte del visor lo cierra (también la tecla Esc)
visor.addEventListener('click', () => visor.close());
