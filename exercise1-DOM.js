// Select elements using querySelector
const generateButton = document.querySelector("#generateButton");
const resetButton = document.querySelector("#resetButton");
const spellArea = document.querySelector("#spellArea");
const ingredientsList = document.querySelectorAll("#ingredientsList li");

// Function to generate a random color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Function to generate a spell with countdown
function generateSpell() {
    let countdown = 3;
    spellArea.textContent = `Casting spell in ${countdown}...`;

    const countdownInterval = setInterval(() => {
        countdown--;
        if (countdown > 0) {
            spellArea.textContent = `Casting spell in ${countdown}...`;
        } else {
            clearInterval(countdownInterval);

            // Pick a random ingredient
            const randomIndex = Math.floor(Math.random() * ingredientsList.length);
            const randomIngredient = ingredientsList[randomIndex].textContent;

            // Display the spell with a random background color
            spellArea.textContent = `✨ Your spell uses: ${randomIngredient} ✨`;
            spellArea.style.backgroundColor = getRandomColor();
        }
    }, 1000);
}

// Event listeners
generateButton.addEventListener("click", generateSpell);

resetButton.addEventListener("click", () => {
    spellArea.textContent = "Your spell will appear here!";
    spellArea.style.backgroundColor = "";
});
