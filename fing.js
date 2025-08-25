const holded = document.getElementById("holded");
const h = document.getElementById("h");

holded.addEventListener("touchstart", () => {
  holdTimeout = setTimeout(() => {
   window.location.href = "https://aa-tau-two.vercel.app/";
  }, 7000);
});

