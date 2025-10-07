import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginView from "./lib/login/loginView";
import SignView from "./lib/signup/signupView";
import OnboardingView from "./lib/onboarding/onboardingView";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginView />} />
        <Route path="/signup" element={<SignView />} />
        <Route path="/onboarding" element={<OnboardingView />} />
        {/* add /dashboard or any other routes as needed */}
      </Routes>
    </BrowserRouter>
  );
}
