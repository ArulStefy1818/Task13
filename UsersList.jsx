import React,{useState,useEffect} from 'react'
import { Link } from "react-router-dom";

export default function UsersList() {
    const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((error) => console.log(error));
  }, []);
  return (
    <div className="user-list">

      <h1>User List</h1>

      {users.map((user) => (
        <div key={user.id} className="user-card">
          <Link to={`/user/${user.id}`}>
            {user.name}
          </Link>
        </div>
      ))}

    </div>
  )
}
