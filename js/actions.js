function getUser() {
    const getLocalData = localStorage.getItem("user");
    return getLocalData !== null ? JSON.parse(getLocalData) : null;
}
;
function creatingRandomCode(lengthCode, max) {
    let code = "";
    for (let i = 0; i < lengthCode; i++) {
        code += Math.floor(Math.random() * max);
    }
    return code;
}
;
function creatingCardNumber() {
    const prefix = "56";
    const lengthNumber = 10;
    let createdNumber = prefix;
    createdNumber += creatingRandomCode(lengthNumber, 9);
    return createdNumber;
}
function creatingCard(type, pincode) {
    const user = getUser();
    if (user === null)
        throw new Error("User does not exist");
    let newCard;
    switch (type) {
        case "standart": {
            newCard = {
                id: creatingRandomCode(5, 9),
                type: "standart",
                cardNumber: creatingCardNumber(),
                pincode: pincode,
                balance: 0,
                holder: `${user.name} ${user.surname}`,
            };
            break;
        }
        case "credit": {
            newCard = {
                id: creatingRandomCode(5, 9),
                type: "credit",
                cardNumber: creatingCardNumber(),
                pincode: pincode,
                balance: 15000,
                holder: `${user.name} ${user.surname}`,
                creditLimit: 15000,
            };
            break;
        }
        default: {
            throw new Error(`Invalid card type: "${type}". Supported types: standart, credit.`);
        }
    }
    const updateUser = {
        ...user,
        cards: [...(user.cards ?? []), newCard],
    };
    localStorage.setItem("user", JSON.stringify(updateUser));
}
function createTransactionInfo(id, type, sum, isIncoming = false) {
    let descOperation;
    let sign;
    switch (type) {
        case "topUpBalance":
            descOperation = "Поповнення особистої картки";
            sign = "+";
            break;
        case "transferringMoney":
            descOperation = "Переказ із картки на карту";
            sign = isIncoming ? "+" : "-";
            break;
        default:
            throw new Error(`Невідомий тип операції: ${type}`);
    }
    const transactionObj = {
        idOperation: creatingRandomCode(3, 9),
        leadTime: new Date(),
        descriptionText: descOperation,
        sum: `${sign}${sum}`,
    };
    const user = getUser();
    const neededCard = user?.cards?.find((card) => card.id == id);
    if (!user || !neededCard)
        return;
    neededCard.transactionHistory = [
        ...(neededCard.transactionHistory ?? []),
        transactionObj,
    ];
    localStorage.setItem("user", JSON.stringify(user));
}
export { getUser, creatingCard, createTransactionInfo };
//# sourceMappingURL=actions.js.map