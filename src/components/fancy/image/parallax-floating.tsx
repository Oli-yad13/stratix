"use client";

import React, { useRef, useEffect, ReactNode, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

interface FloatingProps {
  children: ReactNode;
  sensitivity?: number;
  className?: string;
}

interface FloatingElementProps {
  children: ReactNode;
  depth?: number;
  className?: string;
}

export const FloatingElement: React.FC<FloatingElementProps> = ({
  children,
  depth = 1,
  className = "",
}) => {
  return (
    <div className={`absolute ${className}`} data-depth={depth}>
      {children}
    </div>
  );
};

const Floating: React.FC<FloatingProps> = ({
  children,
  sensitivity = 1,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const x = (e.clientX - centerX) * sensitivity * 0.02;
      const y = (e.clientY - centerY) * sensitivity * 0.02;

      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [sensitivity]);

  return (
    <div ref={containerRef} className={`absolute inset-0 ${className}`}>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;

        const depth = (child.props as FloatingElementProps).depth || 1;
        const childClassName = (child.props as FloatingElementProps).className || "";

        return (
          <motion.div
            className={`absolute ${childClassName}`}
            animate={{
              x: mousePos.x * depth * 10,
              y: mousePos.y * depth * 10,
            }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 150,
            }}
          >
            {(child.props as FloatingElementProps).children}
          </motion.div>
        );
      })}
    </div>
  );
};

export default Floating;
