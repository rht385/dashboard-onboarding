import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useAppSelector } from "../../hooks";
import { Container, Box } from "@mui/material";
import Step1Profile from "./Step1Profile";
import Step2Songs from "./Step2Songs";
import Step3Payment from "./Step3Payment";
import Step4Success from "./Step4Success";
import Home from "../Home";

const OnboardingLayout: React.FC = () => {
  const onboarding = useAppSelector((s: any) => s.onboarding);
  const navigate = useNavigate();

  React.useEffect(() => {
    // Resume to saved step
    const path =
      onboarding.step === 1
        ? "profile"
        : onboarding.step === 2
        ? "add-songs"
        : onboarding.step === 3
        ? "payment"
        : "home";
    navigate(`/onboarding/${path}`);
  }, []);

  return (
    <Container>
      <Box mt={4}>
        <Routes>
          <Route path="/profile" element={<Step1Profile />} />
          <Route path="/add-songs" element={<Step2Songs />} />
          <Route path="/payment" element={<Step3Payment />} />
          <Route path="/success" element={<Step4Success />} />
          <Route path="/home" element={<Home/>} />
        </Routes>
      </Box>
    </Container>
  );
};

export default OnboardingLayout;
