// Esperamos a que todo el HTML cargue para que no de error al buscar los ID
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. LÓGICA DE LA SIDEBAR (COLAPSO)
 
   
        const sidebar = document.getElementById('sidebar');
        const toggleBtn = document.getElementById('toggle-btn');

        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
   

    // 2. LÓGICA DEL BOTÓN DE VOZ (INTERFAZ)
    const voiceBtn = document.getElementById('start-voice');
    const voiceStatus = document.getElementById('voice-status');

    if (voiceBtn) {
        voiceBtn.addEventListener('click', () => {
            // Simulamos que empieza a escuchar
            voiceStatus.style.display = 'block';
            
            // Aquí es donde más adelante conectarás la API de Reconocimiento de Voz
            console.log("Iniciando escucha de voz para FincApp...");

            // Por ahora, ocultamos el aviso después de 3 segundos
            setTimeout(() => {
                voiceStatus.style.display = 'none';
            }, 3000);
        });
    }

    // 3. RESALTAR EL LINK ACTIVO (MEJORA DE UX)
    // Esto sirve para que el usuario sepa en qué página está
    const currentLocation = location.pathname.split("/").slice(-1)[0];
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        // Si el href del link coincide con el nombre del archivo actual
        if (link.getAttribute('href').includes(currentLocation)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

const btnLogout = document.getElementById('btn-logout');

if (btnLogout) {
    btnLogout.addEventListener('click', (e) => {
        e.preventDefault();
        
        // 1. Borramos los datos de la sesión
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userName');
        
        // 2. Opcional: Mostrar un mensaje de despedida
        alert("Sesión cerrada. ¡Vuelve pronto a FincApp! 🐄");
        
        // 3. Redirigimos al Login
        // Si estás dentro de la carpeta views, la ruta sería '../login.html'
        window.location.href = '../login.html'; 
    });
}