import { useRef } from "react";
import { useFormStatus } from "react-dom";
import type { JsonUser } from "../../types/jsonUser";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AddUserModalProps {
  isOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addUser: (user: JsonUser) => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Saving..." : "Add User"}
    </Button>
  );
}

const AddUserModal = ({
  isOpen,
  setIsModalOpen,
  addUser,
}: AddUserModalProps) => {
  const formRef = useRef<HTMLFormElement>(null);

  async function action(formData: FormData) {
    const newUser: JsonUser = {
      id: crypto.randomUUID(),
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
    };


    addUser(newUser);

    // Fake API delay to show pending button
    await new Promise((res) => setTimeout(res, 1200));

    formRef.current?.reset();
    setIsModalOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsModalOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add User</DialogTitle>
        </DialogHeader>

        <form ref={formRef} action={action} className="space-y-4 mt-4">
          <div className="space-y-1">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" placeholder="Ali Raza" required />
          </div>

          <div className="space-y-1">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="ali@gmail.com"
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              name="phone"
              placeholder="0301-1234567"
              required
            />
          </div>

          <div className="pt-2 space-y-2">
            <SubmitButton />

            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddUserModal;
