"use client";

import { useEffect } from "react";

export default function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById("cursor");
    const trail = document.getElementById("cursor-trail");
    if (!cursor || !trail) return;

    const onMouseMove = (e: MouseEvent) => {
      const mx = e.clientX;
      const my = e.clientY;
      cursor.style.left = mx - 6 + "px";
      cursor.style.top = my - 6 + "px";
      setTimeout(() => {
        trail.style.left = mx - 18 + "px";
        trail.style.top = my - 18 + "px";
      }, 80);
    };

    const interactiveEls = document.querySelectorAll(
      "a, button, .project-card, .skill-tag"
    );

    const onEnter = () => {
      cursor.style.transform = "scale(2.5)";
      cursor.style.background = "var(--accent2)";
    };
    const onLeave = () => {
      cursor.style.transform = "scale(1)";
      cursor.style.background = "var(--accent)";
    };

    document.addEventListener("mousemove", onMouseMove);
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      interactiveEls.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      <div id="cursor" />
      <div id="cursor-trail" />
    </>
  );
}
