import { getUser } from "../actions.js";
class ModalAction extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }
    get type() {
        return this.getAttribute("type") ?? "disabled";
    }
    get userCards() {
        return getUser()?.cards ?? [];
    }
    connectedCallback() {
        this.render();
        this.addListeners();
    }
    creatingCardList(list) {
        const hasCards = list.length > 0;
        const cardsList = hasCards
            ? `
              <div class="form_field">
                <span class="field_label">Обрати картку</span>
                <ul class="form_user-cards">
                  ${list
                .map((card, i) => `
                        <li class="user-cards_item">
                          <label class="item_label">
                            <input
                              class="item_radio"
                              type="radio"
                              name="numberCard"
                              value="${card.cardNumber}"
                              ${i === 0 ? "checked" : ""}
                              ${hasCards ? "required" : ""}
                            />
                            <div class="item_card" data-type="${card.type}">
                              <p class="card_number">${card.cardNumber}</p>
                            </div>
                          </label>
                        </li>`)
                .join("")}
                </ul>
              </div>`
            : "";
        return cardsList;
    }
    showSuccessMessage(res) {
        const content = this.shadowRoot.querySelector(".modal-window_content");
        if (!content)
            return;
        const isSuccess = res === "successfully";
        content.innerHTML = `
    <div class="content_result" data-status="${res}">
      <div class="result_icon">${isSuccess ? "✓" : "!"}</div>
      <h2 class="result_title">
        ${isSuccess ? "Операція виконана успішно" : "Операцію не виконано"}
      </h2>
      <p class="result_description">
        ${isSuccess
            ? "Кошти успішно зараховано. Натисніть кнопку, щоб повернутися."
            : "Не вдалося виконати операцію. Будь ласка, повторіть запит пізніше."}
      </p>
      <button class="result_btn" type="button">
        ${isSuccess ? "Повернутися" : "Продовжити"}
      </button>
    </div>
  `;
        content.querySelector(".result_btn")?.addEventListener("click", () => {
            if (isSuccess) {
                location.reload();
            }
            else {
                this.remove();
            }
        });
    }
    render() {
        const styleLink = `<link rel="stylesheet" href="/styles/modal-window.css" />`;
        let title = "";
        let fields = "";
        let buttonText = "";
        switch (this.type) {
            case "topUpBalance": {
                title = "Поповнення рахунку";
                buttonText = "Поповнити";
                fields = `
          <div class="form_field">
            <label class="field_label" for="cardNumber">Номер картки</label>
            <input
              class="field_input"
              id="cardNumber"
              name="cardNumber"
              type="text"
              inputmode="numeric"
              maxlength="19"
              placeholder="0000 0000 0000 0000"
              autocomplete="off"
              required
            />
          </div>

          <div class="form_field">
            <label class="field_label" for="amount">Сума поповнення</label>
            <input
              class="field_input"
              id="amount"
              name="amount"
              type="number"
              min="1"
              step="0.01"
              placeholder="0.00"
              required
            />
          </div>
        `;
                break;
            }
            case "transferringMoney": {
                title = "Переказ коштів";
                buttonText = "Надіслати";
                fields = `
          ${this.creatingCardList(this.userCards)}

          <div class="form_field">
            <label class="field_label" for="numberUserCard">
              ${this.userCards.length > 0 ? "Або введіть номер картки" : "Номер вашої картки"}
            </label>
            <input
              class="field_input"
              id="enteredCardNumber"
              name="enteredCardNumber"
              type="text"
              inputmode="numeric"
              maxlength="19"
              placeholder="0000 0000 0000 0000"
              autocomplete="off"
            />
          </div>

          <div class="form_field">
            <label class="field_label" for="recipient">Номер картки отримувача</label>
            <input
              class="field_input"
              id="recipient"
              name="recipient"
              type="text"
              inputmode="numeric"
              maxlength="19"
              placeholder="0000 0000 0000 0000"
              autocomplete="off"
              required
            />
          </div>

          <div class="form_field">
            <label class="field_label" for="amount">Сума переказу</label>
            <input
              class="field_input"
              id="amount"
              name="amount"
              type="number"
              min="1"
              step="0.01"
              placeholder="0.00"
              required
            />
          </div>
        `;
                break;
            }
            default:
                this.shadowRoot.innerHTML = "";
                return;
        }
        this.shadowRoot.innerHTML = `
      ${styleLink}
      <div class="modal-window">
        <div class="modal-window_content">
          <div class="content_header">
            <h2 class="header_title">${title}</h2>
            <button class="header_close-btn" type="button" aria-label="Закрити">×</button>
          </div>

          <form class="content_form">
            ${fields}
            <button class="form_submit-btn" type="submit">${buttonText}</button>
          </form>
        </div>
      </div>
    `;
    }
    addListeners() {
        const root = this.shadowRoot;
        const overlay = root.querySelector(".modal-window");
        const closeBtn = root.querySelector(".header_close-btn");
        const form = root.querySelector(".content_form");
        closeBtn?.addEventListener("click", () => this.remove());
        overlay?.addEventListener("click", (e) => {
            if (e.target === overlay)
                this.remove();
        });
        const cardRadios = root.querySelectorAll('input[name="numberCard"]');
        const numberInput = root.querySelector("#enteredCardNumber");
        if (numberInput && cardRadios.length > 0) {
            numberInput.addEventListener("focus", () => {
                cardRadios.forEach((r) => {
                    r.checked = false;
                    r.required = false;
                });
            });
            cardRadios.forEach((radio) => {
                radio.addEventListener("change", () => {
                    numberInput.value = "";
                });
            });
        }
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(form));
            this.dispatchEvent(new CustomEvent("modal-submit", {
                detail: { type: this.type, ...data },
                bubbles: true,
                composed: true,
            }));
        });
    }
}
customElements.define("modal-window", ModalAction);
//# sourceMappingURL=ModalAction.js.map