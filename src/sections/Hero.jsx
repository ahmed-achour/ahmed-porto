import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useMediaQuery } from "react-responsive";
import { Model } from "../components/Model";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery({ maxWidth: 853 });

  const robotRef = useRef(null);
  const chatBubbleRef = useRef(null);
  // Robot sound when clicking the robot
  const playRobotSound = () => {
    console.log("hiiiii");
    const audio = new Audio(`${import.meta.env.BASE_URL}/assets/music/robot.mp3`); // Adjust path as needed
    audio.volume = 1;
    audio.loop = false;
    audio.currentTime = 0;
    audio.play().catch((err) => console.error(err));

    // ⏱ Stop after 3 seconds
    setTimeout(() => {
      audio.pause();
      audio.currentTime = 0; // reset
    }, 1500);
  };

  const [showChat, setShowChat] = useState(false);

  /* ===============================
     SCROLL ANIMATION (MAIN)
  =============================== */
  useGSAP(() => {
    if (!robotRef.current) return;

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
          onUpdate: (self) => {
            setShowChat(self.progress > 0.85);
          },
        },
      })
      .to(robotRef.current, {
        x: () => window.innerWidth * 0.42, // move to right
        y: () => window.innerHeight * 0.5, // move down
        scale: 0.7,
        rotationY: Math.PI * 0.4,
        ease: "power3.out",
      });
  }, []);

  /* ===============================
     CHAT TOGGLE
  =============================== */
  const toggleChat = () => {
    setShowChat((prev) => !prev);

    if (chatBubbleRef.current) {
      gsap.fromTo(
        chatBubbleRef.current,
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)" },
      );
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end"
    >
      <AnimatedHeaderSection
        subtitle={t("hero.subtitle")}
        title={t("hero.title")}
        text={t("hero.text")}
        textColor="text-black"
        withScrollTrigger
      />

      {/* ===============================
          ROBOT
      =============================== */}
      <div
        ref={robotRef}
        onClick={playRobotSound}
        className="fixed top-6 left-1/2 z-30"
        style={{
          transform: "translateX(-50%)",
          width: isMobile ? "220px" : "700px",
          height: isMobile ? "220px" : "700px",
        }}
      >
        <Canvas
          camera={{
            position: [0, 0, 10],
            fov: isMobile ? 60 : 50,
            near: 1,
            far: 3000,
          }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1} />

          <Float
            speed={showChat ? 0.5 : 1.2}
            rotationIntensity={showChat ? 0.2 : 0.5}
            floatIntensity={0.6} // keep constant
          >
            <Model scale={1} />
          </Float>

          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 4, 1]}>
              <Lightformer
                form="circle"
                intensity={2}
                position={[0, 5, -9]}
                scale={10}
              />
              <Lightformer
                form="circle"
                intensity={2}
                position={[0, 3, 1]}
                scale={10}
              />
            </group>
          </Environment>
        </Canvas>
      </div>

      {/* ===============================
          CHAT BUBBLE
      =============================== */}
      {showChat && (
        <div
          ref={chatBubbleRef}
          className="fixed z-40 p-6 bg-white rounded-3xl shadow-2xl max-w-[320px]"
          style={{
            right: "5%",
            bottom: "200px",
            width: isMobile ? "260px" : "320px",
          }}
        >
          <button
            onClick={toggleChat}
            className="absolute -top-3 -right-3 bg-gray-200 hover:bg-gray-300 rounded-full p-1.5 transition-colors"
          >
            <Icon icon="mdi:close" className="text-xl" />
          </button>

          <div className="mb-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-gray-600">
                Help Bot
              </span>
            </div>
            <p className="text-gray-800 text-[17px] leading-relaxed">
              Hello human 👋 Need help with your project?
            </p>
          </div>

          {/* New Games Button Inside the Bubble */}
          <button
            onClick={() => {
              // This will open the games menu
              document.dispatchEvent(new CustomEvent("openGamesMenu"));
            }}
            className="w-full flex items-center justify-center gap-3 bg-black hover:bg-white text-white hover:text-black border-2 border-black font-medium py-4 rounded-2xl transition-all active:scale-[0.98] mb-3"
          >
            <span className="text-2xl"></span>
            Games
          </button>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex-1 px-4 py-3 bg-black text-white rounded-2xl text-sm font-medium hover:bg-gray-900 transition-colors"
            >
              Contact Me
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("services")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex-1 px-4 py-3 border border-gray-300 rounded-2xl text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              View Services
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
