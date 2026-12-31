/* =========================================================
   Spark Learning – scripts/test-prerender.js
   Vérifie les fonctions pures de scripts/prerender.js
   (aucune dépendance réseau/navigateur ici).
   Lancer : node scripts/test-prerender.js
   ========================================================= */
'use strict';
const assert = require('assert');
const path = require('path');
const {
  root,
  parseArgs,
  parseSitemapXml,
  outputFileForRoute,
  isValidRender,
  routeClass,
  isZeroToleranceClass
} = require('./prerender');

// parseArgs
{
  const defaults = parseArgs([]);
  assert.strictEqual(defaults.baseUrl, 'https://sparklearning.fr');
  assert.strictEqual(defaults.sitemapFile, path.join(root, 'sitemap.xml'));

  const custom = parseArgs(['--base-url', 'https://preview.example.com/', '--sitemap-file', 'scripts/fixtures/verify-sitemap.xml']);
  assert.strictEqual(custom.baseUrl, 'https://preview.example.com', 'la barre oblique finale doit être retirée');
  assert.strictEqual(custom.sitemapFile, path.resolve('scripts/fixtures/verify-sitemap.xml'));

  assert.throws(
    () => parseArgs(['--baseurl', 'http://localhost:5177']),
    /Argument inconnu : --baseurl/,
    'une faute de frappe sur un flag ne doit pas être ignorée silencieusement (sinon on crawle la prod)'
  );
  assert.throws(
    () => parseArgs(['--base-url']),
    /Argument inconnu : --base-url/,
    'un flag connu sans sa valeur est tout aussi ambigu et doit échouer'
  );
}
console.log('OK parseArgs');

// routeClass
{
  assert.strictEqual(routeClass('/'), '/');
  assert.strictEqual(routeClass('/contact'), '/contact');
  assert.strictEqual(routeClass('/confidentialite'), '/confidentialite');
  assert.strictEqual(routeClass('/sujets/maths'), '/sujets/*');
  assert.strictEqual(routeClass('/sujet/gc-2024'), '/sujet/*');
  assert.strictEqual(routeClass('/modules/maths'), '/modules/*');
  assert.strictEqual(routeClass('/module/bts-eq-diff-1/cours'), '/module/*');
  assert.strictEqual(routeClass('/modules/maths/'), '/modules/*', 'la barre oblique finale ne change pas la classe');
  assert.strictEqual(routeClass('/bts-fed'), '/bts-fed');
  assert.strictEqual(routeClass('/bts-fed/td6'), '/bts-fed', 'sommaire et pages de TD forment une seule classe');
  assert.strictEqual(routeClass('/bts-fed/td0/'), '/bts-fed');
}
console.log('OK routeClass');

// isZeroToleranceClass — seule '/module/*' tolère un timeout du signal de disponibilité
// (149 des 161 routes, chacune avec son propre loadPromise) ; toutes les autres classes
// (les 12 routes à forte valeur, dont '/' qui sert aussi de repli `**`) doivent faire
// échouer le rendu plutôt que d'être publiées avec un catalogue possiblement vide.
{
  assert.strictEqual(isZeroToleranceClass('/'), true);
  assert.strictEqual(isZeroToleranceClass('/contact'), true);
  assert.strictEqual(isZeroToleranceClass('/confidentialite'), true);
  assert.strictEqual(isZeroToleranceClass('/sujets/*'), true);
  assert.strictEqual(isZeroToleranceClass('/modules/*'), true);
  assert.strictEqual(isZeroToleranceClass('/sujet/*'), false);
  assert.strictEqual(isZeroToleranceClass('/bts-fed'), true, 'les pages BTS FED ne dépendent que de js/data/bts-fed.js');
  assert.strictEqual(
    isZeroToleranceClass('/module/*'),
    false,
    'seule la classe /module/* tolère un rendu dont le signal de disponibilité a expiré'
  );
}
console.log('OK isZeroToleranceClass');

// parseSitemapXml
{
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://sparklearning.fr/</loc></url>
  <url><loc>https://sparklearning.fr/module/bts-eq-diff-1/cours</loc></url>
  <url><loc>https://sparklearning.fr/modules/maths</loc></url>
</urlset>`;
  const routes = parseSitemapXml(xml);
  assert.deepStrictEqual(routes, ['/', '/module/bts-eq-diff-1/cours', '/modules/maths']);

  assert.throws(() => parseSitemapXml('<urlset></urlset>'), /Aucune URL/);
}
console.log('OK parseSitemapXml');

// outputFileForRoute
{
  assert.strictEqual(path.relative(root, outputFileForRoute('/')), 'index.html');
  assert.strictEqual(
    path.relative(root, outputFileForRoute('/module/bts-eq-diff-1/cours')),
    path.join('module', 'bts-eq-diff-1', 'cours', 'index.html')
  );
  assert.strictEqual(
    path.relative(root, outputFileForRoute('/modules/maths/')),
    path.join('modules', 'maths', 'index.html'),
    'une barre oblique finale ne doit pas créer de segment de dossier vide'
  );
  assert.throws(
    () => outputFileForRoute('/../../outside/x'),
    /sortir du dossier racine/,
    'une route traversante doit être rejetée'
  );
}
console.log('OK outputFileForRoute');

// isValidRender
{
  assert.strictEqual(
    isValidRender({ title: 'Spark Learning', appTextLength: 500 }, '/'),
    true,
    'la home page garde légitimement le titre générique'
  );
  assert.strictEqual(
    isValidRender({ title: 'Spark Learning', appTextLength: 500 }, '/module/bts-eq-diff-1/cours'),
    false,
    'un titre générique sur une page module = rendu manqué'
  );
  assert.strictEqual(
    isValidRender({ title: '6e — Fractions — Spark Learning', appTextLength: 40 }, '/module/bts-eq-diff-1/cours'),
    false,
    'contenu trop court malgré un bon titre'
  );
  assert.strictEqual(
    isValidRender({ title: '6e — Fractions — Spark Learning', appTextLength: 500 }, '/module/bts-eq-diff-1/cours'),
    true
  );
  assert.strictEqual(
    isValidRender({ title: 'TD introuvable — Génie climatique — Spark Learning', appTextLength: 500, introuvable: true }, '/bts-fed/td99'),
    false,
    'une page introuvable ne doit jamais être publiée, même avec un titre propre et assez de texte'
  );
  assert.strictEqual(
    isValidRender({ title: 'Page en maintenance — Génie climatique — Spark Learning', appTextLength: 500, introuvable: false }, '/bts-fed'),
    true,
    'une page fermée (noindex) mais existante reste publiable'
  );
}
console.log('OK isValidRender');

console.log('Tous les tests scripts/test-prerender.js sont passés.');
