import { createTransactionInfo, getUser } from "../actions.js";
import "../components/ModalAction.js";
import { BankCard, TypeOperations, User } from "../types.js";
import { usersList } from "../usersList.js";
//565600511486
//564166503530
function toppingUpPersonalCard(cardNumber: string, sum: number) {
  const user = getUser();
  if (user === null) return;

  const currentCard = user.cards?.find(
    (card) => card.cardNumber === cardNumber,
  );
  if (!currentCard || isNaN(sum) || sum <= 0) return;

  currentCard.balance += sum;
  localStorage.setItem("user", JSON.stringify(user));

  createTransactionInfo(currentCard.id, "topUpBalance", String(sum));

  window.location.reload();
}

function transferMoney(senderNum: string, recipientNum: string, sum: number) {
  const user = getUser();
  const recipientUser = usersList.find((user) => {
    if (user !== null && user.cards !== undefined)
      return user.cards.find((card) => card.cardNumber == recipientNum);
  });

  const checkUser = (user: User | undefined | null): user is User & {cards: BankCard[]} => {
    if(user !== undefined && user !== null && user.cards !== undefined) return true;
    return false;
  };

  if(checkUser(recipientUser)) {
    const recipientCard = recipientUser.cards.find((card) => card.cardNumber === recipientNum);
    
    if(recipientCard !== undefined) recipientCard.balance += sum;
  };

  if(checkUser(user)) {
    const userCard = user.cards.find((card) => card.cardNumber === senderNum);
    
    if(userCard !== undefined) userCard.balance -= sum;
    console.log(userCard);
  };
};

function openModal(type: TypeOperations) {
  const modal = document.createElement("modal-window");
  modal.setAttribute("type", type);

  modal.addEventListener("modal-submit", (e) => {
    const { type, amount, cardNumber, ...data } = (e as CustomEvent).detail;

    switch (type) {
      case "topUpBalance":
        toppingUpPersonalCard(cardNumber, Number(amount));
        break;

      case "transferringMoney":
        {
          const { numberCard, enteredCardNumber, recipient } = data;
          console.log(numberCard, enteredCardNumber);

          if (enteredCardNumber.length > 0) {
            transferMoney(enteredCardNumber, recipient, amount);
          };

          if (numberCard !== undefined && enteredCardNumber.length === 0) {
            transferMoney(numberCard, recipient, amount);
          };
        };

        break;
    }
  });

  document.body.appendChild(modal);
}

document.querySelector("#account-top-up")?.addEventListener("click", () => {
  openModal("topUpBalance");
});
document
  .querySelector("#transferring-money")
  ?.addEventListener("click", () => openModal("transferringMoney"));
document
  .querySelector("#transfer-between-own-cards")
  ?.addEventListener("click", () => openModal("topUpAnotherPersonalCard"));
