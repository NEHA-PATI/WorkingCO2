import { ENV } from "@config/env";
import { createApiClient, getApiErrorMessage } from "@shared/utils/apiClient";

const client = createApiClient(ENV.REWARD_API_ROOT, "Reward Service");

const apiClient = async ({
  url,
  method = "GET",
  data = null,
  isFormData = false,
  signal,
}) => {
  try {
    const response = await client.request({
      url,
      method,
      data,
      signal,
      headers: isFormData ? {} : { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error, "Unable to reach server"));
  }
};

export default apiClient;
