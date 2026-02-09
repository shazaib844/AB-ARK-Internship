import React from "react";

interface ErrorBoxProps {
  message: string;
}

const ErrorBox: React.FC<ErrorBoxProps> = ({ message }) => {
  return (
    <div className="my-4 p-3 bg-red-100 text-red-700 rounded">
      {message}
    </div>
  );
};

export default ErrorBox;
