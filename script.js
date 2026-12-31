"use strict";
const dialog = document.getElementById("image-dialog");
let opener;
document.querySelectorAll(".zoom-image").forEach(button => button.addEventListener("click", () => {
  opener = button;
  const source = button.querySelector("img");
  const image = dialog.querySelector("img");
  image.src = source.src;
  image.alt = source.alt;
  dialog.querySelector("p").textContent = source.alt;
  dialog.showModal();
}));
dialog.querySelector("button").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => opener?.focus());
