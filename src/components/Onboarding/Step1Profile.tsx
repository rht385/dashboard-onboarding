import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { updateProfile, setStep } from "../../store/slices/onboardingSlice";
import { useNavigate } from "react-router-dom";

const Step1Profile = () => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((s: any) => s.onboarding.profile);
  const [name, setName] = useState(profile.name);
  const [age, setAge] = useState(profile.age);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [picture, setPicture] = useState(profile.picture || "");
  const navigate = useNavigate();

  const onNext = () => {
    dispatch(updateProfile({ name, age, email, picture }));
    dispatch(setStep(2));
    navigate("/onboarding/profile");
  };

  const onBack = () => {
    // if user wants to go back to login
    navigate("/");
  };

  const handleFile = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPicture(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <Box mt={8}>
      <Typography variant="h6">Step 1 — Personal Profile</Typography>
      <TextField
        label="Full Name"
        fullWidth
        type="text"
        margin="normal"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <TextField
        label="Age"
        fullWidth
        type="number"
        placeholder="Enter your age"
        margin="normal"
        value={String(age)}
        onChange={(e) => setAge(Number(e.target.value) || "")}
      />
      <TextField
        label="Email"
        fullWidth
        margin="normal"
        value={email}
        onChange={(e) => {
          const value = e.target.value;
          setEmail(value);

          // Email validation
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

          if (!value) {
            setEmailError("Email is required");
          } else if (!emailRegex.test(value)) {
            setEmailError("Enter a valid email address");
          } else {
            setEmailError("");
          }
        }}
        error={Boolean(emailError)}
        helperText={emailError}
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
