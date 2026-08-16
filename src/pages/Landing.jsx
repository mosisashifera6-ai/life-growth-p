import "./Landing.css";

import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";

import { Canvas, useFrame } from "@react-three/fiber";

import {
  Float,
  Environment,
  RoundedBox,
  Text,
} from "@react-three/drei";

import { useLanguage } from "../context/LanguageContext";


/* =========================================================
   3D LIFE OS CORE
   ========================================================= */

function LifeOSCore() {
  const groupRef = useRef(null);

  const { t } = useLanguage();

  useFrame((state) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;

    groupRef.current.rotation.y = time * 0.12;

    groupRef.current.rotation.x =
      Math.sin(time * 0.35) * 0.04;
  });

  return (
    <group ref={groupRef}>

      {/* ===================================================
          MAIN GLASS CORE
          =================================================== */}

      <RoundedBox
        args={[3.4, 4.2, 0.55]}
        radius={0.25}
        smoothness={6}
      >
        <meshPhysicalMaterial
          color="#101426"
          transparent
          opacity={0.92}
          roughness={0.18}
          metalness={0.65}
          transmission={0.15}
          thickness={0.4}
        />
      </RoundedBox>


      {/* ===================================================
          INNER CORE
          =================================================== */}

      <RoundedBox
        args={[2.75, 3.55, 0.68]}
        radius={0.2}
        smoothness={6}
        position={[0, 0, 0.05]}
      >
        <meshStandardMaterial
          color="#080b16"
          metalness={0.4}
          roughness={0.25}
        />
      </RoundedBox>


      {/* ===================================================
          TOP BRAND
          =================================================== */}

      <Text
        position={[0, 1.35, 0.42]}
        fontSize={0.28}
        maxWidth={2.5}
        anchorX="center"
        anchorY="middle"
      >
        {t("threeD.lifeGrowth")}

        <meshStandardMaterial
          color="#ffffff"
          emissive="#5b4cff"
          emissiveIntensity={0.4}
        />
      </Text>


      <Text
        position={[0, 1.05, 0.42]}
        fontSize={0.12}
        anchorX="center"
        anchorY="middle"
      >
        {t("threeD.personalLifeOS")}

        <meshStandardMaterial
          color="#a6a8bd"
        />
      </Text>


      {/* ===================================================
          FLOATING DATA CARDS
          =================================================== */}

      <FloatingCard
        position={[-2.15, 0.9, 0]}
        title={t("threeD.goals")}
        value="72%"
      />

      <FloatingCard
        position={[2.15, 0.7, 0]}
        title={t("threeD.habits")}
        value="84%"
      />

      <FloatingCard
        position={[-2.25, -1.1, 0]}
        title={t("threeD.today")}
        value="63%"
      />

      <FloatingCard
        position={[2.25, -1.15, 0]}
        title={t("threeD.progress")}
        value="+18%"
      />


      {/* ===================================================
          MAIN PROGRESS
          =================================================== */}

      <Text
        position={[0, 0.35, 0.45]}
        fontSize={0.62}
        anchorX="center"
        anchorY="middle"
      >
        63%

        <meshStandardMaterial
          color="#ffffff"
          emissive="#705cff"
          emissiveIntensity={0.6}
        />
      </Text>


      <Text
        position={[0, -0.05, 0.45]}
        fontSize={0.13}
        anchorX="center"
        anchorY="middle"
      >
        {t("threeD.dailyProgress")}

        <meshStandardMaterial
          color="#888ba5"
        />
      </Text>


      {/* ===================================================
          BOTTOM LABEL
          =================================================== */}

      <Text
        position={[0, -1.25, 0.42]}
        fontSize={0.14}
        anchorX="center"
        anchorY="middle"
      >
        {t("threeD.buildTrackGrow")}

        <meshStandardMaterial
          color="#a5a7c0"
        />
      </Text>

    </group>
  );
}


/* =========================================================
   FLOATING CARD
   ========================================================= */

function FloatingCard({
  position,
  title,
  value,
}) {
  return (
    <Float
      speed={1.2}
      rotationIntensity={0.15}
      floatIntensity={0.3}
    >
      <group position={position}>

        <RoundedBox
          args={[1.45, 0.75, 0.18]}
          radius={0.12}
          smoothness={5}
        >
          <meshPhysicalMaterial
            color="#12172a"
            transparent
            opacity={0.94}
            roughness={0.2}
            metalness={0.55}
          />
        </RoundedBox>


        <Text
          position={[0, 0.15, 0.14]}
          fontSize={0.11}
          anchorX="center"
          anchorY="middle"
        >
          {title}

          <meshStandardMaterial
            color="#8589a5"
          />
        </Text>


        <Text
          position={[0, -0.12, 0.14]}
          fontSize={0.22}
          anchorX="center"
          anchorY="middle"
        >
          {value}

          <meshStandardMaterial
            color="#ffffff"
            emissive="#6655ff"
            emissiveIntensity={0.35}
          />
        </Text>

      </group>
    </Float>
  );
}


