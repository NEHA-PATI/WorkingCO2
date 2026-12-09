export const isSuccessfulResponse = (response) =>
  response?.success === true ||
  String(response?.status || "").toLowerCase() === "success" ||
  String(response?.data?.status || "").toLowerCase() === "success";
