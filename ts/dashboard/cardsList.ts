import { getUser } from "../actions.js";
import { BankCard, TypeCard } from "../types";
import "../components/BankCard.js";

const cardsList = document.querySelector(
  ".top-part_cards-list .swiper-wrapper",
) as HTMLElement;
const user = getUser();

if (user === null) {
  window.navigation.navigate("/");
}

function createBankCardEL(
  type: TypeCard | "empty",
  idCard: string,
): HTMLElement {
  const cardEl = document.createElement("bank-card");
  cardEl.setAttribute("type", type);
  cardEl.setAttribute("id", idCard);
  return cardEl;
}

function createSlide(card: HTMLElement): HTMLElement {
  const liEl = document.createElement("li");
  liEl.classList.add("swiper-slide");
  liEl.appendChild(card);
  return liEl;
}

if (user !== null && user !== undefined) {
  const usersCards: Array<BankCard> = user.cards ?? [];

  usersCards.forEach((el) => {
    cardsList.appendChild(
      createSlide(createBankCardEL(el.type, String(el.id))),
    );
  });

  cardsList.appendChild(createSlide(createBankCardEL("empty", "empty")));
}
