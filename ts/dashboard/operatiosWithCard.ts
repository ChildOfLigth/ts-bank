import { createTransactionInfo, getUser } from "../actions.js";
import "../components/ModalAction.js";
import { BankCard, TypeOperations, User } from "../types.js";
import { usersList } from "../usersList.js";

type ReturnedRes = "successfully" | "rejected";

function toppingUpPersonalCard(cardNumber: string, sum: number): ReturnedRes {
  const user = getUser();
  if (user === null) return "rejected";

  const currentCard = user.cards?.find(
    (card) => card.cardNumber === cardNumber,
  );
  if (!currentCard || isNaN(sum) || sum <= 0) return "rejected";

  currentCard.balance += sum;
  localStorage.setItem("user", JSON.stringify(user));
  createTransactionInfo(currentCard.id, "topUpBalance", sum);

  return "successfully";
}

function transferMoney(
  senderNum: string,
  recipientNum: string,
  sum: number,
): ReturnedRes {
  const user = getUser();
  const recipientUser = usersList.find((user) => {
    if (user !== null && user.cards !== undefined)
      return user.cards.find((card) => card.cardNumber == recipientNum);
  });

  const checkUser = (
    user: User | undefined | null,
  ): user is User & { cards: BankCard[] } => {
    if (user !== undefined && user !== null && user.cards !== undefined)
      return true;
    return false;
  };

  if (checkUser(user)) {
    const userCard = user.cards.find((card) => card.cardNumber === senderNum);

    if (userCard === undefined) return "rejected";
    const balanceCheck = userCard.balance - sum;

    if (0 > balanceCheck) return "rejected";

    userCard.balance -= sum;
    localStorage.setItem("user", JSON.stringify(user));
    createTransactionInfo(userCard.id, "transferringMoney", sum, false);

    if (checkUser(recipientUser)) {
      const recipientCard = recipientUser.cards.find(
        (card) => card.cardNumber === recipientNum,
      );
      if (recipientCard === undefined) return "rejected";
      recipientCard.balance += sum;
      createTransactionInfo(recipientCard.id, "transferringMoney", sum, true);
    }

    return "successfully";
  }
  return "rejected";
}

function openModal(type: TypeOperations) {
  const modal = document.createElement("modal-window");
  modal.setAttribute("type", type);

  modal.addEventListener("modal-submit", (e) => {
    const { type, amount, cardNumber, ...data } = (e as CustomEvent).detail;

    switch (type) {
      case "topUpBalance":
        const res = toppingUpPersonalCard(cardNumber, Number(amount));
        (modal as any).showSuccessMessage(res);

        break;

      case "transferringMoney":
        {
          const { numberCard, enteredCardNumber, recipient } = data;

          if (enteredCardNumber.length > 0) {
            const res = transferMoney(
              enteredCardNumber,
              recipient,
              Number(amount),
            );
            (modal as any).showSuccessMessage(res);
          }

          if (numberCard !== undefined && enteredCardNumber.length === 0) {
            const res = transferMoney(numberCard, recipient, Number(amount));
            (modal as any).showSuccessMessage(res);
          }
        }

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