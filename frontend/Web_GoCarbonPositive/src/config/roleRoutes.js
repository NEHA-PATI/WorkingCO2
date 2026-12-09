export const getDashboardRoute = (userRole) => {
  switch (String(userRole || "").toLowerCase()) {
    case "admin":
      return "/admin/dashboard";
    case "organization":
      return "/org/dashboard";
    case "user":
      return "/user/dashboard";
    case "field_user":
    case "enumerator":
    case "community_member":
      return "/field/dashboard";
    default:
      return "/";
  }
};
