// Ouvrir la modale au clic sur une image
document.querySelectorAll('.card img').forEach(img => {
    img.addEventListener('click', function () {
        let nom = this.closest('.card').querySelector('h3').textContent;
        document.getElementById('nom-produit').value = nom;
        document.getElementById('modale').classList.add('active');
    });
});

// Fermer la modale
function fermerModalе() {
    document.getElementById('modale').classList.remove('active');
}

// Fermer en cliquant dehors
document.getElementById('modale').addEventListener('click', function (e) {
    if (e.target === this) fermerModalе();
});