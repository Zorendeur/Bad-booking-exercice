// script.js - Version 100% Inaccessible

function bindFakeBtn() {
    const btn = document.getElementById('fake-btn');
    if (!btn) return;
    
    btn.addEventListener('click', () => {
        const notif = document.getElementById('notification-area');
        notif.textContent = 'Option ajoutée';
        setTimeout(() => notif.textContent = '', 3000);
    });
}

function bindAccordion() {
    const trigger = document.getElementById('acc-trigger-1');
    if (!trigger) return;
    
    trigger.addEventListener('click', function() {
        const panel = document.getElementById('acc-panel-1');
        const isHidden = panel.style.display === 'none';
        panel.style.display = isHidden ? 'block' : 'none';
    });
}

function bindBuyBtn() {
    const buyBtn = document.getElementById('buy-btn');
    if (!buyBtn) return;
    
    buyBtn.addEventListener('click', function() {
        alert("Achat effectué");
    });
}

function bindFormSubmit() {
    const form = document.getElementById('booking-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const oldMsg = document.getElementById('form-feedback');
        if (oldMsg) oldMsg.remove();
        
        // --- VALIDATION INACCESSIBLE ---
        let isValid = true;
        
        const name = document.getElementById('name');
        const nameGroup = document.getElementById('name-group');
        if (name && !name.value.trim()) {
            isValid = false;
            if (!document.getElementById('name-bad-error')) {
                const err = document.createElement('span');
                err.id = 'name-bad-error';
                err.style.color = "#ff9999"; // Rouge clair (mauvais contraste)
                err.textContent = "Requis";
                nameGroup.appendChild(err);
            }
        } else if (name) {
            const err = document.getElementById('name-bad-error');
            if (err) err.remove();
        }
        
        const email = document.getElementById('email');
        const emailGroup = document.getElementById('email-group');
        if (email && !email.value.trim()) {
            isValid = false;
            if (!document.getElementById('email-bad-error')) {
                const err = document.createElement('span');
                err.id = 'email-bad-error';
                err.style.color = "#ff9999"; // Rouge clair (mauvais contraste)
                err.textContent = "Requis";
                emailGroup.appendChild(err);
            }
        } else if (email) {
            const err = document.getElementById('email-bad-error');
            if (err) err.remove();
        }
        
        if (!isValid) {
            // Aucun focus déplacé, aucun message de statut général clair.
            return;
        }
        // -------------------------------

        // Pas de message de confirmation, on vide juste le formulaire.
        form.reset();
    });
}

// ==========================================
// GESTION DE LA MODALE & FOCUS TRAP
// ==========================================
const modal = document.getElementById('ad-modal');
const closeModal = document.getElementById('close-modal');

// Ouverture automatique pour simuler un pop-up agressif
setTimeout(() => {
    modal.classList.add('open');
    // ERREUR: Reverse focus trap. On donne le focus à un élément derrière la modale.
    const backgroundInput = document.getElementById('name');
    if(backgroundInput) backgroundInput.focus();
}, 2500);

closeModal.addEventListener('click', () => {
    modal.classList.remove('open');
});

// Initialisation au chargement
bindFakeBtn();
bindAccordion();
bindBuyBtn();
bindFormSubmit();
