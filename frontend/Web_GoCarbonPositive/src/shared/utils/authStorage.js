export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("authUser");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const getStoredUserId = () => {
  const user = getStoredUser();
  return user?.u_id || user?.user_id || user?.uid || null;
};
