import type { JsonUser } from "../../types/jsonUser";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FaRegUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

interface UserRowProps {
  user: JsonUser;
}

const UserRow = ({ user }: UserRowProps) => {
  return (
    <Card className="w-full h-32 shadow-md hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="text-sm font-semibold flex items-center gap-1">
          <FaRegUser className="text-gray-500" /> {user.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col justify-center gap-2 text-gray-700 text-xs">
        <div className="flex items-center gap-1">
          <MdEmail className="text-gray-500" />
          <span>Email: {user.email}</span>
        </div>

        <div className="flex items-center gap-1">
          <FaPhoneAlt className="text-gray-500" />
          <span>Phone: {user.phone}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserRow;
