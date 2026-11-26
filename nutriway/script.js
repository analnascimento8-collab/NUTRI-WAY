
const menuButton = document.querySelector("#menuButton");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuButton.textContent = isOpen ? "×" : "☰";

});

navigation.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "☰";

    });

});

/* PESQUISA DE RECEITAS */

const searchInput = document.querySelector("#recipeSearch");

const categoryButtons = document.querySelectorAll(".category");

const recipeCards = document.querySelectorAll(".recipe-card");

const noRecipes = document.querySelector("#noRecipes");

let selectedCategory = "todos";

function filterRecipes() {

    const search = searchInput.value.toLowerCase();

    let visibleCount = 0;

    recipeCards.forEach(card => {

        const name = card.dataset.name.toLowerCase();

        const category = card.dataset.category;

        const matchesSearch = name.includes(search);

        const matchesCategory =
            selectedCategory === "todos" ||
            category === selectedCategory;

        const visible = matchesSearch && matchesCategory;

        card.hidden = !visible;

        if (visible) visibleCount++;

    });

    noRecipes.hidden = visibleCount > 0;

}

searchInput.addEventListener("input", filterRecipes);

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterRecipes();

    });

});
