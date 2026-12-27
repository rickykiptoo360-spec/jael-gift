const letterMessages = {
  miss: "If you're reading this because you miss me, I wish I could make the distance disappear for a moment. Until we can share the same space again, remember that you cross my mind in the quietest moments. Sending you the warmest hug.",
  sad: "Take a breath, my dear. You do not have to have everything figured out today. You are worthy of gentleness, patience and good things. I hope tomorrow feels lighter, and I hope you remember how precious you are.",
  smile: "Here's your reminder to smile, Jael. Somewhere, someone is grateful that you exist. Your happiness matters, your laugh is beautiful, and I hope life gives you countless little reasons to smile today.",
  love: "You deserve love that is patient, kind, honest and safe. You deserve to be listened to, respected and appreciated. Whatever today looks like, please don't forget how much goodness you carry."
};
const modal = document.getElementById("letterModal");
const modalText = document.getElementById("modalText");
document.querySelectorAll(".letter").forEach(button => {
  button.addEventListener("click", () => {
    modalText.textContent = letterMessages[button.dataset.letter];
    modal.classList.remove("hidden");
  });
});
function closeModal(){ modal.classList.add("hidden"); }
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("modalOkay").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if(e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });

const journey = [
  "Somewhere along the way, you became someone very special to me. And I am grateful for every beautiful part of our story.",
  "One of my favourite things is knowing that there is someone whose smile can make an ordinary day feel brighter. That's you, Jael.",
  "Even when we are not in the same place, care can travel through a message, a memory, a song or a quiet wish for your happiness.",
  "I hope for more conversations, more understanding, more laughter and more memories. One step at a time, with kindness."
];
const journeyMessage = document.getElementById("journeyMessage");
document.querySelectorAll(".star-stop").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".star-stop").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    journeyMessage.textContent = journey[Number(button.dataset.stop)];
  });
});
document.getElementById("openLetter").addEventListener("click", () => {
  document.getElementById("loveLetter").classList.toggle("hidden");
  document.getElementById("openLetter").textContent =
    document.getElementById("loveLetter").classList.contains("hidden") ? "Open my heart 💗" : "Close the letter";
});
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => document.getElementById("nav").classList.remove("open")));
