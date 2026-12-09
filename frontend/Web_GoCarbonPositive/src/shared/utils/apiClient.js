import axios from "axios";
import { fireToast } from "./toastService";
import { ENV } from "@config/env";

const isDevelopment = import.meta.env.DEV;

export const getApiErrorMessage = (error, fallback = "Request failed") =>
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  error?.response?.data?.data?.error ||
  error?.message ||
  fallback;

const apiV1Base = (value) => {
  const base = String(value || "").replace(/\/+$/, "");
  const normalized = base.replace(/(?:\/api\/v1)+$/, "");
  return `${normalized}/api/v1`;
};

// Get base URLs from environment or use defaults
const API_CONFIG = {
  // Asset Service (port 5000)
  ASSET_API:
    apiV1Base(import.meta.env.VITE_ASSET_API || ENV.ASSET_SERVICE_URL),

  BLUE_CARBON_API:
    `${import.meta.env.VITE_BLUE_CARBON_SERVICE_URL || (import.meta.env.PROD ? "" : "http://localhost:5000")}/api/v1`,

  // Auth Service (port 5002)
  AUTH_API: apiV1Base(ENV.AUTH_SERVICE_URL),

  // Notification Service (port 5001)
  NOTIFICATION_API: apiV1Base(ENV.NOTIFICATION_SERVICE_URL),


  // Contact Service (port 5005)
  CONTACT_API: `${String(ENV.CONTACT_SERVICE_URL || "").replace(/\/+$/, "")}/api`,

  // Carbon Footprint Service (port 5003 for example)
  CFC_API:
    import.meta.env.VITE_CFC_API ||
    `${import.meta.env.VITE_CFC_SERVICE_URL || (import.meta.env.PROD ? "" : "http://localhost:8004")}/api`,

  ORG_API:
    ENV.ORG_SERVICE_URL,
};

/**
 * Create API client with common configuration
 */
export const createApiClient = (baseURL, serviceName = "API") => {
  const client = axios.create({
    baseURL,
    timeout: 15000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request Interceptor - Add JWT Token
  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("authToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      config.headers["X-Request-ID"] ||= crypto.randomUUID();
      if (isDevelopment) console.debug(
        `📤 [${serviceName}] ${config.method.toUpperCase()} ${config.url}`,
      );
      return config;
    },
    (error) => {
      console.error(`❌ [${serviceName}] Request error:`, error);
      return Promise.reject(error);
    },
  );

  // Response Interceptor - Handle Errors
  client.interceptors.response.use(
    (response) => {
      if (isDevelopment) console.debug(
        `✅ [${serviceName}] Response:`,
        response.status,
        response.statusText,
      );
      return response;
    },
    (error) => {
      const config = error.config;
      const method = config?.method?.toUpperCase();
      const retryableMethod = ["GET", "HEAD", "OPTIONS"].includes(method);
      const retryableStatus =
        !error.response || error.response.status === 408 ||
        error.response.status === 429 || error.response.status >= 500;

      if (config && retryableMethod && retryableStatus) {
        config._retryCount = config._retryCount || 0;
        if (config._retryCount < 2) {
          config._retryCount += 1;
          const delay = 300 * 2 ** (config._retryCount - 1);
          return new Promise((resolve, reject) => {
            let retryTimer;
            const abortHandler = () => {
              window.clearTimeout(retryTimer);
              reject(new axios.CanceledError("Request aborted"));
            };

            if (config.signal?.aborted) {
              abortHandler();
              return;
            }

            config.signal?.addEventListener("abort", abortHandler, { once: true });
            retryTimer = window.setTimeout(() => {
              config.signal?.removeEventListener("abort", abortHandler);
              resolve(client(config));
            }, delay);
          });
        }
      }

      if (axios.isCancel(error)) {
        return Promise.reject(error);
      }

      console.error(
        `❌ [${serviceName}] Response error:`,
        error.response?.status,
        error.message,
      );

      // Handle 401 Unauthorized
      if (error.response?.status === 401) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("authUser");
        window.dispatchEvent(new Event("auth:logout"));
        // Let ProtectedRoute handle redirect - don't force navigation here
        return Promise.reject(
          new Error("Session expired. Please login again."),
        );
      }

      // Handle 403 Forbidden
      if (error.response?.status === 403) {
        return Promise.reject(
          new Error("You do not have permission to access this resource."),
        );
      }

      // Handle 404 Not Found
      if (error.response?.status === 404) {
        return Promise.reject(
          new Error(`Endpoint not found: ${error.config?.url}`),
        );
      }

      // Handle 500 Server Error
      if (error.response?.status === 500) {
        return Promise.reject(
          new Error(
            error.response?.data?.message ||
              error.response?.data?.data?.error ||
              "Server error. Please try again later.",
          ),
        );
      }

      // Handle network error
      if (!error.response) {
        return Promise.reject(
          new Error(
            "Network error. Please check your connection and server status.",
          ),
        );
      }

      fireToast("API.SERVER", "error");

      return Promise.reject(error);
    },
  );

  return client;
};

