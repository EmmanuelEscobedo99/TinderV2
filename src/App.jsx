import { Routes, Route } from "react-router-dom";
import { Login } from "./pages/Login";
import { CreateAccount } from "./pages/CreateAccount";
import { SetupProfile } from "./pages/SetupProfile";
import { Home } from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/createAccount" element={<CreateAccount />} />
      <Route path="/setupProfile" element={<SetupProfile />} />
      <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App;
