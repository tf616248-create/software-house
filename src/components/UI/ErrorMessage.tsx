import React from "react";

interface ErrorMessageProps {
    message: string;
    }

const ErrorMessage = ( {message}:ErrorMessageProps) => {
  return (
    <div style={{ color: 'red', marginTop: '10px' }}>
      {message}
    </div>
  );
};
export default ErrorMessage;