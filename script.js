document.addEventListener("DOMContentLoaded", () => {
    const categoryButtons = document.querySelectorAll(".cat-btn");
    const cards = document.querySelectorAll(".card[data-category]");
    const addButtons = document.querySelectorAll(".add-cart-btn");
    const cartCountEl = document.getElementById("cartCount");
    const cartBtn = document.getElementById("cartBtn");

    let cartCount = 0;
    const cartItems = [];

    categoryButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const selected = btn.dataset.category;

            categoryButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            cards.forEach((card) => {
                const match = selected === "all" || card.dataset.category === selected;
                card.classList.toggle("hidden", !match);
            });
        });
    });

    addButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const productName = btn.dataset.product;
            cartItems.push(productName);
            cartCount += 1;
            cartCountEl.textContent = String(cartCount);
        });
    });

    cartBtn.addEventListener("click", () => {
        if (cartItems.length === 0) {
            alert("Votre panier est vide.");
            return;
        }
        alert("Articles sélectionnés :\n- " + cartItems.join("\n- "));
    });
});


