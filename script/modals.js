const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");
const modalImg = document.getElementById("modalImg");
const modalInfo = document.getElementById("modalInfo");

document.querySelectorAll(".open-modal").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();

    modalTitle.innerHTML = btn.dataset.title;
    modalImg.src = btn.dataset.img;
    // wrap info text so we can target it specifically in CSS if needed
    modalInfo.innerHTML = `<span class="info-text">${btn.dataset.info}</span>`;

    modal.classList.add("active");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("active");
});

modal.addEventListener("click", e => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});