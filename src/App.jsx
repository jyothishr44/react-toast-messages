import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Home from "./components/Home";
import DeleteUser from "./components/DeleteUser";
import GetUserUsingAxios from "./components/GetUserUsingAxios";
import CounterApp from "./components/CounterApp";
import ShowMessage from "./react-toastify/ShowMessage";
import ToastMessages from "./react-toastify/ToastMeggages";

function App() {
  return (
    <>
      <ToastMessages />

      {/* <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router> */}
      {/* <DeleteUser />
       <GetUserUsingAxios />
       <CounterApp /> */}
    </>
  );
}

export default App;
