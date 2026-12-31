const tabs = [...document.querySelectorAll("nav button")];
const slides = document.querySelectorAll("figure");
let active = 0;
function show(index) {
  active = (index + tabs.length) % tabs.length;
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-pressed", String(active === i));
    slides[i].hidden = i !== active;
  });
  document.querySelector("output").value =
    "0" + (active + 1) + " / 0" + tabs.length;
}
tabs.forEach((tab, i) => (tab.onclick = () => show(i)));
document.querySelector("#prev").onclick = () => show(active - 1);
document.querySelector("#next").onclick = () => show(active + 1);
document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    show(active + (e.key === "ArrowRight" ? 1 : -1));
    if (tabs.includes(document.activeElement)) tabs[active].focus();
  }
});
