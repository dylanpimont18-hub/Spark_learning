/* =========================================================
   Spark Learning – components/reponse.js
   Réponse libre de l'étudiant : des lignes de texte et des équations, dans un seul cadre.
   Rien n'est corrigé ni envoyé : la réponse reste dans le navigateur (Storage.setReponse).
   L'éditeur d'équations est MathLive, chargé au premier usage ; une équation enregistrée est
   affichée par KaTeX tant qu'on ne la modifie pas. Mise au point du LaTeX : DevoirEquation
   (js/devoir/devoirEquation.js), utilisé ici tel quel.
   ========================================================= */
const Reponse = (() => {
  const VERSION = '0.111.4';
  const BASE = `https://cdn.jsdelivr.net/npm/mathlive@${VERSION}/`;
  // Empreinte SRI de mathlive.min.js : à recalculer si VERSION change
  // (curl -sL <url> | openssl dgst -sha384 -binary | openssl base64 -A).
  const INTEGRITE = 'sha384-hj519vrYDxB1rjur97NMghN5V5lnd9OiU+oQfErACNlTzHfjseG1isF/qtuWQ8fs';
  const DELAI_MS = 10000;
  let chargement = null;

  function chargerMathLive() {
    if (chargement) return chargement;
    chargement = new Promise((resolve, reject) => {
      const delai = setTimeout(() => reject(new Error('délai dépassé')), DELAI_MS);
      _loadScript(BASE + 'mathlive.min.js', INTEGRITE)
        .then(() => customElements.whenDefined('math-field'))
        .then(() => {
          clearTimeout(delai);
          MathfieldElement.fontsDirectory = BASE + 'fonts/';
          MathfieldElement.soundsDirectory = null;
          MathfieldElement.decimalSeparator = ',';
          resolve();
        }, reject);
    });
    chargement.catch(() => { chargement = null; });
    return chargement;
  }

  function html(cle, etiquette) {
    return `
      <div class="al-reponse" data-reponse="${cle}">
        <p class="al-reponse-titre" id="rep-${cle}">${etiquette || 'Ta réponse'}</p>
        <div class="al-reponse-blocs" role="group" aria-labelledby="rep-${cle}"></div>
        <div class="al-reponse-outils">
          <button type="button" class="al-btn al-btn--petit" data-al="equation">Insérer une équation</button>
          <span class="al-reponse-note" role="status"></span>
        </div>
      </div>`;
  }

  const blocsDe = cadre => cadre.querySelector('.al-reponse-blocs');

  function lire(cadre) {
    return Array.from(blocsDe(cadre).children).map(b => b.classList.contains('al-ligne-texte')
      ? { type: 'texte', valeur: b.value }
      : { type: 'equation', valeur: b.dataset.latex || '' });
  }
  function enregistrer(cadre) {
    const blocs = lire(cadre).filter((b, i, t) => b.valeur.trim() || (b.type === 'texte' && t.length === 1));
    if (!Storage.setReponse(cadre.dataset.reponse, blocs)) noter(cadre, 'Ce navigateur ne garde pas les réponses : note-les sur une feuille.');
  }
  function noter(cadre, message) { cadre.querySelector('.al-reponse-note').textContent = message; }

  function ajusterHauteur(t) {
    t.style.height = 'auto';
    t.style.height = t.scrollHeight + 'px';
  }

  function ligneTexte(cadre, valeur) {
    const t = document.createElement('textarea');
    t.className = 'al-ligne-texte';
    t.rows = 1;
    t.value = valeur || '';
    t.setAttribute('aria-label', 'Texte de la réponse');
    t.addEventListener('input', () => { ajusterHauteur(t); enregistrer(cadre); });
    t.addEventListener('focus', () => { cadre._derniere = t; });
    t.addEventListener('keydown', e => {
      const avant = t.previousElementSibling;
      if (e.key === 'Backspace' && !e.repeat && avant && t.selectionStart === 0 && t.selectionEnd === 0) {
        e.preventDefault();
        retirer(cadre, avant);
      }
    });
    return t;
  }

  // Équation affichée ; un clic la rouvre dans l'éditeur.
  function ligneEquation(cadre, latex) {
    const d = document.createElement('div');
    d.className = 'al-ligne-equation';
    d.dataset.latex = latex || '';
    d.innerHTML = `<button type="button" class="al-equation-vue" aria-label="Modifier l'équation"></button>
      <button type="button" class="al-equation-retirer" aria-label="Retirer l'équation" title="Retirer l'équation">×</button>`;
    d.lastElementChild.addEventListener('click', () => retirer(cadre, d));
    d.firstElementChild.addEventListener('click', () => ouvrir(cadre, d));
    afficher(d);
    return d;
  }
  function afficher(d) {
    const vue = d.querySelector('.al-equation-vue');
    if (vue && d.dataset.latex) vue.innerHTML = DevoirEquation.htmlEquation(d.dataset.latex, true);
  }

  function ouvrir(cadre, d) {
    noter(cadre, 'Chargement de l\'éditeur…');
    return chargerMathLive().then(() => {
      noter(cadre, '');
      if (!d.isConnected || d.querySelector('math-field')) return;
      const mf = new MathfieldElement();
      mf.value = d.dataset.latex;
      mf.setAttribute('aria-label', 'Équation');
      d.replaceChild(mf, d.firstElementChild);
      mf.menuItems = [];
      mf.letterShapeStyle = 'tex'; // mêmes italiques que KaTeX
      mf.addEventListener('keydown', e => {
        if (e.key === '*') { e.preventDefault(); mf.insert('\\times'); }
        else if (e.key === 'Enter') { e.preventDefault(); d.nextElementSibling?.focus(); }
        else if ((e.key === 'Backspace' || e.key === 'Delete') && !e.repeat && !mf.value) { e.preventDefault(); retirer(cadre, d); }
      }, { capture: true });
      mf.addEventListener('input', () => {
        d.dataset.latex = DevoirEquation.normaliserLatex(mf.getValue('latex-without-placeholders'));
        enregistrer(cadre);
      });
      mf.focus();
    }).catch(() => {
      if (!d.dataset.latex) retirer(cadre, d);
      noter(cadre, 'Éditeur d\'équations indisponible : écris ta formule en texte.');
    });
  }

  // Retire une équation et recolle les deux lignes de texte qui l'entouraient.
  function retirer(cadre, d) {
    const avant = d.previousElementSibling, apres = d.nextElementSibling;
    if (window.mathVirtualKeyboard && d.querySelector('math-field')) window.mathVirtualKeyboard.hide();
    d.remove();
    const position = avant.value.length;
    if (apres.value) avant.value += (avant.value && !avant.value.endsWith('\n') ? '\n' : '') + apres.value;
    apres.remove();
    ajusterHauteur(avant);
    avant.focus();
    avant.setSelectionRange(position, position);
    enregistrer(cadre);
  }

  // Coupe la ligne de texte au curseur et place l'équation entre les deux morceaux.
  function inserer(cadre) {
    const blocs = blocsDe(cadre);
    const t = cadre._derniere && cadre._derniere.isConnected ? cadre._derniere : blocs.lastElementChild;
    const place = cadre._derniere === t ? t.selectionEnd : t.value.length;
    const suite = ligneTexte(cadre, t.value.slice(place).replace(/^\n/, ''));
    t.value = t.value.slice(0, place);
    const d = ligneEquation(cadre, '');
    t.after(d, suite);
    ajusterHauteur(t);
    ajusterHauteur(suite);
    return ouvrir(cadre, d);
  }

  // Remplit chaque cadre avec la réponse enregistrée : toujours texte, équation, texte…
  function monter(zone) {
    zone.querySelectorAll('.al-reponse').forEach(cadre => {
      const blocs = blocsDe(cadre);
      if (blocs.children.length) return;
      const dernierEstTexte = () => blocs.lastElementChild && blocs.lastElementChild.classList.contains('al-ligne-texte');
      (Storage.getReponse(cadre.dataset.reponse) || []).forEach(b => {
        if (b.type === 'equation') {
          if (!dernierEstTexte()) blocs.append(ligneTexte(cadre, ''));
          blocs.append(ligneEquation(cadre, b.valeur));
        } else if (dernierEstTexte()) blocs.lastElementChild.value += '\n' + b.valeur;
        else blocs.append(ligneTexte(cadre, b.valeur));
      });
      if (!dernierEstTexte()) blocs.append(ligneTexte(cadre, ''));
      blocs.querySelectorAll('.al-ligne-texte').forEach(ajusterHauteur);
    });
  }

  AL_ACTIONS.equation = el => inserer(el.closest('.al-reponse'));
  return { html, monter };
})();
