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

    // Puedes agregar más llamadas para otros temas en el futuro
    // mostrarHistorial('historial_otro_tema', 'historial-otro-tema');
});