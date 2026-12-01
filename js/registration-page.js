import { getUser } from "./actions.js";
import { usersList } from "./usersList.js";
const completionBlock = document.querySelector(".start-block_completion-creation");
const wrapperForm = document.querySelector(".main_form-wrapper");
const form = wrapperForm.querySelector(".form-wrapper_registr-user");
const savedList = localStorage.getItem("usersList");
if (savedList !== null) {
    usersList.splice(0, usersList.length, ...JSON.parse(savedList));
}
const user = getUser();
if (user !== null && user !== undefined) {
    if (!usersList.some((u) => u.id === user.id))
        usersList.push(user);
    localStorage.setItem("usersList", JSON.stringify(usersList));
    window.navigation.navigate("/pages/dashboard.html");
}
const handleRegistration = (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const newUser = {
        id: crypto.randomUUID(),
        ...Object.fromEntries(formData.entries()),
    };
    usersList.push(newUser);
    localStorage.setItem("usersList", JSON.stringify(usersList));
    localStorage.setItem("user", JSON.stringify(newUser));
    wrapperForm.classList.add("hidden");
    completionBlock.classList.remove("hidden");
};
form.addEventListener("submit", handleRegistration);
//# sourceMappingURL=registration-page.js.map