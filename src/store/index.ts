import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import onboardingReducer from "./slices/onboardingSlice";
import { loadState, saveState } from "../utils/localStorage";

const preloaded = loadState();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    onboarding: onboardingReducer,
  },
  preloadedState: preloaded,
});

store.subscribe(() => {
  saveState({
    auth: store.getState().auth,
    onboarding: store.getState().onboarding,
  });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
