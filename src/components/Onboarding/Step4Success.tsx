import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useAppSelector } from "../../hooks";
import { useNavigate } from "react-router-dom";

const Step4Success: React.FC = () => {
  const onboarding = useAppSelector((s: any) => s.onboarding);
  const navigate = useNavigate();

  return (
    <Box mt={8}>
      <Typography variant="h4">Success!</Typography>
      <Typography mt={2}>You have completed the onboarding process.</Typography>
      <Typography mt={2}>Name: {onboarding.profile.name}</Typography>
      <Typography>Favourite songs: {onboarding.songs.join(", ")}</Typography>
      <Button sx={{ mt: 2 }} onClick={() => navigate("/home")}>
        Go to Home
      </Button>
    </Box>
  );
};

export default Step4Success;
