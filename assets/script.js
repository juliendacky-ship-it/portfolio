// Petit script du portfolio — aucune donnée n'est collectée.
// 1) Marque le lien du menu correspondant à la page ouverte.
// 2) Affiche l'année en cours dans le pied de page.
// 3) Fait apparaître les blocs en douceur quand ils entrent à l'écran
//    (classe "reveal" dans le HTML, classe "visible" ajoutée ici).
document.addEventListener('DOMContentLoaded', function () {
  // 1) Lien actif dans le menu : on compare le nom du fichier de la page
  //    ouverte avec la fin de chaque lien du menu.
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(function (lien) {
    if (lien.getAttribute('href').split('/').pop() === page) {
      lien.classList.add('actif');
      lien.setAttribute('aria-current', 'page');
    }
  });

  // 2) Année automatique dans le pied de page.
  var annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();

  // 3) Apparition au défilement. IntersectionObserver prévient quand un
  //    élément devient visible à l'écran ; on lui ajoute alors "visible".
  var blocs = document.querySelectorAll('.reveal');
  var mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (mouvementReduit || !('IntersectionObserver' in window)) {
    // Accessibilité ou navigateur ancien : tout s'affiche d'un coup.
    blocs.forEach(function (bloc) { bloc.classList.add('visible'); });
    return;
  }
  var observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add('visible');
        observateur.unobserve(entree.target); // une seule fois par bloc
      }
    });
  }, { threshold: 0.12 });
  blocs.forEach(function (bloc) { observateur.observe(bloc); });
});
