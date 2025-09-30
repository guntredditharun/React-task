import { useParams } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const UserDetails = () => {
  const { id } = useParams();
  const { users } = useContext(UserContext);
  const user = users.find(u => u.id.toString() === id);

  if (!user) return <p>User not found</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Company: {user.company?.name}</p>
      {user.address && (
        <>
          <p>Address: {user.address.street}, {user.address.city}</p>
          <p>Geo: {user.address.geo?.lat}, {user.address.geo?.lng}</p>
        </>
      )}
    </div>
  );
};

export default UserDetails;