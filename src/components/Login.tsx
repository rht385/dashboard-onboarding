import React, { useState } from "react";
import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { useAppDispatch } from "../hooks";
import { login } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

const VALID = { username: "user123", password: "password123" };

const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === VALID.username && password === VALID.password) {
      dispatch(login({ username }));
      navigate("/onboarding/success");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={8} component="form" onSubmit={submit}>
        <Typography variant="h5" align="center" gutterBottom>
          Please Login
        </Typography>
        <TextField
          fullWidth
          label="Username"
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          fullWidth
          label="Password"
          margin="normal"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <Typography color="error">{error}</Typography>}
        <Box mt={2}>
          <Button variant="contained" type="submit">
            Login
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Login;
