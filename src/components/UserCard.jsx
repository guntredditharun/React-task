import { Link } from "react-router-dom";

const UserCard = ({ user }) => (
  <div className="card shadow-sm border-0 text-center p-4 h-100">
    <div
      className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle bg-primary text-white fw-bold shadow"
      style={{ width: "80px", height: "80px", fontSize: "1.5rem" }}
    >
      {user.name?.charAt(0).toUpperCase()}
    </div>

    <h5 className="card-title mb-1">{user.name}</h5>
    <p className="text-muted small mb-1">{user.email}</p>
    <p className="text-muted small mb-1">{user.phone}</p>

    {user.company?.name && (
      <p className="fst-italic text-secondary small mb-3">
        {user.company.name}
      </p>
    )}

    <Link to={`/user/${user.id}`} className="btn btn-outline-primary btn-sm">
      View Details
    </Link>
  </div>
);

export default UserCard;
