import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useStore } from "./store";

function Home() {
  const { users, fetchUsers } = useStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      {users.map((user) => (
        <Link
          key={user.id}
          to={`/deteil/${user.id}`}
          state={user}
          style={{ display: "block", marginBottom: 12 }}
        >
          <h1>{user.username}</h1>
        </Link>
      ))}
    </div>
  );
}

export default Home;