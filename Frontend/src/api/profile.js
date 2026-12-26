import { api } from "./Client";
export function uploadAvatar(file) {
  const body = new FormData();
  body.append("avatar", file);
  return api("/profile/avatar", { method: "PUT", body });
}
export function deleteAvatar() { return api("/profile/avatar", { method: "DELETE" }); }
