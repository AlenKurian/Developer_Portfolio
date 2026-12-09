/**
 * Project Details Modal
 * Handles opening and populating project details in a modal card view.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("project-detail-modal");
    if (!modal) return;

    const modalImg = document.getElementById("modal-project-img");
    const modalTitle = document.getElementById("modal-project-title");
    const modalTags = document.getElementById("modal-project-tags");
    const modalDesc = document.getElementById("modal-project-desc");
    const modalPoints = document.getElementById("modal-project-points");
    const modalGithub = document.getElementById("modal-project-github");
    const modalDemo = document.getElementById("modal-project-demo");
    const closeBtn = document.getElementById("project-modal-close");
    const overlay = modal.querySelector(".project-modal-overlay");

    function openModal(card) {
      const titleEl = card.querySelector(".project-card-title, h2 span, h2");
      const imgEl = card.querySelector(".project-card-thumb-img, img");
      const dataEl = card.querySelector(".project-modal-data");

      if (!dataEl) return;

      const descEl = dataEl.querySelector(".project-data-desc");
      const pointsEl = dataEl.querySelector(".project-data-points");
      const linksEl = dataEl.querySelector(".project-data-links");

      if (modalTitle && titleEl) {
        modalTitle.textContent = titleEl.textContent.trim();
      }
      if (modalImg && imgEl) {
        modalImg.src = imgEl.src;
        modalImg.alt = imgEl.alt || "Project preview";
      }

      const tagsEl = dataEl.querySelector(".project-data-tags");
      if (modalTags) {
        modalTags.innerHTML = "";
        if (tagsEl) {
          const tags = tagsEl.querySelectorAll("li");
          tags.forEach(function (tag) {
            const span = document.createElement("span");
            span.className = "project-modal-tag";
            span.textContent = tag.textContent.trim();
            modalTags.appendChild(span);
          });
        }
      }

      if (modalDesc && descEl) {
        modalDesc.textContent = descEl.textContent.trim();
      }

      if (modalPoints && pointsEl) {
        modalPoints.innerHTML = "";
        const items = pointsEl.querySelectorAll("li");
        items.forEach(function (li) {
          const item = document.createElement("li");
          item.textContent = li.textContent.trim();
          modalPoints.appendChild(item);
        });
      }

      if (linksEl) {
        const githubUrl = linksEl.getAttribute("data-github") || "#";
        const demoUrl = linksEl.getAttribute("data-demo") || "#";
        if (modalGithub) modalGithub.href = githubUrl;
        if (modalDemo) modalDemo.href = demoUrl;
      }

      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("project-modal-open");
    }

    function closeModal() {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("project-modal-open");
    }

    // Attach click and keydown handlers to project cards
    const cards = document.querySelectorAll(".project-card-item");
    cards.forEach(function (card) {
      card.addEventListener("click", function (e) {
        // Prevent opening if clicking an interactive element inside
        if (e.target.closest("a, button")) return;
        openModal(card);
      });

      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(card);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (overlay) overlay.addEventListener("click", closeModal);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("active")) {
        closeModal();
      }
    });
  });
})();
