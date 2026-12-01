import { getUser } from "./actions.js";
import { User } from "./types";
import { usersList } from "./usersList.js";

const completionBlock = document.querySelector(
  ".start-block_completion-creation",
) as HTMLElement;

const wrapperForm = document.querySelector(".main_form-wrapper") as HTMLElement;
const form = wrapperForm.querySelector(
  ".form-wrapper_registr-user",
) as HTMLFormElement;

const savedList = localStorage.getItem("usersList");
if (savedList !== null) {
  usersList.splice(0, usersList.length, ...JSON.parse(savedList));
}

const user = getUser();

if (user !== null && user !== undefined) {
  if (!usersList.some((u) => u.id === user.id)) usersList.push(user);
  localStorage.setItem("usersList", JSON.stringify(usersList));
  window.navigation.navigate("/pages/dashboard.html");
}

const handleRegistration = (e: Event) => {
  e.preventDefault();

  const formData = new FormData(form);
  const newUser = {
    id: crypto.randomUUID(),
    ...Object.fromEntries(formData.entries()),
  } as User;

  usersList.push(newUser);
  localStorage.setItem("usersList", JSON.stringify(usersList));
  localStorage.setItem("user", JSON.stringify(newUser));
  wrapperForm.classList.add("hidden");
  completionBlock.classList.remove("hidden");
};

form.addEventListener("submit", handleRegistration);
