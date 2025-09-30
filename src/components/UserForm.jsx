import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

const UserForm = () => {
  const { users, setUsers } = useContext(UserContext);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: { name: "" },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsers([...users, { ...form, id: Date.now() }]);
    setForm({ name: "", email: "", phone: "", company: { name: "" } });
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
          Add New User
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
            <input
              type="text"
              className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none p-2"
              placeholder="Enter name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
            <input
              type="email"
              className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none p-2"
              placeholder="Enter email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Phone</label>
            <input
              type="text"
              className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none p-2"
              placeholder="Enter phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Company</label>
            <input
              type="text"
              className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none p-2"
              placeholder="Enter company name"
              value={form.company.name}
              onChange={(e) =>
                setForm({ ...form, company: { name: e.target.value } })
              }
            />
          </div>

          <div className="col-span-2 text-center mt-4">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg shadow transition"
            >
              ➕ Add User
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default UserForm;
