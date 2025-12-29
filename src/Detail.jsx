import { useLocation, useNavigate } from "react-router-dom";

function Detail() {
  const { state: user } = useLocation();
  const navigate = useNavigate();

  if (!user) {
    return <h2>Пользователь не найден</h2>;
  }

  return (
    <div>
      <h1>{user.name.firstname}</h1>
      <h1>{user.username}</h1>
      <h1>{user.email}</h1>
      <h1>{user.phone}</h1>

      <button onClick={() => navigate("/")}>
        Go back
      </button>
    </div>
  );
}

export default Detail;