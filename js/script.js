// Mensaje de validación en consola para comprobar el ecosistema móvil
console.log("Ecosistema Frontend cargado correctamente en el dispositivo móvil.");

// Ejemplo de interactividad: Alerta al hacer clic en un enlace de proyecto aún no disponible
document.querySelectorAll('.project-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        if(link.getAttribute('href') === '#') {
            e.preventDefault();
            alert("¡Este proyecto estará en línea pronto! Estamos configurando el servidor.");
        }
    });
});
