import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function NotFoundPage() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/");
    }, 10000);
  }, [navigate]);

  return (
    <div>
      <h1>404 Not Found Page</h1>
      <p>
        This page does not exist. Please return to <Link to="/">Home</Link>{" "}
        page.
      </p>
      <p>You will be redirected to Home Page in 10 seconds.</p>
      <p>
        If you are not redirected, please click{" "}
        <button onClick={() => navigate("/")}>Go to Home Page</button> button.
      </p>
    </div>
  );
}
export default NotFoundPage;
