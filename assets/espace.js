/* Espace client (accueil) : bascule artisan / commerçant et candidature au programme pilote (Formspree). */
(function () {
  var section = document.getElementById('espace');
  if (!section) return;
  section.classList.add('js-profil');

  var boutons = Array.prototype.slice.call(section.querySelectorAll('.espace-choix [data-profil]'));
  function choisir(profil) {
    section.setAttribute('data-profil', profil);
    boutons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.profil === profil ? 'true' : 'false'); });
    var radio = document.getElementById(profil === 'commercant' ? 'pil-commercant' : 'pil-artisan');
    if (radio) radio.checked = true;
  }
  boutons.forEach(function (b) { b.addEventListener('click', function () { choisir(b.dataset.profil); }); });

  // Liens de l'accueil « Vous êtes artisan / commerçant » : ils mènent à la section avec le bon profil
  Array.prototype.slice.call(document.querySelectorAll('.heros-profil [data-profil]')).forEach(function (a) {
    a.addEventListener('click', function () { choisir(a.dataset.profil); });
  });
  // Le choix fait dans le formulaire pilote met aussi le téléphone à jour
  Array.prototype.slice.call(section.querySelectorAll('[name="profil"]')).forEach(function (r) {
    r.addEventListener('change', function () { choisir(r.value === 'Commerçant' ? 'commercant' : 'artisan'); });
  });

  // Candidature au programme pilote
  var form = document.getElementById('pilote-form');
  if (!form) return;
  function emailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
  function erreur(msg, champ) {
    var p = document.createElement('p'); p.className = 'form-erreur'; p.setAttribute('role', 'alert');
    p.textContent = msg; form.appendChild(p);
    if (champ) champ.focus();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var prec = form.querySelector('.form-erreur'); if (prec) prec.remove();
    var commerce = form.querySelector('[name="commerce"]'), commune = form.querySelector('[name="commune"]');
    var nom = form.querySelector('[name="nom"]'), mail = form.querySelector('[name="email"]');
    if (!commerce.value.trim()) return erreur('Indiquez le nom de votre entreprise.', commerce);
    if (!commune.value.trim()) return erreur('Indiquez votre commune.', commune);
    if (!nom.value.trim()) return erreur('Indiquez votre prénom et votre nom.', nom);
    if (!emailOk(mail.value.trim())) return erreur('Indiquez un e-mail valide pour que je puisse vous répondre.', mail);
    var btn = form.querySelector('button[type="submit"]'), libelle = btn.textContent;
    btn.disabled = true; btn.textContent = 'Envoi en cours…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.hidden = true;
        var m = document.getElementById('pilote-merci'); m.hidden = false; m.focus({ preventScroll: true });
      })
      .catch(function () {
        btn.disabled = false; btn.textContent = libelle;
        erreur("L'envoi n'a pas fonctionné. Réessayez, ou écrivez directement à contact@alsaweb.fr.");
      });
  });
})();
