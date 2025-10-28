function login() {
  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!nom || !prenom || !email || !password) {
    alert("Veuillez remplir tous les champs !");
    return;
  }

  document.getElementById("login").style.display = "none";
  document.getElementById("app").style.display = "block";
  document.getElementById("welcome").textContent = `Bienvenue, ${prenom} ${nom} 👋`;
}

function showContent(type) {
  const content = document.getElementById("content");

  if (type === "definition") {
    content.innerHTML = `
      <h3><i class="fa-solid fa-circle-info"></i> Qu’est-ce que La Brève ?</h3>
      <p>Une <b>brève</b> est une courte information journalistique, concise et directe. 
      Elle informe rapidement le lecteur sur un fait d’actualité sans développement long.</p>
    `;
  } 
  else if (type === "creation") {
    content.innerHTML = `
      <h3><i class="fa-solid fa-pen-nib"></i> Comment créer une brève ?</h3>
      <ol>
        <li>Choisir un sujet d’actualité intéressant.</li>
        <li>Rédiger une phrase principale claire et informative.</li>
        <li>Ajouter les éléments essentiels : qui, quoi, où, quand, pourquoi.</li>
        <li>Relire pour vérifier la clarté et la précision.</li>
      </ol>
    `;
  } 
  else if (type === "exemples") {
    content.innerHTML = `
      <h3><i class="fa-solid fa-lightbulb"></i> Exemples de brèves :</h3>
      <ul>
        <li>🇩🇿 L’Algérie s’est qualifiée pour la Coupe du Monde 2026.</li>
        <li>💓 Première greffe de cœur réussie à Alger.</li>
        <li>🌾 Nouvelle méthode de culture augmentant la production de blé.</li>
        <li>🏆 La première Coupe du Monde s’est jouée en 1930.</li>
        <li>🚀 Une start-up algérienne lance son premier satellite.</li>
      </ul>
    `;
  }
  else if (type === "ecrire") {
    content.innerHTML = `
      <h3><i class="fa-solid fa-keyboard"></i> Rédige ta brève :</h3>
      <textarea id="userBreve" placeholder="Écris ta brève ici..."></textarea>
      <button onclick="evaluerBreve()">Envoyer ma brève</button>
      <div id="evaluation"></div>
    `;
  }
}

function evaluerBreve() {
  const text = document.getElementById("userBreve").value.trim();
  const evaluation = document.getElementById("evaluation");

  if (!text) {
    evaluation.innerHTML = "<p>⚠️ Écris d’abord ta brève !</p>";
    return;
  }

  // Simulation d’un “IA” : score basé sur longueur + ponctuation + mots clés
  let score = 0;
  if (text.length > 20) score += 3;
  if (/[.!?]/.test(text)) score += 2;
  if (text.includes("Algérie") || text.includes("monde") || text.includes("football")) score += 2;
  if (text.split(" ").length < 30) score += 2;
  if (text.length > 200) score -= 2;
  if (score > 10) score = 10;

  let message = "";
  if (score >= 8) message = "🌟 Excellent ! Ta brève est claire et bien structurée.";
  else if (score >= 5) message = "👍 Bonne brève, mais tu peux la rendre plus précise.";
  else message = "📝 Essaie d’ajouter plus de détails ou de clarté.";

  evaluation.innerHTML = `<p class="note">Note : ${score}/10</p><p>${message}</p>`;
}
