export const normalizeRole = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

export const isActiveUser = (user) => {
  if (!user) return false;
  if (user.is_active === false || user.active === false) return false;

  const status = String(
    user.status ?? user.account_status ?? user.state ?? "",
  )
    .trim()
    .toLowerCase();

  if (!status) return user.verified !== false;
  return ["active", "verified", "approved", "enabled"].includes(status);
};
