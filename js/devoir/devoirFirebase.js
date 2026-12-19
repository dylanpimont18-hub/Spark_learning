// Liaison Firebase du module « devoir » : appel des Cloud Functions (europe-west1) et bascule sur
// la Firebase Emulator Suite en local. Chargé après js/auth/firebase-config.js, avant tout appel
// à firebase.initializeApp (page du site : AuthService.init ; page étudiant : DevoirEleve).
//
// Émulateurs : uniquement quand la page est servie par l'émulateur Hosting, sur le port 5055
// de localhost (node scripts/devoir-emulateurs.js). Le projet devient alors « demo-spark-devoir » :
// rien ne peut atteindre la production. En ligne, ce fichier ne change rien à la configuration.
var DevoirFirebase = {
  REGION: 'europe-west1',
  PROJET_DEMO: 'demo-spark-devoir',
  SDK_FONCTIONS: 'https://www.gstatic.com/firebasejs/10.12.2/firebase-functions-compat.js',
  SDK_STOCKAGE: 'https://www.gstatic.com/firebasejs/10.12.2/firebase-storage-compat.js',
  EMULATEUR: (location.hostname === '127.0.0.1' || location.hostname === 'localhost') && location.port === '5055',

  _app: null,          // application Firebase utilisée (par défaut : celle du site)
  _branche: false,
  _fonctions: null,
  _sdkPromise: null,
  _stockagePromise: null,
  _stockageBranche: false,   // émulateur Storage déjà branché sur l'application

  // Avant firebase.initializeApp : en local, pointe la configuration sur le projet de démo (et sur
  // son seau de stockage, celui où l'émulateur des Cloud Functions dépose les captures de TD).
  preparer: function () {
    if (DevoirFirebase.EMULATEUR && typeof FIREBASE_CONFIG !== 'undefined') {
      FIREBASE_CONFIG.projectId = DevoirFirebase.PROJET_DEMO;
      FIREBASE_CONFIG.storageBucket = DevoirFirebase.PROJET_DEMO + '.appspot.com';
    }
  },

  // Juste après firebase.initializeApp, avant le premier accès à Auth ou Firestore.
  // app : application nommée de la page étudiant (identité anonyme séparée de la session du
  // site) ; absent → application par défaut du site.
  brancher: function (app) {
    if (app) DevoirFirebase._app = app;
    if (!DevoirFirebase.EMULATEUR || DevoirFirebase._branche) return;
    DevoirFirebase._branche = true;
    DevoirFirebase.app().auth().useEmulator('http://127.0.0.1:9099', { disableWarnings: true });
    DevoirFirebase.app().firestore().useEmulator('127.0.0.1', 8080);
    // Storage chargé d'avance : page étudiant seulement (ses propres captures de TD). Le panneau
    // enseignant le charge à la demande (stockage()).
    if (typeof DevoirFirebase.app().storage === 'function') {
      DevoirFirebase.app().storage().useEmulator('127.0.0.1', 9199);
      DevoirFirebase._stockageBranche = true;
    }
  },

  _chargerScript: function (src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Service indisponible (réseau ?)')); };
      document.head.appendChild(s);
    });
  },

  // Storage (captures des copies de TD, PDF des corrigés) : SDK chargé une seule fois, à la
  // première demande du panneau enseignant ; les visiteurs du site ne le téléchargent pas.
  // Renvoie une promesse de l'instance Storage de l'application (émulateur branché en local).
  stockage: function () {
    var F = DevoirFirebase;
    if (!F._stockagePromise) {
      F._stockagePromise = (typeof firebase.storage === 'function' ? Promise.resolve() : F._chargerScript(F.SDK_STOCKAGE)).then(function () {
        var st = F.app().storage();
        if (F.EMULATEUR && !F._stockageBranche) {
          F._stockageBranche = true;
          st.useEmulator('127.0.0.1', 9199);
        }
        return st;
      }, function (err) { F._stockagePromise = null; throw err; });
    }
    return F._stockagePromise;
  },

  app: function () { return DevoirFirebase._app || firebase.app(); },

  // Le SDK Functions n'est chargé que pour qui s'en sert (enseignant, page étudiant) : les
  // visiteurs du site ne le téléchargent pas.
  _chargerSdk: function () {
    if (firebase.functions) return Promise.resolve();
    if (!DevoirFirebase._sdkPromise) {
      DevoirFirebase._sdkPromise = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = DevoirFirebase.SDK_FONCTIONS;
        s.onload = function () { resolve(); };
        s.onerror = function () { DevoirFirebase._sdkPromise = null; reject(new Error('Service indisponible (réseau ?)')); };
        document.head.appendChild(s);
      });
    }
    return DevoirFirebase._sdkPromise;
  },

  // Réveil anticipé : une fonction inutilisée depuis un moment met ~7 s à démarrer. La page
  // étudiant réveille en arrière-plan, dès son ouverture, toutes celles dont l'étudiant aura
  // besoin ; le serveur répond aussitôt à { ping: true } (functions/src/commun.ts, estReveil).
  FONCTIONS_ETUDIANT: ['listOpenClasses', 'joinSession', 'saveDraft', 'submitCopy', 'logEvent', 'joinTdSpace', 'startTdCopy', 'uploadCapture', 'nextTrainingExercise', 'getTrainingCorrection', 'getMyRank'],

  reveiller: function (noms) {
    noms.forEach(function (nom) {
      DevoirFirebase.appeler(nom, { ping: true }).catch(function () {});   // sans effet sur la page
    });
  },

  // Appelle une Cloud Function et renvoie son résultat. En cas de refus, l'erreur porte
  // err.code (« functions/not-found »…) et err.message (texte en français écrit par le serveur).
  appeler: function (nom, donnees) {
    var reveil = !!donnees && donnees.ping === true;
    return DevoirFirebase._chargerSdk().then(function () {
      if (!DevoirFirebase._fonctions) {
        DevoirFirebase._fonctions = DevoirFirebase.app().functions(DevoirFirebase.REGION);
        if (DevoirFirebase.EMULATEUR) DevoirFirebase._fonctions.useEmulator('127.0.0.1', 5001);
      }
      return DevoirFirebase._fonctions.httpsCallable(nom)(donnees || {});
    }).then(function (r) {
      if (!reveil) DevoirFirebase._prevenir(nom);
      return r.data;
    }, function (err) {
      if (!reveil) DevoirFirebase._prevenir(nom);   // un refus a pu suivre une écriture partielle
      throw err;
    });
  },

  // Après chaque appel (hors réveil), réussi ou non : les données lues d'avance peuvent avoir changé
  // (panneau enseignant : bandeau « à corriger », DevoirAdmin.invaliderACorriger).
  _ecouteurs: [],
  apresAppel: function (fn) { DevoirFirebase._ecouteurs.push(fn); },
  _prevenir: function (nom) {
    DevoirFirebase._ecouteurs.forEach(function (fn) {
      try { fn(nom); } catch (e) { console.error('[DevoirFirebase] après ' + nom + ' :', e); }
    });
  }
};
