import { useRouteError, isRouteErrorResponse } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  let message = "Unknown error";
  if (isRouteErrorResponse(error)) {
    message = error.statusText || error.data || `${error.status}`;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div id="error-page" className="flex flex-col justify-center">
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{message}</i>
      </p>
    </div>
  );
}
