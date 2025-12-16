// feedback.js
const feedback = document.createElement("div");
feedback.style.position = "fixed"; // Changed to fixed to stay on screen
feedback.style.top = "80px"; // Below the navbar
feedback.style.left = "50%";
feedback.style.transform = "translateX(-50%)"; // Center horizontally
feedback.style.padding = "12px 24px";
feedback.style.background = "rgba(0, 0, 0, 0.85)";
feedback.style.backdropFilter = "blur(5px)";
feedback.style.color = "#fff";
feedback.style.fontFamily = "'Segoe UI', sans-serif";
feedback.style.fontSize = "16px";
feedback.style.fontWeight = "500";
feedback.style.borderRadius = "50px"; // Pill shape
feedback.style.zIndex = "2000"; // Above everything
feedback.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
feedback.style.border = "1px solid rgba(255,255,255,0.1)";
feedback.style.display = "none";
feedback.style.pointerEvents = "none"; // Click through
document.body.appendChild(feedback);

// Fonction pour afficher un message temporaire à l'écran
export function showFeedback(text) {
  console.log("Showing feedback:", text); // Debug log
  feedback.textContent = text;
  feedback.style.display = "block";

  // Efface le timer précédent pour éviter que le message ne disparaisse trop vite
  // si on en affiche plusieurs à la suite
  clearTimeout(feedback.timeout);
  
  // Cache le message après 1.5 secondes
  feedback.timeout = setTimeout(() => {
    feedback.style.display = "none";
  }, 1500);
}
