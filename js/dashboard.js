import { getCurrentUser, logoutUser } from "./api.js";

const userInfo = document.getElementById("userInfo");

async function loadUser() {
  userInfo.textContent = "Loading...";
  const res = await getCurrentUser();

  if (!res.success) {
    window.location.href = "index.html";
    return;
  }

  userInfo.textContent = JSON.stringify(res.data, null, 2);
}

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await logoutUser();
  window.location.href = "index.html";
});

loadUser();
