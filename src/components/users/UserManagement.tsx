import { useState } from "react";
import UserList from "./UserList";
import AddUserModal from "./AddUserModal";
import type { JsonUser } from "../../types/jsonUser";
import userData from "../../data/user.json";

// Assert type for TypeScript
const initialUsers: JsonUser[] = userData as JsonUser[];

const UserManagement = () => {
  const [users, setUsers] = useState<JsonUser[]>(initialUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Filter users dynamically
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.phone.includes(search)
  );

  // Function to add new user
  const addUser = (newUser: JsonUser) => {
    setUsers((prev) => [...prev, newUser]);
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold text-center mb-6">
        User Management
      </h1>

      {/* Search + Add User */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700 transition-colors"
        >
          Add User
        </button>
      </div>

      {/* User List */}
      <UserList users={filteredUsers} />

      {/* Add User Modal */}
      {isModalOpen && (
        <AddUserModal
          isOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          addUser={addUser}
        />
      )}
    </div>
  );
};

export default UserManagement;
