import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Profile = {
  name: string;
  age: number | "";
  email: string;
  picture?: string;
};
export type Payment = { cardNumber: string; expiry: string; cvv: string };

interface OnboardingState {
  step: string;
  completed: boolean;
  profile: Profile;
  songs: string[];
  payment: Payment;
}

const initialState: OnboardingState = {
  step: 'profile',
  completed: false,
  profile: { name: "", age: "", email: "" },
  songs: [""],
  payment: { cardNumber: "", expiry: "", cvv: "" },
};

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    setStep(state, action: PayloadAction<string>) {
      state.step = action.payload;
    },
    updateProfile(state, action: PayloadAction<Profile>) {
      state.profile = action.payload;
    },
    updateSongs(state, action: PayloadAction<string[]>) {
      state.songs = action.payload;
    },
    updatePayment(state, action: PayloadAction<Payment>) {
      state.payment = action.payload;
    },
    completeOnboarding(state) {
      state.completed = true;
      state.step = 'sucess';
    },
    resetOnboarding(state) {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setStep,
  updateProfile,
  updateSongs,
  updatePayment,
  completeOnboarding,
  resetOnboarding,
} = onboardingSlice.actions;
export default onboardingSlice.reducer;
