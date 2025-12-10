import React from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  updatePayment,
  setStep,
  completeOnboarding,
} from "../../store/slices/onboardingSlice";
import { useNavigate } from "react-router-dom";

const Step3Payment: React.FC = () => {
  const dispatch = useAppDispatch();
  const payment = useAppSelector((s: any) => s.onboarding.payment);
  const [cardNumber, setCardNumber] = React.useState(payment.cardNumber);
  const [expiry, setExpiry] = React.useState(payment.expiry);
  const [cvv, setCvv] = React.useState(payment.cvv);
  const navigate = useNavigate();

  const onNext = () => {
    dispatch(updatePayment({ cardNumber, expiry, cvv }));
    dispatch(completeOnboarding());
    navigate("/onboarding/payment");
  };

  return (
    <Box>
      <Typography variant="h6">Step 3 — Payment</Typography>
      <TextField
        label="Card Number"
        fullWidth
        margin="normal"
        value={cardNumber}
        onChange={(e) => setCardNumber(e.target.value)}
      />
      <TextField
        label="Expiry (MM/YY)"
        fullWidth
        margin="normal"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
      />
      <TextField
        label="CVV"
        fullWidth
        margin="normal"
        value={cvv}
        onChange={(e) => setCvv(e.target.value)}
      />
      <Box mt={2} display="flex" gap={2}>
        <Button
          variant="outlined"
          onClick={() => {
            dispatch(setStep('addSong'));
            navigate("/onboarding/add-songs");
          }}
        >
          Back
        </Button>
        <Button variant="contained" onClick={onNext}>
          Finish
        </Button>
      </Box>
    </Box>
  );
};

export default Step3Payment;
