// =====================================================
// modal.js - Zajednička logika za email modal i PDF
// =====================================================

function otvoriMailModal() {
    document.getElementById('mailModal').classList.add('open');
    document.getElementById('emailInput').value = '';
    setTimeout(() => document.getElementById('emailInput').focus(), 100);
}

function zatvoriMailModal() {
    document.getElementById('mailModal').classList.remove('open');
}

function posaljiMail() {
    const email = document.getElementById('emailInput').value.trim();
    if (!email || !email.includes('@')) {
        alert('Molimo unesite ispravnu e-mail adresu.');
        return;
    }
    const pageTitle = document.title;
    const pageUrl = window.location.href;
    const subject = encodeURIComponent('IPI Akademija - ' + pageTitle);
    const body = encodeURIComponent(
        'Pozdrav!\n\nDijeljenje sadržaja stranice: ' + pageTitle + '\nLink: ' + pageUrl +
        '\n\nOva poruka je poslana putem IPI Akademija web stranice.\n\nS poštovanjem,\nIPI Akademija Tim'
    );
    window.location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
    zatvoriMailModal();
}

// Zatvori modal klikom van njega
document.addEventListener('DOMContentLoaded', function () {
    const overlay = document.getElementById('mailModal');
    if (overlay) {
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) zatvoriMailModal();
        });
    }
});

// Zatvori modal sa ESC tipkom
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') zatvoriMailModal();
});

// PDF štampanje
function stampajPDF() {
    window.print();
}
