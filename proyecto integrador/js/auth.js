document.addEventListener('DOMContentLoaded', () => {
    // Selectores de los contenedores
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');
    
    // Botones de intercambio
    const btnToRegister = document.getElementById('btn-to-register');
    const btnToLogin = document.getElementById('btn-to-login');

    // Formularios
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');

    // 1. Lógica para intercambiar Vistas
    if (btnToRegister && btnToLogin) {
        btnToRegister.addEventListener('click', () => {
            loginBox.style.display = 'none';
            registerBox.style.display = 'block';
        });

        btnToLogin.addEventListener('click', () => {
            registerBox.style.display = 'none';
            loginBox.style.display = 'block';
        });
    }

    // 2. Manejo del Login
    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulemos que validamos las credenciales
            console.log("Validando usuario...");
            
            // Guardamos un estado de "sesión iniciada"
            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'index.html'; 
        });
    }

    // 3. Manejo del Registro (Aquí validamos lo nuevo)
    if (formRegister) {
        formRegister.addEventListener('submit', (e) => {
            e.preventDefault();

            // Capturamos los valores de los nuevos campos
            const farmName = formRegister.querySelector('input[placeholder="Farm Name"]')?.value;
            const phone = formRegister.querySelector('input[type="tel"]')?.value;

            // Validación básica: que no estén vacíos
            if (!farmName || !phone) {
                alert("Please fill in all the farm details 🐄");
                return;
            }

            // Si todo está bien, simulamos el éxito
            alert(`Finca "${farmName}" registered successfully!`);
            
            // Volvemos al login para que el usuario entre
            registerBox.style.display = 'none';
            loginBox.style.display = 'block';
        });
    }
});