import { createTransactionInfo, getUser } from "../actions.js";
import "../components/ModalAction.js";
const getUsersList = () => JSON.parse(localStorage.getItem("usersList") ?? "[]");
function toppingUpPersonalCard(cardNumber, sum) {
    const user = getUser();
    if (user === null)
        return "rejected";
    const currentCard = user.cards?.find((card) => card.cardNumber === cardNumber);
    if (!currentCard || isNaN(sum) || sum <= 0)
        return "rejected";
    currentCard.balance += sum;
    localStorage.setItem("user", JSON.stringify(user));
    createTransactionInfo(currentCard.id, "topUpBalance", sum);
    return "successfully";
}
function transferMoney(senderNum, recipientNum, sum) {
    const user = getUser();
    const usersList = getUsersList();
    const recipientUser = usersList.find((user) => {
        if (user !== null && user.cards !== undefined)
            return user.cards.find((card) => card.cardNumber == recipientNum);
    });
    const checkUser = (user) => {
        if (user !== undefined && user !== null && user.cards !== undefined)
            return true;
        return false;
    };
    if (checkUser(user)) {
        const userCard = user.cards.find((card) => card.cardNumber === senderNum);
        if (userCard === undefined)
            return "rejected";
        if (senderNum === recipientNum)
            return "rejected";
        if (0 > userCard.balance - sum)
            return "rejected";
        const ownRecipientCard = user.cards.find((card) => card.cardNumber === recipientNum);
        const recipientCard = ownRecipientCard ??
            (checkUser(recipientUser)
                ? recipientUser.cards.find((card) => card.cardNumber === recipientNum)
                : undefined);
        if (recipientCard === undefined)
            return "rejected";
        userCard.balance -= sum;
        recipientCard.balance += sum;
        localStorage.setItem("user", JSON.stringify(user));
        if (ownRecipientCard === undefined) {
            localStorage.setItem("usersList", JSON.stringify(usersList));
        }
        createTransactionInfo(userCard.id, "transferringMoney", sum, false);
        createTransactionInfo(recipientCard.id, "transferringMoney", sum, true);
        return "successfully";
    }
    return "rejected";
}
function openModal(type) {
    const modal = document.createElement("modal-window");
    modal.setAttribute("type", type);
    modal.addEventListener("modal-submit", (e) => {
        const { type, amount, cardNumber, ...data } = e.detail;
        switch (type) {
            case "topUpBalance":
                const res = toppingUpPersonalCard(cardNumber, Number(amount));
                modal.showSuccessMessage(res);
                break;
            case "transferringMoney":
                {
                    const { numberCard, enteredCardNumber, recipient } = data;
                    if (enteredCardNumber.length > 0) {
                        const res = transferMoney(enteredCardNumber, recipient, Number(amount));
                        modal.showSuccessMessage(res);
                    }
                    if (numberCard !== undefined && enteredCardNumber.length === 0) {
                        const res = transferMoney(numberCard, recipient, Number(amount));
                        modal.showSuccessMessage(res);
                    }
                }
                break;
        }
    });
    document.body.appendChild(modal);
}
function navToCreatingCard() {
    const user = getUser();
    if (user !== null) {
        if (user.cards !== undefined && user.cards.length > 0)
            return;
        window.navigation.navigate("/pages/creating-card.html");
    }
}
document.querySelector("#account-top-up")?.addEventListener("click", () => {
    navToCreatingCard();
    openModal("topUpBalance");
});
document.querySelector("#transferring-money")?.addEventListener("click", () => {
    navToCreatingCard();
    openModal("transferringMoney");
});
//# sourceMappingURL=operatiosWithCard.js.map