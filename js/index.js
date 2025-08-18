document.addEventListener('DOMContentLoaded', () => {
    const mostrarHistorial = (key, containerId) => {
        const historialContainer = document.getElementById(containerId);
        const historialString = localStorage.getItem(key);

        if (historialString) {
            const historial = JSON.parse(historialString);
            historialContainer.innerHTML = '<h4>Historial de simulacros:</h4>';
            let intento = 1;
            historial.forEach(score => {
                const p = document.createElement('p');
                p.textContent = `Intento ${intento}: ${score} de 100`;
                historialContainer.appendChild(p);
                intento++;
            });
        }
    };

    // Llamar a la función para cada tema que tenga historial
    mostrarHistorial('historial_bases_de_datos', 'historial-bases-de-datos');
    mostrarHistorial('historial_conceptos_de_software', 'historial-conceptos-de-software');
    mostrarHistorial('historial_derecho_constitucional', 'historial-derecho-constitucional');
    mostrarHistorial('historial_estructura_del_estado', 'historial-estructura-del-estado');
    mostrarHistorial('historial_planes_proyectos', 'historial-planes-proyectos');
    mostrarHistorial('historial_seguridad', 'historial-seguridad');
});