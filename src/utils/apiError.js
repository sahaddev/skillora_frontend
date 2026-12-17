// Turns any axios error into a message a user can act on.
export function getErrorMessage(error, fallback = "Something went wrong") {
  if (error?.response) {
    const { status, data } = error.response;
    const serverMessage = typeof data === "string" ? data : data?.message;
    if (serverMessage && status < 500) return serverMessage;
    if (status === 401 || status === 403) return "Please log in again.";
    if (status === 404) return "We couldn't find what you were looking for.";
    if (status >= 500) return "The server had a problem. Please try again shortly.";
    return serverMessage || fallback;
  }
  if (error?.code === "ECONNABORTED") return "The request timed out. Please try again.";
  if (error?.request) return "Can't reach the server. Check your connection and try again.";
  return fallback;
}

export const isAuthError = (error) =>
  error?.response?.status === 401 || error?.response?.status === 403;
