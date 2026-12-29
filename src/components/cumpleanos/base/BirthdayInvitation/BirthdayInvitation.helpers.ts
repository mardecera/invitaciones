import { gsap } from "gsap";

export const createOpeningTimeline = () => {
  const envelope = { fold: 0, lift: 0, drop: 0, fade: 0, confettiTime: 0 };
  const timeline = gsap.timeline({
    paused: true,
    defaults: { ease: "sine.inOut" },
  });

  timeline
    .addLabel("crack", 0.12)
    .addLabel("release", "crack+=0.18")
    .addLabel("flap", "release+=0.35")
    .to(envelope, { fold: 1, duration: 0.77 }, "flap")
    .to(envelope, { drop: 0.22, duration: 0.67 }, "flap+=0.1")
    .addLabel("letter")
    .to(envelope, { lift: 1, duration: 0.93 }, "letter")
    .to(envelope, { drop: 1, duration: 0.83 }, "letter")
    .to(envelope, { fade: 1, duration: 0.54 }, "letter+=0.26")
    .to(envelope, { confettiTime: 1, duration: 1.08 }, "letter-=0.08");

  return { timeline, envelope };
};
