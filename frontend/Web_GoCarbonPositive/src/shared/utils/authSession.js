let currentSession = {
  user: null,
  token: null,
};

export const setAuthSession = (session) => {
  currentSession = {
    user: session?.user || null,
    token: session?.token || null,
  };
};

export const clearAuthSession = () => {
  currentSession = { user: null, token: null };
};

export const getAuthSession = () => currentSession;
