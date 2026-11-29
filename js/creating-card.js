import { creatingCard, getUser } from "./actions.js";
const user = getUser();
if (user === null || user === undefined)
    location.href = "/";
const blockFrCreatingPin = document.querySelector(".creating-card_pin-code");
const blockSelectedCard = document.querySelector(".creating-card_selected-card");
const title = document.querySelector(".title-block_title");
title.innerText = `Ласкаво просимо до UA Bank, ${user?.name}!`;
const allCards = document.querySelector(".selected-card_all-cards");
const optionsNewCard = { type: null, pincode: null };
function selectingCard(e) {
    const card = e.target.closest(".all-cards_card");
    if (!card)
        return;
    optionsNewCard.type = card.id;
    blockSelectedCard.classList.add("hidden");
    blockFrCreatingPin.classList.remove("hidden");
}
const createPinCodeForm = document.querySelector("#pinForm");
createPinCodeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = createPinCodeForm.querySelectorAll(".inputs_input");
    const enteredPincode = Array.from(inputs)
        .map((input) => input.value)
        .join("");
    optionsNewCard.pincode = enteredPincode;
    const { type, pincode } = optionsNewCard;
    if (pincode !== null && pincode.length === 4 && type !== null) {
        try {
            creatingCard(type, pincode);
            location.href = "/index.html?cardCreated=true";
        }
        catch (err) {
            console.log(err);
        }
    }
});
allCards.addEventListener("click", selectingCard);
//# sourceMappingURL=creating-card.js.map