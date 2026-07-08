// NextGen QA - roadmap.js

document.addEventListener("DOMContentLoaded", () => {

    const roadmapCards = document.querySelectorAll(".roadmap-card");

    roadmapCards.forEach(card => {

        const header = card.querySelector(".roadmap-header");
        const content = card.querySelector(".roadmap-content");

        if (!header || !content) return;

        content.style.maxHeight = "0px";
        content.style.overflow = "hidden";
        content.style.transition = "max-height .35s ease";

        header.addEventListener("click", () => {

            const isOpen = card.classList.contains("active");

            document.querySelectorAll(".roadmap-card.active").forEach(openCard => {
                openCard.classList.remove("active");
                const c = openCard.querySelector(".roadmap-content");
                if (c) c.style.maxHeight = "0px";
            });

            if (!isOpen) {
                card.classList.add("active");
                content.style.maxHeight = content.scrollHeight + "px";
            }

        });

    });

});
