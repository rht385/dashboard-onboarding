import React from "react";
import { Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../hooks";

const Home: React.FC = () => {
  const navigate = useNavigate();
  const username = useAppSelector((s: any) => s.auth.username);
  const Logout = () => {
    localStorage.removeItem('onboarding_app_state_v1')
    navigate("/login")
  }
  return (
    <Container>
      <Typography variant="h4">
        Welcome {username ? `, ${username}` : ""}!
      </Typography>
      <Typography mt={2}>You have completed onboarding.</Typography>
      <Button sx={{ mt: 2 }} onClick={() => Logout()}>
        Logout
      </Button>
    </Container>
  );
};

export default Home;
