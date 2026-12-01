import { getUser } from "../actions.js";
import { usersList } from "../usersList.js";
const savedList = localStorage.getItem("usersList");
if (savedList !== null) {
    usersList.splice(0, usersList.length, ...JSON.parse(savedList));
}
const user = getUser();
if (user !== null && user !== undefined) {
    if (!usersList.some((u) => u.id === user.id))
        usersList.push(user);
}
localStorage.setItem("usersList", JSON.stringify(usersList));
//# sourceMappingURL=loadingUser.js.map