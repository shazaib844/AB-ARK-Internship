import type { JsonUser } from "../../types/jsonUser";
import UserRow from "./UserRow";

interface UserListProps {
  users: JsonUser[];
}

const UserList = ({ users }: UserListProps) => {
  if (users.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-10">
        No users found.
      </p>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {users.map((user) => (
        <UserRow key={user.id} user={user} />
      ))}
    </div>
  );
};

export default UserList;
