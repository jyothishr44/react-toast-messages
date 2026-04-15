import React from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ToastMessages() {
  const showSuccess = () => {
    toast.success("Login Successful!");
  };

  const showError = () => {
    toast.error("Something went wrong!");
  };

  const showInfo = () => {
    toast.info("This is an info message!");
  };

  const showWarning = () => {
    toast.warning("Warning! Check this out.");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Toast Demo - Jyothish</h2>

      <button onClick={showSuccess}>Login</button>
      <br />
      <br />

      <button onClick={showError}>Error</button>
      <br />
      <br />

      <button onClick={showInfo}>Info</button>
      <br />
      <br />

      <button onClick={showWarning}>Warning</button>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
        hideProgressBar={false}
        newestOnTop={true}
        draggable
        pauseOnHover={true}
        closeOnClick
        limit={4}
      />
    </div>
  );
}
