import { Routes, Route } from "react-router-dom";
import { Login } from "./pages/Login";
import { CreateAccount } from "./pages/CreateAccount";
import { SetupProfile } from "./pages/SetupProfile";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/createAccount" element={<CreateAccount />} />
      <Route path="/setupProfile" element={<SetupProfile />} />
    </Routes>
  );
}

export default App;
