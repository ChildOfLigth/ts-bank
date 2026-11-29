import { creatingCard, getUser } from "./actions.js";
import { TypeCard } from "./types";

const user = getUser();
if (user === null || user === undefined) location.href = "/";

const blockFrCreatingPin = document.querySelector(
  ".creating-card_pin-code",
) as HTMLElement;
const blockSelectedCard = document.querySelector(
  ".creating-card_selected-card",
) as HTMLElement;

const title = document.querySelector(".title-block_title") as HTMLElement;
title.innerText = `Ласкаво просимо до UA Bank, ${user?.name}!`;

const allCards = document.querySelector(
  ".selected-card_all-cards",
) as HTMLElement;

type Options = {
  type: TypeCard | null;
  pincode: string | null;
};
const optionsNewCard: Options = { type: null, pincode: null };

function selectingCard(e: Event) {
  const card = (e.target as HTMLElement).closest(
    ".all-cards_card",
  ) as HTMLElement | null;

  if (!card) return;

  optionsNewCard.type = card.id as TypeCard;
  blockSelectedCard.classList.add("hidden");
  blockFrCreatingPin.classList.remove("hidden");
}

const createPinCodeForm = document.querySelector("#pinForm") as HTMLFormElement;

createPinCodeForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputs =
    createPinCodeForm.querySelectorAll<HTMLInputElement>(".inputs_input");
  const enteredPincode = Array.from(inputs)
    .map((input) => input.value)
    .join("");

  optionsNewCard.pincode = enteredPincode;

  const { type, pincode } = optionsNewCard;

  if (pincode !== null && pincode.length === 4 && type !== null) {
    try {
      creatingCard(type, pincode);
      location.href = "/index.html?cardCreated=true";
    } catch (err) {
      console.log(err);
    }
  }
});

allCards.addEventListener("click", selectingCard);
