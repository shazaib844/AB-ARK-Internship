import { useState } from "react";
import type { User } from "../types/user";
import "tailwindcss";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";


interface UserCardProps {
  user: User;
}

type ActiveField = "name" | "email" | "address" | "phone" | "password";

const UserCard = ({ user }: UserCardProps) => {
  const [active, setActive] = useState<ActiveField>("name");

  const getText = () => {
    switch (active) {
      case "name":
        return `My name is ${user.name.first} ${user.name.last}`;
      case "email":
        return `My email is ${user.email}`;
      case "address":
        return `My address is ${user.location.street.number} ${user.location.street.name}, ${user.location.city}`;
      case "phone":
        return `My phone is ${user.phone}`;
      case "password":
        return `My password is ${user.login.password}`;
      default:
        return "";
    }
  };

  return (
    <Card className="w-[360px] mx-auto shadow-xl hover:scale-105 transition-all">
      {/* Avatar */}
      <CardHeader className="flex justify-center">
        <Avatar className="w-28 h-28">
          <AvatarImage src={user.picture.medium} />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </CardHeader>

      {/* Dynamic Text */}
      <CardContent className="text-center">
        <h2 className="mt-2 text-lg font-semibold min-h-[3rem]">
          {getText()}
        </h2>
      </CardContent>

      {/* Buttons */}
      <CardFooter className="flex flex-wrap gap-2 justify-center">
        {["name", "email", "address", "phone", "password"].map((field) => (
          <Button
            key={field}
            variant="outline"
            onMouseEnter={() => setActive(field as ActiveField)}
          >
            {field.charAt(0).toUpperCase() + field.slice(1)}
          </Button>
        ))}
      </CardFooter>
    </Card>
  )
}

export default UserCard;
