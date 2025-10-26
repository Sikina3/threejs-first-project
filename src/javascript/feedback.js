// feedback.js
const feedback = document.createElement("div");
feedback.style.position = "absolute";
feedback.style.top = "15px";
feedback.style.left = "15px";
feedback.style.padding = "8px 12px";
feedback.style.background = "rgba(0,0,0,0.7)";
feedback.style.color = "white";
feedback.style.fontFamily = "sans-serif";
feedback.style.fontSize = "14px";
feedback.style.borderRadius = "8px";
feedback.style.zIndex = "100";
feedback.style.display = "none";
document.body.appendChild(feedback);

export function showFeedback(text) {
  feedback.textContent = text;
  feedback.style.display = "block";

  clearTimeout(feedback.timeout);
  feedback.timeout = setTimeout(() => {
    feedback.style.display = "none";
  }, 1500);
}
