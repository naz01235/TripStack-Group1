import gsap from "gsap";

export function playModalEntrance(backdrop, modal) {
  if (!backdrop || !modal) return;

  gsap.fromTo(
    backdrop,
    { opacity: 0 },
    { opacity: 1, duration: 0.25, ease: "power2.out" },
  );

  gsap.fromTo(
    modal,
    {
      y: -150,
      scale: 0.85,
      opacity: 0,
    },
    {
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 0.6,
      ease: "back.out(3.0)",
      immediateRender: false,
      clearProps: "transform,opacity",
    },
  );
}

export function playModalExit(backdrop, modal, onAnimationComplete) {
  if (!backdrop || !modal) {
    if (onAnimationComplete) onAnimationComplete();
    return;
  }

  gsap.to(modal, {
    y: -20,
    opacity: 0,
    scale: 0.5,
    duration: 0.25,
    ease: "power2.in",
    onComplete: onAnimationComplete,
  });

  gsap.to(backdrop, {
    opacity: 0,
    duration: 0.25,
    ease: "power2.in",
  });
}
