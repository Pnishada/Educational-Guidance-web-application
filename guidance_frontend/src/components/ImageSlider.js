import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styled from "styled-components";

const SliderWrapper = styled.div`
  position: relative;
  overflow: hidden;
  min-height: 80vh;
  height: 80vh;
  width: 100%;
  border-radius: 0;
`;

const Slide = styled(motion.div)`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 2rem;
  color: #fff;
  background: ${({ gradient, image }) => `${gradient}, url('${image}')`};
  background-size: cover;
  background-position: center;
`;

const Content = styled.div`
  max-width: 720px;
  text-align: center;
  background: linear-gradient(
    135deg,
    rgba(15, 23, 42, 0.75),
    rgba(37, 99, 235, 0.35)
  );
  padding: 2.4rem;
  border-radius: 28px;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 30px 80px rgba(15, 23, 42, 0.35);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: -40% -20% auto auto;
    width: 320px;
    height: 320px;
    background: radial-gradient(circle, rgba(244,114,182,0.6), transparent 70%);
    opacity: 0.9;
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    inset: auto auto -40% -20%;
    width: 360px;
    height: 360px;
    background: radial-gradient(circle, rgba(250,204,21,0.45), transparent 70%);
    opacity: 0.8;
    pointer-events: none;
  }

  h2 {
    font-size: clamp(2rem, 4vw, 3.2rem);
    margin-bottom: 0.6rem;
    position: relative;
    z-index: 1;
  }

  p {
    font-size: clamp(1rem, 2vw, 1.2rem);
    position: relative;
    z-index: 1;
  }
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.35);
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-bottom: 0.9rem;
  position: relative;
  z-index: 1;
`;

const Accent = styled.span`
  background: linear-gradient(90deg, #fef08a, #f472b6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const Dots = styled.div`
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
`;

const Dot = styled.button`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background: ${({ active }) => (active ? "#fff" : "rgba(255, 255, 255, 0.5)")};
  cursor: pointer;
`;

const slides = [
  {
    title: "Personalized Career Coaching",
    subtitle: "Actionable plans curated by industry mentors.",
    gradient: "linear-gradient(135deg, rgba(14,165,233,0.9), rgba(99,102,241,0.9))",
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1400' height='900'><defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'><stop stop-color='%236366f1' offset='0'/><stop stop-color='%230ea5e9' offset='1'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g)'/><circle cx='300' cy='260' r='180' fill='%23ffffff' fill-opacity='0.25'/><circle cx='900' cy='200' r='240' fill='%23ffffff' fill-opacity='0.2'/><circle cx='1100' cy='600' r='200' fill='%23ffffff' fill-opacity='0.18'/></svg>",
  },
  {
    title: "Learn with Verified Programs",
    subtitle: "Courses mapped to real workforce needs.",
    gradient: "linear-gradient(135deg, rgba(16,185,129,0.9), rgba(45,212,191,0.9))",
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1400' height='900'><defs><linearGradient id='g2' x1='0' x2='1' y1='0' y2='1'><stop stop-color='%2310b981' offset='0'/><stop stop-color='%232dd4bf' offset='1'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g2)'/><rect x='120' y='160' width='400' height='560' rx='60' fill='%23ffffff' fill-opacity='0.25'/><rect x='620' y='120' width='560' height='620' rx='80' fill='%23ffffff' fill-opacity='0.18'/></svg>",
  },
  {
    title: "Opportunities Tailored to You",
    subtitle: "Find jobs that align with your qualifications.",
    gradient: "linear-gradient(135deg, rgba(244,63,94,0.9), rgba(251,146,60,0.9))",
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1400' height='900'><defs><linearGradient id='g3' x1='0' x2='1' y1='0' y2='1'><stop stop-color='%23f43f5e' offset='0'/><stop stop-color='%23fb923c' offset='1'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g3)'/><path d='M0 680 C200 560 400 760 600 640 C800 520 1000 700 1400 560 L1400 900 L0 900 Z' fill='%23ffffff' fill-opacity='0.2'/><circle cx='260' cy='220' r='140' fill='%23ffffff' fill-opacity='0.2'/></svg>",
  },
  {
    title: "Guidance That Moves With You",
    subtitle: "Personal growth, skills, and mentorship in one place.",
    gradient: "linear-gradient(135deg, rgba(59,130,246,0.9), rgba(168,85,247,0.9))",
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1400' height='900'><defs><linearGradient id='g4' x1='0' x2='1' y1='0' y2='1'><stop stop-color='%233b82f6' offset='0'/><stop stop-color='%23a855f7' offset='1'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g4)'/><rect x='140' y='140' width='520' height='620' rx='80' fill='%23ffffff' fill-opacity='0.18'/><circle cx='980' cy='320' r='220' fill='%23ffffff' fill-opacity='0.2'/><circle cx='1100' cy='640' r='160' fill='%23ffffff' fill-opacity='0.18'/></svg>",
  },
];

const ImageSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <SliderWrapper>
      <AnimatePresence mode="wait">
        <Slide
          key={slides[index].title}
          gradient={slides[index].gradient}
          image={slides[index].image}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4 }}
        >
          <Content>
            <Badge>Creative Guidance</Badge>
            <h2>
              {slides[index].title === "Guidance That Moves With You" ? (
                <>
                  Guidance That <Accent>Moves</Accent> With You
                </>
              ) : (
                slides[index].title
              )}
            </h2>
            <p>{slides[index].subtitle}</p>
          </Content>
        </Slide>
      </AnimatePresence>
      <Dots>
        {slides.map((_, dotIndex) => (
          <Dot
            key={`dot-${dotIndex}`}
            active={dotIndex === index}
            onClick={() => setIndex(dotIndex)}
            aria-label={`Go to slide ${dotIndex + 1}`}
          />
        ))}
      </Dots>
    </SliderWrapper>
  );
};

export default ImageSlider;
