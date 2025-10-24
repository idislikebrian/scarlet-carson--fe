'use client';
import React, { useEffect, useState } from "react";

const MouseTracker: React.FC = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const format = (num: number) => num.toString().padStart(3, "0");

  return (
    <div className="fixed bottom-4 right-4 font-mono text-lg">
      {format(coords.x)} / {format(coords.y)}
    </div>
  );
};

export default MouseTracker;
