import { useState } from "react";
import { useNavigate } from "react-router-dom";

const steps = [
  {
    title: "Welcome to EduLink!",
    description: "Discover courses tailored to your learning journey.",
    image: "/onboard-1.png",
  },
  {
    title: "Personalize your experience",
    description: "Connect with educators and professionals.",
    image: "/onboard-2.png",
  },
  {
    title: "Track Progress",
    description: "Monitor your achievements and goals.",
    image: "/onboard-3.png",
  },
];

export default function OnboardingView() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const nextStep = () => {
    if (index === steps.length - 1) {
      navigate("/dashboard");
    } else {
      setIndex(i => i + 1);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50">
      <img src={steps[index].image} alt="" className="w-32 h-32 mb-6" />
      <h2 className="text-2xl font-bold mb-2">{steps[index].title}</h2>
      <p className="text-gray-600 mb-6">{steps[index].description}</p>
      <button
        onClick={nextStep}
        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-6 rounded-full shadow"
      >
        {index === steps.length - 1 ? "Get Started" : "Next"}
      </button>
    </div>
  );
}
