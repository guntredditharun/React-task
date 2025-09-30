import { useEffect, useContext, useState } from "react";
import axios from "axios";
import { UserContext } from "../context/UserContext";
import UserCard from "../components/UserCard";
import UserForm from "../components/UserForm";

const Dashboard = () => {
  const { users, setUsers } = useContext(UserContext);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, [setUsers]);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          <i className="bi bi-people-fill text-primary me-2"></i>
          User Dashboard
        </h1>
        <p className="text-muted">Manage users, search, and add new members</p>
      </div>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="row align-items-center g-3">
            <div className="col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search text-secondary"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search by name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-4 text-md-end">
              <button
                className="btn btn-primary shadow-sm d-flex align-items-center justify-content-center w-100"
                onClick={() => setShowModal(true)}
              >
                <i className="bi bi-person-plus-fill me-2"></i> Add User
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body">
          <div className="row">
            {filteredUsers.map((user) => (
              <div key={user.id} className="col-md-3 mb-4">
                <UserCard user={user} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          role="dialog"
          style={{ background: "rgba(0,0,0,0.6)" }}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            role="document"
          >
            <div className="modal-content shadow-lg border-0 rounded-3">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">
                  <i className="bi bi-person-plus-fill me-2"></i> Add New User
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body p-4">
                <UserForm closeModal={() => setShowModal(false)} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
