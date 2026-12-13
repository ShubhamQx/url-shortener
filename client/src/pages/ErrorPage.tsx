import { Link } from "react-router";

interface ErrorPageProps {
  title?: string;
  message?: string;
}
const ErrorPage = ({
  title = "Something went wrong",
  message = "Please try again later"
}: ErrorPageProps) => {
  return (
    <div className="w-full min-h-screen bg-background text-text-muted flex flex-col items-center justify-center gap-6">
      <div className="flex flex-col  justify-center items-center gap-2">
        <span className="text-error text-3xl font-bold">{title}</span>{" "}
        <p className="text-base font-medium">{message}</p>
      </div>
      <Link
        to="/"
        replace
        className="text-sm font-normal cursor-pointer underline"
      >
        Go back to home
      </Link>
    </div>
  );
};

export default ErrorPage;
