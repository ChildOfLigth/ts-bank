type User = {
  id: number | string;
  name: string;
  surname: string;
  email: string;
  password: string | number;
  cards?: Array<BankCard>;
};

type TypeCard = "standart" | "credit";

type TypeOperations = "topUpBalance" | "transferringMoney" | "topUpAnotherPersonalCard";

type TransacHistoryObj = {
  idOperation: string,
  leadTime: Date;
  descriptionText: string;
  sum: string;
};

type BankCard = {
  id: string;
  type: TypeCard;
  cardNumber: string;
  pincode: string;
  balance: number;
  holder: string;
  creditLimit?: 15000;
  transactionHistory?: Array<TransacHistoryObj>;
};

export { User, BankCard, TypeCard, TransacHistoryObj, TypeOperations };
