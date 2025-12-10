import React from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { updateProfile, setStep } from "../../store/slices/onboardingSlice";
import { useNavigate } from "react-router-dom";

const Step1Profile: React.FC = () => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((s: any) => s.onboarding.profile);
  const [name, setName] = React.useState(profile.name);
  const [age, setAge] = React.useState(profile.age);
  const [email, setEmail] = React.useState(profile.email);
  const [picture, setPicture] = React.useState(profile.picture || "");
  const navigate = useNavigate();

  const onNext = () => {
    dispatch(updateProfile({ name, age, email, picture }));
    dispatch(setStep('addSong'));
    navigate("/onboarding/profile");
  };

  const onBack = () => {
    // if user wants to go back to login
    navigate("/login");
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPicture(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <Box>
      <Typography variant="h6">Step 1 — Personal Profile</Typography>
      <TextField
        label="Name"
        fullWidth
        margin="normal"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <TextField
        label="Age"
        fullWidth
        margin="normal"
        value={String(age)}
        onChange={(e) => setAge(Number(e.target.value) || "")}
      />
      <TextField
        label="Email"
        fullWidth
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Box mt={2}>
        <input type="file" accept="image/*" onChange={handleFile} />
        {picture && (
          <img
            src={picture}
            alt="preview"
            style={{ maxWidth: 120, display: "block", marginTop: 8 }}
          />
        )}
      </Box>
      <Box mt={2} display="flex" gap={2}>
        <Button variant="outlined" onClick={onBack}>
          Back
        </Button>
        <Button variant="contained" onClick={onNext}>
          Next
        </Button>
      </Box>
    </Box>
  );
};

export default Step1Profile;
