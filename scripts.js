document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menu-toggle-btn");
    const mobileNav = document.getElementById("mobile-nav-menu");

    menuBtn.addEventListener("click", () => {
        mobileNav.style.display =
            mobileNav.style.display === "block" ? "none" : "block";
    });

    // Dynamically load destination cards
    

    const container = document.getElementById("destination-container");

    if (container) {
        destinations.forEach(place => {
            const card = document.createElement("div");
            card.classList.add("post-card");

            card.innerHTML = `
                <img src="https://source.unsplash.com/400x300/?nature,beach" alt="">
                <h3>${place.name}</h3>
                <p>${place.description}</p>
                <a href="#" class="read-more">Read More</a>
            `;

            container.appendChild(card);
        });
    }
});