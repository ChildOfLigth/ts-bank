import { getUser } from "../actions";
const cardsList = document.querySelector(".dashboard_cards-list");
const user = getUser();
if (user !== null && user.cards !== undefined) {
    const usersCards = user.cards;
}
;
//# sourceMappingURL=dashboard.js.map