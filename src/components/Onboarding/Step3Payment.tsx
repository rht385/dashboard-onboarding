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

  // Error states
  const [cardError, setCardError] = React.useState("");
  const [expiryError, setExpiryError] = React.useState("");
  const [cvvError, setCvvError] = React.useState("");

  const navigate = useNavigate();

  const validate = () => {
    let valid = true;

    // Validate card number (16 digits)
    if (!/^\d{16}$/.test(cardNumber)) {
      setCardError("Card number must be 16 digits");
      valid = false;
    } else {
      setCardError("");
    }

    // Validate expiry MM/YY
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;

    if (!expiryRegex.test(expiry)) {
      setExpiryError("Expiry must be in MM/YY format");
      valid = false;
    } else {
      // Additional check → not expired
      const [month, year] = expiry.split("/").map(Number);

      const now = new Date();
      const currentYear = now.getFullYear() % 100; // last 2 digits
      const currentMonth = now.getMonth() + 1;

      if (
        year < currentYear ||
        (year === currentYear && month < currentMonth)
      ) {
        setExpiryError("Card is expired");
        valid = false;
      } else {
        setExpiryError("");
      }
    }
    if (!/^\d{3}$/.test(cvv)) {
      setCvvError("CVV must be 3 digits");
      valid = false;
    } else {
      setCvvError("");
    }

    return valid;
  };

  const onNext = () => {
    if (!validate()) return;

    dispatch(updatePayment({ cardNumber, expiry, cvv }));
    dispatch(completeOnboarding());
    navigate("/success");
  };

  return (
    <Box mt={8}>
      <Typography variant="h6">Step 3 — Payment</Typography>
      <TextField
        label="Card Number"
        fullWidth
        margin="normal"
        value={cardNumber}
        error={Boolean(cardError)}
        helperText={cardError}
        onChange={(e) => {
          let value = e.target.value.replace(/\D/g, "");
          if (value.length > 16) {
            value = value.slice(0, 16);
          }

          setCardNumber(value);
        }}
      />

      <TextField
        label="Expiry (MM/YY)"
        fullWidth
        margin="normal"
        value={expiry}
        error={Boolean(expiryError)}
        helperText={expiryError}
        onChange={(e) => setExpiry(e.target.value)}
        placeholder="MM/YY"
      />

      <TextField
        label="CVV"
        fullWidth
        margin="normal"
        value={cvv}
        error={Boolean(cvvError)}
        helperText={cvvError}
        onChange={(e) => {
          const value = e.target.value.replace(/\D/g, "");
          setCvv(value);
        }}
      />

      <Box mt={2} display="flex" gap={2}>
        <Button
          variant="outlined"
          onClick={() => {
            dispatch(setStep(2));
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
