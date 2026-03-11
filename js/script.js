// js/script.js

document.addEventListener("DOMContentLoaded", function() {

    // --- LÓGICA PARA EL SPLASH SCREEN DE INTRO ---
    const splashScreen = document.getElementById('splash-screen');
    const introVideo = document.getElementById('intro-video');

    if (splashScreen && introVideo) {
        // Ocultar el splash screen cuando el video termine
        introVideo.addEventListener('ended', () => {
            splashScreen.classList.add('hidden');
        });

        // Fallback por si el video no se puede reproducir
        introVideo.addEventListener('error', () => {
            splashScreen.classList.add('hidden');
        });

        // Ocultar inmediatamente si ya se ha visto antes (usando localStorage, opcional)
        // if (localStorage.getItem('introSeen')) {
        //     splashScreen.classList.add('hidden');
        // } else {
        //     introVideo.addEventListener('ended', () => {
        //         splashScreen.classList.add('hidden');
        //         localStorage.setItem('introSeen', 'true');
        //     });
        // }
    }


    // --- LÓGICA PARA EL BOTÓN DE ACTIVAR AUDIO EN EL VIDEO PRINCIPAL ---
    const mainHeroVideo = document.getElementById('main-hero-video');
    const toggleAudioButton = document.getElementById('toggle-audio-button');

    if (mainHeroVideo && toggleAudioButton) {
        // Mostrar el botón si el video está silenciado y tiene audio disponible
        if (mainHeroVideo.muted && mainHeroVideo.volume > 0) {
            toggleAudioButton.style.display = 'flex'; // Mostrar el botón
        } else {
            toggleAudioButton.style.display = 'none'; // Ocultar si ya no está silenciado
        }

        toggleAudioButton.addEventListener('click', () => {
            if (mainHeroVideo.muted) {
                mainHeroVideo.muted = false; // Activar audio
                mainHeroVideo.currentTime = 0; // **NUEVO: Reiniciar el video al principio**
                mainHeroVideo.play(); // Asegurarse de que se reproduzca
                checkAudioState(); // Ocultar el botón
            }
            // Si el video ya no está silenciado, no hacemos nada más (o podríamos añadir un botón de silencio)
        });

        // Ocultar el botón si el usuario interactúa con los controles del video para desmutear
        mainHeroVideo.addEventListener('volumechange', () => {
            if (!mainHeroVideo.muted && toggleAudioButton.style.display !== 'none') {
                toggleAudioButton.style.display = 'none';
            }
        });
    }


    // Verificar si GSAP y ScrollTrigger están cargados
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.error("GSAP o ScrollTrigger no están cargados. Las animaciones de scroll no funcionarán.");
        return;
    }

    // Registrar el plugin ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // --- Animación para el contenido de la sección HERO ---
    // Esta animación se ejecuta una sola vez al cargar la página.
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        gsap.from(heroContent.children, {
            duration: 1,
            y: 50,
            opacity: 0,
            stagger: 0.3,
            ease: "power2.out",
            delay: 0.5
        });
    }

    // --- Animaciones de SCROLL para las secciones ---
    // Seleccionamos todas las secciones que marcamos con la clase 'section-to-animate'
    const sections = document.querySelectorAll('.section-to-animate');

    // Creamos una animación para cada sección
    sections.forEach(section => {
        gsap.to(section, {
            // La animación en sí es simplemente cambiar las propiedades CSS que definimos antes
            autoAlpha: 1, // Es una forma de GSAP para animar la opacidad y la visibilidad
            y: 0,         // Mover a su posición original (desde los 50px que pusimos en el CSS)
            duration: 0.8,
            ease: 'power2.out',
            
            // Aquí está la magia de ScrollTrigger
            scrollTrigger: {
                trigger: section,         // El elemento que dispara la animación
                start: 'top 80%',         // La animación comienza cuando el 80% superior de la sección entra en la vista
                toggleActions: 'play none none none', // La animación solo se reproduce una vez hacia adelante
                // markers: true, // Descomenta esta línea para ver los marcadores de inicio/fin mientras ajustas
            }
        });
    });

});