import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginController } from "./loginController";
import { LoginModel } from "./loginModel";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

function Earth() {
  return (
    <mesh>
      <sphereGeometry args={[2, 32, 32]} />
      <meshStandardMaterial
        map={
          // You can use a publicly hosted Earth texture, e.g. from
          // https://threejsfundamentals.org/threejs/resources/images/earth.jpg
          // Or add your own to /public/earth.jpg and load with useLoader
          new THREE.TextureLoader().load("https://threejsfundamentals.org/threejs/resources/images/earth.jpg")
        }
      />
    </mesh>
  );
}

export default function LoginView() {
  const [form, setForm] = useState(LoginModel);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginController(form);
      navigate("/onboarding");
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left: 3D Earth + quote */}
      <div className="flex-1 bg-black flex flex-col items-center justify-center relative overflow-hidden">
        <div className="w-96 h-96">
          <Canvas>
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 3, 5]} />
            <Stars radius={30} depth={60} count={2000} factor={7} saturation={0} fade />
            <Earth />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
          </Canvas>
        </div>
        <div className="text-white text-2xl font-semibold absolute bottom-12 px-10 text-center w-full">
          "Empowering learning journeys — your LMS, your future."
        </div>
      </div>

      {/* Right: Login form */}
      <div className="flex-1 flex flex-col justify-center items-center bg-white px-20">
        <img src="/edulink-logo.png" alt="Logo" className="w-16 h-16 my-4" />
        <h2 className="text-3xl font-bold mb-1">Welcome Back!</h2>
        <p className="mb-8 text-gray-500">Login to continue your learning journey</p>
        {/* Form here (as before)… */}
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
          {/* ...inputs and buttons as previously coded... */}
        </form>
        {error && <p className="text-red-500 mt-3">{error}</p>}
        <div className="mt-8 text-gray-600">
          Don’t have an account?
          <button
            onClick={() => navigate("/signup")}
            className="ml-2 px-3 py-1 rounded-xl bg-black text-white font-semibold"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}
