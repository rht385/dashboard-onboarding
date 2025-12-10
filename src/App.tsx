import { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useAppSelector } from "./hooks";
import OnboardingLayout from "./components/Onboarding/OnboardingLayout";
import Login from "./components/Login";
import Home from "./components/Home";

function App() {
  const auth = useAppSelector((s) => s.auth);
  const onboarding = useAppSelector((s) => s.onboarding);
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isAuthenticated && onboarding.completed) navigate("/home");
    else navigate("/login");
  }, [auth.isAuthenticated, onboarding.completed]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/onboarding/*" element={<OnboardingLayout />} />
      <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App;
