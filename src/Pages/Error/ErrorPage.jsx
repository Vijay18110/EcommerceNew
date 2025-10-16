// src/Pages/ErrorPage.jsx
import { useRouteError, isRouteErrorResponse } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();

  let title = "Unexpected Error";
  let message = "Something went wrong.";

  if (isRouteErrorResponse(error)) {
    // Route errors from loader/action
    if (error.status === 404) {
      title = "Page Not Found";
      message = "Sorry, we couldn't find what you were looking for.";
    } else if (error.status === 500) {
      title = "Server Error";
      message = error.statusText;
    } else {
      title = error.statusText;
      message = error.data || "An error occurred.";
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div style={{ padding: "2rem", textAlign: "center", color: "crimson" }}>
      <h1>{title}</h1>
      <p>{message}</p>
      <small>Status code: {error.status || "N/A"}</small>
    </div>
  );
};

export default ErrorPage;