/* =========================================================
   PARTICLE FIELD
   ========================================================= */

function ParticleField() {
  const particles = useMemo(() => {
    return Array.from(
      { length: 90 },
      (_, index) => ({
        id: index,

        x: (Math.random() - 0.5) * 12,

        y: (Math.random() - 0.5) * 8,

        z: (Math.random() - 0.5) * 6,

        size:
          Math.random() * 0.035 + 0.015,
      })
    );
  }, []);

  return (
    <group>
      {particles.map((particle) => (
        <mesh
          key={particle.id}
          position={[
            particle.x,
            particle.y,
            particle.z,
          ]}
        >
          <sphereGeometry
            args={[
              particle.size,
              8,
              8,
            ]}
          />

          <meshBasicMaterial
            color="#7567ff"
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}


/* =========================================================
   HERO 3D SCENE
   ========================================================= */

function HeroScene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 8],
        fov: 42,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
      }}
      frameloop="always"
    >

      {/* LIGHTING */}

      <ambientLight intensity={0.8} />

      <pointLight
        position={[4, 4, 5]}
        intensity={20}
        color="#7567ff"
      />

      <pointLight
        position={[-4, -2, 4]}
        intensity={12}
        color="#3b82f6"
      />


      {/* ENVIRONMENT */}

      <Environment preset="city" />


      {/* PARTICLES */}

      <ParticleField />


      {/* MAIN CORE */}

      <Float
        speed={0.7}
        rotationIntensity={0.08}
        floatIntensity={0.25}
      >
        <LifeOSCore />
      </Float>

    </Canvas>
  );
}


/* =========================================================
   LANGUAGE SELECTOR
   ========================================================= */

function LanguageSelector() {
  const {
    language,
    setLanguage,
    t,
  } = useLanguage();

  const languageNames = {
    en: "English",
    om: "Afaan Oromoo",
    am: "አማርኛ",
  };

  return (
    <div className="landing-language">

      <span
        className="landing-language-icon"
        aria-hidden="true"
      >
        🌐
      </span>

      <label
        htmlFor="landing-language-select"
        className="sr-only"
      >
        {t("common.language")}
      </label>

      <select
        id="landing-language-select"
        value={language}
        onChange={(event) =>
          setLanguage(event.target.value)
        }
        className="landing-language-select"
        aria-label={t("common.language")}
      >

        <option value="en">
          🇬🇧 {languageNames.en}
        </option>

        <option value="om">
          🟢 {languageNames.om}
        </option>

        <option value="am">
          🇪🇹 {languageNames.am}
        </option>

      </select>

    </div>
  );
}


/* =========================================================
   LANDING PAGE
   ========================================================= */

