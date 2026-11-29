function startGift() {
    document.getElementById("home").classList.add("hidden");

    setTimeout(function() {
        document.getElementById("gift").classList.remove("hidden");
    }, 500);
}

function openLetter() {
    const box = document.getElementById("gift-box");
    const letter = document.getElementById("birthday-letter");

    box.style.display = "none";
    letter.classList.remove("hidden");
}

function showRecipes() {
    document.getElementById("gift").classList.add("hidden");

    setTimeout(function() {
        document.getElementById("recipes").classList.remove("hidden");
    }, 500);
}
