import { getUser } from "../actions.js";
import { swiper } from "../swiper.js";
import { TransacHistoryObj } from "../types.js";

const user = getUser();
let activeIndex = 0;

function getTransactionHistory(
  activeIndex: number,
): TransacHistoryObj[] | undefined {
  return user?.cards?.[activeIndex]?.transactionHistory;
}

function displayOfTransactionHistory(): void {
  const actionsBlock = document.querySelector(
    ".dashboard_actions",
  ) as HTMLElement;

  actionsBlock.querySelector(".actions_list")?.remove();

  const transactionHistory = getTransactionHistory(activeIndex);
  if (transactionHistory === undefined) return;

  const listActions = document.createElement("ul") as HTMLElement;
  listActions.classList.add("actions_list");

  transactionHistory.forEach((el) => {
    const dateObj = new Date(el.leadTime);
    const dateString = dateObj.toLocaleDateString("ua-UA");
    const timeString = dateObj.toLocaleTimeString("ua-UA", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const liElem = document.createElement("li") as HTMLElement;
    liElem.classList.add("list-item");
    liElem.innerHTML = `
      <div class="list-item_date">
       <time datetime="${el.leadTime}">${dateString}</time>
       <time datetime="${el.leadTime}">${timeString}</time>
      </div>
      <p class="list-item_desc">${el.descriptionText}</p>
      <p class="list-item_sum">${el.sum} ₴</p>
      `;

    listActions.appendChild(liElem);
  });

  actionsBlock.appendChild(listActions);
}

displayOfTransactionHistory();

function changeHistory(): void {
  activeIndex = swiper.activeIndex;
  displayOfTransactionHistory();
}

swiper.on("slideChange", changeHistory);
