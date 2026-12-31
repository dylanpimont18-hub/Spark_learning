/* =========================================================
	 Spark Learning – views/confidentialite.js
	 Politique de confidentialité (RGPD).
	 ========================================================= */

function renderConfidentialite() {
	return `
		<div class="container legal-page">
			<div class="page-header">
				<a class="btn-back" data-nav href="/" aria-label="Retour à l'accueil">← Accueil</a>
				<h1 class="page-title">Politique de confidentialité</h1>
				<p class="page-subtitle">Dernière mise à jour : décembre 2026</p>
			</div>

			<div class="legal-content">
				<p>Spark Learning est édité par Dylan Pimont. Cette page explique quelles données sont collectées, pourquoi, et comment tu peux les contrôler.</p>

				<h2>1. Utilisation sans compte</h2>
				<p>Spark Learning est utilisable <strong>sans création de compte</strong>. Les cours déjà vus, les réponses que tu écris dans les exercices et les sujets, et tes préférences (thème, etc.) sont enregistrés uniquement dans ton navigateur (<strong>localStorage</strong>). Ces données ne quittent pas ton appareil et ne sont pas transmises à nos serveurs.</p>
				<p>Dans les <strong>cours et les sujets en accès libre</strong>, aucune intelligence artificielle ne lit tes réponses : les corrections sont écrites à l'avance. Les devoirs en classe fonctionnent autrement : voir la partie 3.</p>
				<p>L'affichage des formules et l'éditeur d'équations sont chargés depuis jsDelivr, qui reçoit alors ton adresse IP, comme tout site consulté. Le contenu de tes réponses ne lui est pas envoyé.</p>

				<h2>2. Comptes d'administration</h2>
				<p>Il n'est pas possible de créer un compte sur Spark Learning. Seuls quelques comptes d'administration, attribués directement par l'éditeur du site, existent pour gérer la plateforme (annonces, maintenance). Pour ces comptes uniquement, le nom, l'email et le rôle sont stockés de façon sécurisée sur les serveurs Google Firebase (Authentification et Firestore).</p>


				<h2>3. Devoirs en classe (étudiants de l'enseignant)</h2>
				<p>Cette partie concerne uniquement les étudiants qui passent un <strong>devoir en classe</strong> sur la page <strong>/devoirs</strong>, avec le code donné par leur enseignant. Les visiteurs des cours en accès libre ne sont pas concernés.</p>
				<p><strong>Données traitées.</strong> Le nom que tu choisis dans la liste de ta classe, tes réponses, les captures d'écran envoyées pour les TD, tes notes et les corrections. Pour assurer l'équité du devoir, un <strong>journal</strong> note aussi les sorties de la page, les collages de texte et une saisie inhabituellement rapide. Enfin, ton <strong>adresse IP</strong> est conservée sous une forme pseudonymisée (rendue non lisible), uniquement pour limiter les essais répétés de code d'accès.</p>
				<p><strong>Finalité.</strong> Ces données servent seulement à l'<strong>évaluation pédagogique</strong> : corriger ta copie, te rendre ta note et tes corrections, et suivre ta progression.</p>
				<p><strong>Pré-correction par une intelligence artificielle.</strong> Une IA (<strong>Claude, d'Anthropic</strong>) propose une première correction de tes réponses. Elle les reçoit <strong>sans ton nom</strong>. Cette proposition est <strong>toujours relue par ton enseignant</strong>, qui décide seul de la note.</p>
				<p><strong>Hébergement.</strong> Les données sont hébergées par <strong>Google Firebase</strong> ; les traitements (correction, calcul des notes) ont lieu dans la région <strong>europe-west1</strong> (Belgique).</p>
				<p><strong>Conservation.</strong> Les données sont gardées pendant l'<strong>année scolaire</strong>, puis supprimées par l'enseignant.</p>
				<p><strong>Tes droits.</strong> Tu peux demander l'<strong>accès</strong> à tes données, leur <strong>rectification</strong> ou leur <strong>suppression</strong> directement auprès de ton enseignant.</p>

				<h2>4. Formulaire de contact</h2>
				<p>Les formulaires "Nous contacter" — le panneau « Signaler une erreur » du bas de page (bug, remarque, question) et la page dédiée <strong>/contact</strong> (question, erreur, proposition, partenariat, presse) — transmettent ton message à <strong>Formspree</strong>, un service tiers de traitement de formulaires, uniquement dans le but de te répondre. Aucune donnée n'est conservée au-delà de ce traitement.</p>
				<p>Les vidéos des TD de la page <strong>Génie climatique</strong> peuvent être lues avec le lecteur <strong>YouTube</strong> en mode confidentialité renforcée (youtube-nocookie.com). Ce lecteur n'est chargé que lorsque tu lances une vidéo : YouTube (Google) peut alors recevoir ton adresse IP et des informations de lecture, selon sa propre politique de confidentialité. Tant que tu ne cliques pas, aucune donnée ne lui est transmise.</p>

				<h2>5. Aucune vente de données</h2>
				<p>Spark Learning ne vend, ne loue et ne partage jamais tes données personnelles à des fins commerciales.</p>

				<h2>6. Tes droits</h2>
				<p>Conformément au RGPD, tu peux à tout moment demander l'accès, la rectification ou la suppression de tes données de compte, ou supprimer localement ta progression en vidant les données de site de ton navigateur. Pour toute demande liée à un compte, utilise le formulaire "Nous contacter" accessible depuis n'importe quelle page. Pour un devoir en classe, adresse-toi à ton enseignant (partie 3).</p>
			</div>
		</div>
	`;
}
