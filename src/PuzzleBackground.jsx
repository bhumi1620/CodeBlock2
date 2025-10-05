// PuzzleBackground.js
import React, { useEffect, useRef } from "react";

export default function PuzzleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#FF595E", "#FFCA3A", "#8AC926", "#1982C4", "#6A4C93"];

    // Define some Tetris block shapes
    const shapes = [
      [[1, 1, 1, 1]], // I
      [[1, 1], [1, 1]], // O
      [[1, 1, 1], [0, 1, 0]], // T
      [[1, 1, 0], [0, 1, 1]], // Z
      [[0, 1, 1], [1, 1, 0]], // S
      [[1, 0, 0], [1, 1, 1]], // L
      [[0, 0, 1], [1, 1, 1]], // J
    ];

    // Create random blocks
    const blocks = Array.from({ length: 20 }, () => ({
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speed: 0.5 + Math.random() * 1.5,
      size: 20 + Math.random() * 20,
    }));

    function drawBlock(block) {
      const { shape, color, x, y, size } = block;
      ctx.fillStyle = color;
      shape.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
          if (cell) {
            ctx.fillRect(
              x + colIndex * size,
              y + rowIndex * size,
              size - 2,
              size - 2
            );
          }
        });
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      blocks.forEach((block) => {
        block.y += block.speed;
        if (block.y > canvas.height) {
          block.y = -block.shape.length * block.size;
          block.x = Math.random() * canvas.width;
        }
        drawBlock(block);
      });
      requestAnimationFrame(animate);
    }

    animate();

    // Resize handler
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: -1,
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
      }}
    />
  );
}
