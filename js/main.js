// js/main.js

document.addEventListener("DOMContentLoaded", function() {

    // --- FUNCIÓN PARA INYECTAR DATOS DEL AFILIADO ---
    const populateAffiliateData = () => {
        // ... (esta función no cambia, la dejo aquí para que tengas el archivo completo)
        if (typeof affiliateData === 'undefined' || typeof productLinks === 'undefined') {
            console.error("El archivo config.js no se ha cargado o no contiene los datos del afiliado.");
            return;
        }

        const affiliateName = affiliateData.name;
        const whatsappNumber = affiliateData.whatsapp;
        const affiliateLink = affiliateData.affiliateLink;
        const whatsappMessage = encodeURIComponent(`Hola ${affiliateName}, quiero más información sobre los parches LifeWave.`);
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
        const whatsappGroupURL = affiliateData.whatsappGroup; 

        const affiliateNameHeader = document.getElementById('affiliate-name-header');
        const joinButtonNav = document.getElementById('join-button-nav');
        const contactCardLink = document.getElementById('contact-card-link');
        const affiliateNameFooter = document.getElementById('affiliate-name-footer');
        const whatsappLinkFooter = document.getElementById('whatsapp-link-footer');
        const joinButtonMain = document.getElementById('join-button-main');
        const contactModalDirectLink = document.getElementById('contact-modal-direct');
        const contactModalGroupLink = document.getElementById('contact-modal-group');
        const ctaWhatsapp = document.getElementById('cta-whatsapp');
        const ctaGroup = document.getElementById('cta-group');
        const ctaRegister = document.getElementById('cta-register');

        // --- ENLACES DEL NUEVO MENÚ MÓVIL ---
        const mobileJoinButton = document.getElementById('mobile-join-button');
        const mobileContactButton = document.getElementById('mobile-contact-button');

        if (affiliateNameHeader) affiliateNameHeader.textContent = affiliateName;
        if (joinButtonNav) joinButtonNav.href = affiliateLink;
        if (contactCardLink) contactCardLink.href = whatsappURL;
        if (affiliateNameFooter) affiliateNameFooter.textContent = affiliateName;
        if (whatsappLinkFooter) whatsappLinkFooter.href = whatsappURL;
        if (joinButtonMain) joinButtonMain.href = affiliateLink;
        if(contactModalDirectLink) contactModalDirectLink.href = whatsappURL;
        if(contactModalGroupLink) contactModalGroupLink.href = whatsappGroupURL;
        if (ctaWhatsapp) ctaWhatsapp.href = whatsappURL;
        if (ctaGroup) ctaGroup.href = whatsappGroupURL;
        if (ctaRegister) ctaRegister.href = affiliateLink;

        // Asignar enlaces a los botones del menú móvil
        if (mobileJoinButton) mobileJoinButton.href = affiliateLink;
        if (mobileContactButton) mobileContactButton.href = '#'; // El botón de contacto del menú móvil abrirá el modal
    };

    // --- FUNCIÓN PARA CREAR EL BOTÓN FLOTANTE DE WHATSAPP ---
    const createFloatingWhatsAppButton = () => {
        // ... (esta función no cambia)
        if (typeof affiliateData === 'undefined') return;
        const affiliateName = affiliateData.name;
        const whatsappNumber = affiliateData.whatsapp;
        const message = encodeURIComponent(`Hola ${affiliateName}, quiero más información sobre LifeWave.`);
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

        const button = document.createElement('a');
        button.href = whatsappURL;
        button.target = '_blank';
        button.className = 'floating-whatsapp-button';
        button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="currentColor" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.8 0-67.3-8.5-97.2-24.6l-7-4.1-72.5 19.1 19.4-70.5-4.5-7.3C52.5 314.3 42.1 270.5 42.1 225.9c0-99.4 80.7-180.1 180.1-180.1 49.6 0 95.3 19.5 128.8 53.1 33.5 33.5 53.1 79.2 53.1 128.8 0 99.4-80.7 180.1-182.1 180.1zM248.8 359c-4.9 0-9.8-1.1-14.3-3.2s-8.7-4.7-12.7-7.9c-4-3.2-8.2-7.3-12.5-12.1-4.2-4.8-8.4-9.8-12.3-15s-7.4-10.4-10.6-15.8c-3.2-5.4-5.7-10.9-7.4-16.5-1.7-5.6-2.5-11.2-2.5-16.8s.8-11.2 2.5-16.8c1.7-5.6 4.2-11.1 7.4-16.5s6.6-10.2 10.6-15c3.9-4.8 8.1-9.5 12.3-14.2s8.7-8.9 12.5-12.5c4-3.6 8.3-6.8 12.7-9.5s9.4-4.6 14.3-5.9c4.9-1.3 9.9-1.9 14.9-1.9 10.1 0 19.4 2.1 27.8 6.3 8.4 4.2 15.3 9.9 20.6 17.1s8.9 15.3 10.9 24.1c2 8.8 3.1 17.7 3.1 26.6 0 11.2-1.7 22.3-5.2 33.1-3.5 10.8-8.9 20.6-16.1 29.4-7.2 8.8-16.1 16.1-26.6 21.9-10.5 5.8-22.3 8.7-35.4 8.7z"/></svg>';
        document.body.appendChild(button);
    };

    // --- LÓGICA PARA LA VENTANA MODAL DE CONTACTO ---
    const contactButtonNav = document.getElementById('contact-button-nav');
    const contactModal = document.getElementById('contact-modal');
    const closeModalButton = document.getElementById('close-contact-modal');
    // Se añade el botón del menú móvil
    const mobileContactButton = document.getElementById('mobile-contact-button');


    function openContactModal(e) {
        e.preventDefault();
        if(contactModal) contactModal.style.display = 'flex';
    }

    if (contactModal) {
        if (contactButtonNav) contactButtonNav.addEventListener('click', openContactModal);
        if (mobileContactButton) mobileContactButton.addEventListener('click', openContactModal);
        
        if (closeModalButton) {
            closeModalButton.addEventListener('click', () => {
                contactModal.style.display = 'none';
            });
        }
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                contactModal.style.display = 'none';
            }
        });
    }

    // --- LÓGICA PARA EL MENÚ MÓVIL (HAMBURGUESA) - CORREGIDO ---
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const mobileMenuPanel = document.getElementById('mobile-menu-panel');
    const bodyOverlay = document.getElementById('body-overlay');

    function closeMobileMenu() {
        mobileNavToggle.classList.remove('is-active');
        mobileMenuPanel.classList.remove('is-open');
        bodyOverlay.classList.remove('is-active');
        document.body.style.overflow = '';
    }

    if (mobileNavToggle && mobileMenuPanel && bodyOverlay) {
        mobileNavToggle.addEventListener('click', () => {
            const isOpen = mobileMenuPanel.classList.contains('is-open');
            if (isOpen) {
                closeMobileMenu();
            } else {
                mobileNavToggle.classList.add('is-active');
                mobileMenuPanel.classList.add('is-open');
                bodyOverlay.classList.add('is-active');
                document.body.style.overflow = 'hidden';
            }
        });
        
        // Cerrar menú al hacer clic en el overlay o en un enlace
        bodyOverlay.addEventListener('click', closeMobileMenu);
        mobileMenuPanel.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                closeMobileMenu();
            }
        });
    }
    
    // --- EJECUCIÓN INICIAL ---
    populateAffiliateData();
    createFloatingWhatsAppButton();
});