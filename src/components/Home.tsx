import React from "react";
import { Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const navigate = useNavigate();
  const username = useAppSelector((s: any) => s.auth.username);

  return (
    <Container>
      <Typography variant="h4">
        Welcome {username ? `, ${username}` : ""}!
      </Typography>
      <Typography mt={2}>You have completed onboarding.</Typography>
      <Button sx={{ mt: 2 }} onClick={() => navigate("/home")}>
        Logout
      </Button>
    </Container>
  );
};

export default Home;
