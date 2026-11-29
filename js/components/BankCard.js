import { getUser } from "../actions.js";
class BankCard extends HTMLElement {
    balance = 0;
    cardNumber = "";
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }
    get type() {
        return this.getAttribute("type") ?? "empty";
    }
    get idCard() {
        return this.getAttribute("id") ?? "";
    }
    connectedCallback() {
        if (this.type !== "empty") {
            const data = getUser()?.cards?.find((card) => String(card.id) === this.idCard);
            this.balance = data?.balance ?? 0;
            this.cardNumber = data?.cardNumber ?? "";
        }
        this.render();
    }
    render() {
        const styleLink = `<link rel="stylesheet" href="/styles/bank-card.css" />`;
        if (this.type !== "empty") {
            this.shadowRoot.innerHTML = `
        ${styleLink}
        <div class="bank-card" id="${this.type}">
          <img src="/imgs/social-media.png" alt="MasterCard bank" class="bank-card_icon" />
          <p class="bank-card_balance">${this.balance} ₴</p>

          <div class="bank-card_basic-info">
            <p class="bank-card_data">UA-388</p>
            <p class="bank-card_data">${this.cardNumber}</p>
          </div>
        </div>
      `;
        }
        else {
            this.shadowRoot.innerHTML = `
        ${styleLink}
        <div class="bank-card" id="empty">
          <a href="/pages/creating-card.html" class="bank-card_add-new-card">+</a>
        </div>
      `;
        }
    }
}
customElements.define("bank-card", BankCard);
//# sourceMappingURL=BankCard.js.map