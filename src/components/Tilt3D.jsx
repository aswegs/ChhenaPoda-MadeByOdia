import { useRef } from "react";
import "./Tilt3D.css";

export default function Tilt3D({ children, max = 12 }) {
  const ref = useRef(null);

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform =
      `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) scale(1.03)`;
  };

  const leave = () => {
    ref.current.style.transform = "perspective(900px) rotateX(0) rotateY(0) scale(1)";
  };

  return (
    <div className="tilt" ref={ref} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </div>
  );
}