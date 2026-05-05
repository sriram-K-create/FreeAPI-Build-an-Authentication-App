export const BASE_URL = "https://api.freeapi.app/api/v1/users";

export async function registerUser(data) {
  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include"
  });
  return res.json();
}

export async function loginUser(data) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include"
  });
  return res.json();
}

export async function logoutUser() {
  const res = await fetch(`${BASE_URL}/logout`, {
    method: "POST",
    credentials: "include"
  });
  return res.json();
}

export async function getCurrentUser() {
  const res = await fetch(`${BASE_URL}/current-user`, {
    method: "GET",
    credentials: "include"
  });
  return res.json();
}
