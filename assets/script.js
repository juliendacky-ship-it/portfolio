// Petit script : marque le lien du menu correspondant à la page ouverte,
// et affiche l'année en cours dans le pied de page. Aucune donnée n'est collectée.
document.addEventListener('DOMContentLoaded', function () {
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(function (lien) {
    if (lien.getAttribute('href').split('/').pop() === page) lien.classList.add('actif');
  });
  var annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();
});
