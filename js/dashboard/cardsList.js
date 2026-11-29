import { getUser } from "../actions.js";
import "../components/BankCard.js";
const cardsList = document.querySelector(".top-part_cards-list .swiper-wrapper");
const user = getUser();
if (user === null) {
    window.navigation.navigate("/");
}
function createBankCardEL(type, idCard) {
    const cardEl = document.createElement("bank-card");
    cardEl.setAttribute("type", type);
    cardEl.setAttribute("id", idCard);
    return cardEl;
}
function createSlide(card) {
    const liEl = document.createElement("li");
    liEl.classList.add("swiper-slide");
    liEl.appendChild(card);
    return liEl;
}
if (user !== null && user !== undefined) {
    const usersCards = user.cards ?? [];
    usersCards.forEach((el) => {
        cardsList.appendChild(createSlide(createBankCardEL(el.type, String(el.id))));
    });
    cardsList.appendChild(createSlide(createBankCardEL("empty", "empty")));
}
//# sourceMappingURL=cardsList.js.map