// Export individual clients for different services
export const assetApiClient = createApiClient(
  API_CONFIG.ASSET_API,
  "Asset Service",
);
export const blueCarbonApiClient = createApiClient(
  API_CONFIG.BLUE_CARBON_API,
  "Blue Carbon Asset Service",
);
export const authApiClient = createApiClient(
  API_CONFIG.AUTH_API,
  "Auth Service",
);
export const adminApiClient = createApiClient(
  ENV.ADMIN_API_URL,
  "Admin Service",
);
export const notificationApiClient = createApiClient(
  API_CONFIG.NOTIFICATION_API,
  "Notification Service",
);

// Career Service (port 5006)
export const careerApiClient = createApiClient(
  ENV.CAREER_SERVICE_URL,
  "Career Service",
);

// Blog Service (port 4000)
export const blogApiClient = createApiClient(
  ENV.BLOG_API_URL,
  "Blog Service",
);

export const carbonApiClient = createApiClient(
  API_CONFIG.CFC_API,
  "Carbon Footprint Service",
);
export const contactApiClient = createApiClient(
  API_CONFIG.CONTACT_API ,
  "Contact Service",
);

export const ticketApiClient = createApiClient(
  `${String(ENV.TICKET_SERVICE_URL || "").replace(/\/+$/, "")}/api/tickets`,
  "Ticket Service",
);

export const orgApiClient = createApiClient(
  API_CONFIG.ORG_API,
  "Organization Service",
);
export const profileApiClient = createApiClient(
  ENV.PROFILE_API_URL,
  "Profile Service",
);
export const demoApiClient = createApiClient(
  ENV.DEMO_API_URL,
  "Demo Service",
);
export const walletApiClient = createApiClient(
  import.meta.env.VITE_WALLET_API || (import.meta.env.PROD ? "/wallet" : "http://localhost:5050/wallet"),
  "Wallet Service",
);
// Default export
export default assetApiClient;

// Export config for reference
export { API_CONFIG };

export const calculateCarbonFootprint = async (payload) => {
  const response = await carbonApiClient.post('/v1/calculate', payload);
  return response.data;
};

export const fetchAirportCodes = async (search = "", limit = 300) => {
  const response = await carbonApiClient.get('/v1/airports', {
    params: { q: search, limit },
  });
  return response.data?.data || [];
};

export const fetchTickets = async () => {
  const response = await ticketApiClient.get("/");
  return response.data.data;
};

export const fetchTicketById = async (ticketId) => {
  const response = await ticketApiClient.get(`/${ticketId}`);
  return response.data.data;
};

export const createTicket = async (payload) => {
  const response = await ticketApiClient.post("/", payload);
  return response.data;
};

export const updateTicket = async (ticketId, payload) => {
  const response = await ticketApiClient.put(
    `/${ticketId}`,
    payload
  );
  return response.data;
};

export const deleteTicket = async (ticketId) => {
  const response = await ticketApiClient.delete(`/${ticketId}`);
  return response.data;
};

// Send OTP
export const sendOrgOtp = async (email) => {
  const response = await orgApiClient.post(
    "/api/org-email-otp/send",
    { email }
  );
  return response.data;
};

// Verify OTP
export const verifyOrgOtp = async (email, otp) => {
  const response = await orgApiClient.post(
    "/api/org-email-otp/verify",
    { email, otp }
  );
  return response.data;
};

// Submit Organization Request
export const submitOrgRequest = async (payload) => {
  const response = await orgApiClient.post(
    "/api/org-requests",
    payload
  );
  return response.data;
};