export default function Landing() {
  const { t } = useLanguage();

  return (
    <div className="landing-page">

      {/* ===================================================
          NAVBAR
          =================================================== */}

      <nav
        className="landing-navbar"
        aria-label="Main navigation"
      >

        {/* BRAND */}

        <Link
          to="/"
          className="landing-logo"
          aria-label="Life Growth home"
        >

          <div
            className="landing-logo-mark"
            aria-hidden="true"
          >
            L
          </div>

          <div className="landing-logo-text">

            <strong>
              LIFE GROWTH
            </strong>

            <span>
              {t("landing.personalLifeOS")}
            </span>

          </div>

        </Link>


        {/* NAVIGATION */}

        <div className="landing-nav-links">

          <a href="#features">
            {t("landing.oneSystem")}
          </a>

          <a href="#how-it-works">
            {t("landing.system")}
          </a>

          <a href="#philosophy">
            {t("landing.philosophyLabel")}
          </a>

        </div>


        {/* RIGHT ACTIONS */}

        <div className="landing-navbar-actions">

          <LanguageSelector />

          <Link
            to="/dashboard"
            className="landing-nav-button"
          >
            {t("common.openLifeOS")}
          </Link>

        </div>

      </nav>


      {/* ===================================================
          HERO
          =================================================== */}

      <main>

        <section className="landing-hero">

          {/* HERO CONTENT */}

          <div className="hero-content">

            <div className="hero-badge">

              <span />

              {t("landing.badge")}

            </div>


            <h1>

              {t("landing.heroTitle1")}

              <br />

              <span>
                {t("landing.heroTitle2")}
              </span>

            </h1>


            <p className="hero-description">
              {t("landing.heroDescription")}
            </p>


            {/* ACTIONS */}

            <div className="hero-actions">

              <Link
                to="/dashboard"
                className="hero-primary-button"
              >

                <span>
                  {t("common.startBuilding")}
                </span>

                <span aria-hidden="true">
                  →
                </span>

              </Link>


              <a
                href="#features"
                className="hero-secondary-button"
              >
                {t("common.exploreLifeOS")}
              </a>

            </div>


            {/* SYSTEM FLOW */}

            <div
              className="hero-trust"
              aria-label="Life Growth process"
            >

              <div>

                <strong>
                  01
                </strong>

                <span>
                  {t("landing.plan")}
                </span>

              </div>


              <div>

                <strong>
                  02
                </strong>

                <span>
                  {t("landing.execute")}
                </span>

              </div>


              <div>

                <strong>
                  03
                </strong>

                <span>
                  {t("landing.grow")}
                </span>

              </div>

            </div>

          </div>


          {/* 3D VISUAL */}

          <div
            className="hero-3d"
            aria-hidden="true"
          >

            <div className="hero-3d-glow" />

            <div className="hero-3d-canvas">

              <HeroScene />

            </div>

          </div>

        </section>


        {/* =================================================
            FEATURES
            ================================================= */}

        <section
          className="landing-section"
          id="features"
        >

          <div className="section-intro">

            <span>
              {t("landing.oneSystem")}
            </span>

            <h2>

              {t("landing.everythingTitle1")}

              <br />

              {t("landing.everythingTitle2")}

            </h2>

            <p>
              {t("landing.everythingDescription")}
            </p>

          </div>


          <div className="feature-grid">

            <Feature
              icon="◈"
              title={t(
                "landing.features.vision.title"
              )}
              description={t(
                "landing.features.vision.description"
              )}
            />

            <Feature
              icon="◎"
              title={t(
                "landing.features.goals.title"
              )}
              description={t(
                "landing.features.goals.description"
              )}
            />

            <Feature
              icon="▣"
              title={t(
                "landing.features.planner.title"
              )}
              description={t(
                "landing.features.planner.description"
              )}
            />

            <Feature
              icon="↻"
              title={t(
                "landing.features.habits.title"
              )}
              description={t(
                "landing.features.habits.description"
              )}
            />

            <Feature
              icon="📚"
              title={t(
                "landing.features.learning.title"
              )}
              description={t(
                "landing.features.learning.description"
              )}
            />

            <Feature
              icon="↗"
              title={t(
                "landing.features.progress.title"
              )}
              description={t(
                "landing.features.progress.description"
              )}
            />

          </div>

        </section>


        {/* =================================================
            HOW IT WORKS
            ================================================= */}

        <section
          className="how-section"
          id="how-it-works"
        >

          <div className="how-header">

            <span>
              {t("landing.system")}
            </span>

            <h2>
              {t("landing.systemTitle")}
            </h2>

          </div>


          <div className="steps">

            <Step
              number="01"
              title={t(
                "landing.steps.plan.title"
              )}
              text={t(
                "landing.steps.plan.text"
              )}
            />

            <Step
              number="02"
              title={t(
                "landing.steps.execute.title"
              )}
              text={t(
                "landing.steps.execute.text"
              )}
            />

            <Step
              number="03"
              title={t(
                "landing.steps.review.title"
              )}
              text={t(
                "landing.steps.review.text"
              )}
            />

            <Step
              number="04"
              title={t(
                "landing.steps.grow.title"
              )}
              text={t(
                "landing.steps.grow.text"
              )}
            />

          </div>

        </section>


        {/* =================================================
            PHILOSOPHY
            ================================================= */}

        <section
          className="philosophy-section"
          id="philosophy"
        >

          <div className="philosophy-card">

            <span>
              {t("landing.philosophyLabel")}
            </span>

            <h2>

              {t(
                "landing.philosophyTitle1"
              )}

              <br />

              {t(
                "landing.philosophyTitle2"
              )}

              <br />

              {t(
                "landing.philosophyTitle3"
              )}

            </h2>

            <p>
              {t(
                "landing.philosophyDescription"
              )}
            </p>

          </div>

        </section>


        {/* =================================================
            FINAL CTA
            ================================================= */}

        <section className="landing-cta">

          <span>
            {t("landing.nextChapter")}
          </span>

          <h2>

            {t(
              "landing.finalTitle1"
            )}

            <br />

            {t(
              "landing.finalTitle2"
            )}

          </h2>


          <Link
            to="/dashboard"
            className="hero-primary-button"
          >

            <span>
              {t("common.enterLifeGrowth")}
            </span>

            <span aria-hidden="true">
              →
            </span>

          </Link>

        </section>

      </main>


      {/* ===================================================
          FOOTER
          =================================================== */}

      <footer className="landing-footer">

        <div>
          © {new Date().getFullYear()} Life Growth
        </div>

        <div>
          {t("landing.footer")}
        </div>

      </footer>

    </div>
  );
}


/* =========================================================
   FEATURE COMPONENT
   ========================================================= */

function Feature({
  icon,
  title,
  description,
}) {
  return (
    <article className="feature-card">

      <div
        className="feature-icon"
        aria-hidden="true"
      >
        {icon}
      </div>

      <h3>
        {title}
      </h3>

      <p>
        {description}
      </p>

    </article>
  );
}


/* =========================================================
   STEP COMPONENT
   ========================================================= */

function Step({
  number,
  title,
  text,
}) {
  return (
    <article className="step-card">

      <span
        className="step-number"
        aria-hidden="true"
      >
        {number}
      </span>

      <h3>
        {title}
      </h3>

      <p>
        {text}
      </p>

    </article>
  );
}