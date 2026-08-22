import "./Landing.css";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  Suspense,
  Component,
} from "react";
import { Link } from "react-router-dom";
import * as THREE from "three";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  RoundedBox,
  Text,
  MeshDistortMaterial,
} from "@react-three/drei";

import { useLanguage } from "../context/LanguageContext";

/* =========================================================
   BRAND
   ========================================================= */

const BRAND = {
  violet: "#6c5ce7",
  violetSoft: "#8b7cff",
  violetDeep: "#241f4a",
  growth: "#34d399",
  ink: "#090b14",
  inkRaised: "#12172a",
  white: "#ffffff",
  muted: "#a6a8bd",
};

/* =========================================================
   ERROR BOUNDARY
   ========================================================= */

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error) {
    console.error(
      "Life Growth 3D scene failed:",
      error
    );
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

/* =========================================================
   WEBGL DETECTION
   ========================================================= */

function isWebGLAvailable() {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const canvas = document.createElement("canvas");

    const context =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");

    return Boolean(context);
  } catch {
    return false;
  }
}

/* =========================================================
   REDUCED MOTION
   ========================================================= */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    setReduced(mediaQuery.matches);

    const handleChange = (event) => {
      setReduced(event.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener(
        "change",
        handleChange
      );
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener(
          "change",
          handleChange
        );
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  return reduced;
}

/* =========================================================
   REVEAL
   ========================================================= */

function useReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) return;

    if (
      typeof IntersectionObserver ===
      "undefined"
    ) {
      setVisible(true);
      return;
    }

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        {
          threshold,
        }
      );

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

/* =========================================================
   LOGO
   ========================================================= */

function LogoMark({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      role="img"
      aria-label="Life Growth"
    >
      <defs>
        <linearGradient
          id="lg-mark-fill"
          x1="0"
          y1="0"
          x2="40"
          y2="40"
        >
          <stop
            offset="0%"
            stopColor={BRAND.violetSoft}
          />

          <stop
            offset="100%"
            stopColor={BRAND.violet}
          />
        </linearGradient>

        <linearGradient
          id="lg-mark-sprout"
          x1="12"
          y1="26"
          x2="28"
          y2="8"
        >
          <stop
            offset="0%"
            stopColor={BRAND.growth}
          />

          <stop
            offset="100%"
            stopColor="#a7f3d0"
          />
        </linearGradient>
      </defs>

      <path
        d="M20 2 L36.5 11.5 V28.5 L20 38 L3.5 28.5 V11.5 Z"
        fill="url(#lg-mark-fill)"
      />

      <path
        d="M13 25 L18 18 L22 21 L28 11"
        stroke="url(#lg-mark-sprout)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      <circle
        cx="28"
        cy="11"
        r="2.4"
        fill="url(#lg-mark-sprout)"
      />
    </svg>
  );
}

/* =========================================================
   FIBONACCI PARTICLE POSITIONS
   ========================================================= */

function fibonacciSphere(count, radius) {
  const positions = new Float32Array(
    count * 3
  );

  const goldenAngle =
    Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y =
      1 -
      (i /
        Math.max(count - 1, 1)) *
        2;

    const ringRadius = Math.sqrt(
      Math.max(1 - y * y, 0)
    );

    const theta = goldenAngle * i;

    positions[i * 3] =
      Math.cos(theta) *
      ringRadius *
      radius;

    positions[i * 3 + 1] =
      y * radius;

    positions[i * 3 + 2] =
      Math.sin(theta) *
      ringRadius *
      radius;
  }

  return positions;
}

/* =========================================================
   PARTICLE HALO
   ========================================================= */

function ParticleHalo() {
  const pointsRef = useRef(null);

  const positions = useMemo(
    () => fibonacciSphere(80, 3.25),
    []
  );

  const geometry = useMemo(() => {
    const geometry =
      new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        positions,
        3
      )
    );

    return geometry;
  }, [positions]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;

    pointsRef.current.rotation.y +=
      delta * 0.018;
  });

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
    >
      <pointsMaterial
        color={BRAND.violetSoft}
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.58}
        depthWrite={false}
      />
    </points>
  );
}

/* =========================================================
   CORE ORB
   ========================================================= */

function CoreOrb() {
  const materialRef = useRef(null);

  useFrame((state) => {
    if (!materialRef.current) return;

    materialRef.current.distort =
      0.18 +
      Math.sin(
        state.clock.elapsedTime * 0.55
      ) *
        0.035;
  });

  return (
    <mesh>
      <icosahedronGeometry
        args={[1.1, 3]}
      />

      <MeshDistortMaterial
        ref={materialRef}
        color={BRAND.violet}
        emissive={BRAND.violetDeep}
        emissiveIntensity={0.55}
        roughness={0.28}
        metalness={0.12}
        distort={0.18}
        speed={0.9}
      />
    </mesh>
  );
}

/* =========================================================
   CORE SHELL
   ========================================================= */

function CoreShell() {
  const meshRef = useRef(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.y -=
      delta * 0.04;

    meshRef.current.rotation.x +=
      delta * 0.015;
  });

  return (
    <mesh
      ref={meshRef}
      scale={1.52}
    >
      <icosahedronGeometry
        args={[1.1, 1]}
      />

      <meshBasicMaterial
        color={BRAND.growth}
        wireframe
        transparent
        opacity={0.18}
      />
    </mesh>
  );
}

/* =========================================================
   ORBIT RINGS
   ========================================================= */

function OrbitRings() {
  const ringA = useRef(null);
  const ringB = useRef(null);

  useFrame((_, delta) => {
    if (ringA.current) {
      ringA.current.rotation.z +=
        delta * 0.06;
    }

    if (ringB.current) {
      ringB.current.rotation.z -=
        delta * 0.045;
    }
  });

  return (
    <>
      <group
        ref={ringA}
        rotation={[
          Math.PI / 2.4,
          0.3,
          0,
        ]}
      >
        <mesh>
          <torusGeometry
            args={[
              1.95,
              0.007,
              8,
              72,
            ]}
          />

          <meshBasicMaterial
            color={BRAND.violetSoft}
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>

      <group
        ref={ringB}
        rotation={[
          Math.PI / 1.8,
          -0.4,
          0.6,
        ]}
      >
        <mesh>
          <torusGeometry
            args={[
              2.38,
              0.006,
              8,
              72,
            ]}
          />

          <meshBasicMaterial
            color={BRAND.growth}
            transparent
            opacity={0.28}
          />
        </mesh>
      </group>
    </>
  );
}

/* =========================================================
   ORBITING CARD
   ========================================================= */

function OrbitingCard({
  angleOffset,
  radius,
  title,
  value,
}) {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current) return;

    const angle =
      angleOffset +
      state.clock.elapsedTime *
        0.095;

    groupRef.current.position.x =
      Math.cos(angle) * radius;

    groupRef.current.position.z =
      Math.sin(angle) *
      radius *
      0.3;

    groupRef.current.position.y =
      Math.sin(
        angle * 0.65 +
          angleOffset
      ) * 0.38;

    groupRef.current.lookAt(
      0,
      groupRef.current.position.y,
      0
    );
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={1}
        rotationIntensity={0.05}
        floatIntensity={0.2}
      >
        <RoundedBox
          args={[
            1.18,
            0.6,
            0.07,
          ]}
          radius={0.08}
          smoothness={3}
        >
          <meshStandardMaterial
            color={BRAND.inkRaised}
            transparent
            opacity={0.92}
            roughness={0.4}
            metalness={0.1}
          />
        </RoundedBox>

        <Text
          position={[
            0,
            0.115,
            0.075,
          ]}
          fontSize={0.085}
          maxWidth={1}
          anchorX="center"
          anchorY="middle"
        >
          {title}

          <meshBasicMaterial
            color="#d0d2e3"
          />
        </Text>

        <Text
          position={[
            0,
            -0.11,
            0.075,
          ]}
          fontSize={0.18}
          anchorX="center"
          anchorY="middle"
        >
          {value}

          <meshBasicMaterial
            color={BRAND.white}
          />
        </Text>
      </Float>
    </group>
  );
}

/* =========================================================
   RESPONSIVE SCALE
   ========================================================= */

function ResponsiveSceneScale({
  children,
}) {
  const { viewport } = useThree();

  const scale = useMemo(() => {
    const width = viewport.width;

    if (width < 3.8) {
      return 0.58;
    }

    if (width < 4.8) {
      return 0.68;
    }

    if (width < 6) {
      return 0.78;
    }

    if (width < 8) {
      return 0.9;
    }

    return 1;
  }, [viewport.width]);

  return (
    <group scale={scale}>
      {children}
    </group>
  );
}

/* =========================================================
   LIFE OS CORE
   ========================================================= */

function LifeOSCore() {
  const groupRef = useRef(null);

  const { t } =
    useLanguage();

  useFrame((state) => {
    if (!groupRef.current) return;

    const time =
      state.clock.elapsedTime;

    groupRef.current.rotation.y =
      time * 0.065;

    groupRef.current.rotation.x =
      Math.sin(time * 0.25) *
      0.025;
  });

  return (
    <group ref={groupRef}>
      <ParticleHalo />

      <OrbitRings />

      <CoreShell />

      <CoreOrb />

      {/* BRAND */}

      <Text
        position={[0, 1.78, 0]}
        fontSize={0.21}
        maxWidth={2.3}
        anchorX="center"
        anchorY="middle"
      >
        {t(
          "threeD.lifeGrowth"
        )}

        <meshBasicMaterial
          color={BRAND.white}
        />
      </Text>

      <Text
        position={[0, 1.53, 0]}
        fontSize={0.095}
        anchorX="center"
        anchorY="middle"
      >
        {t(
          "threeD.personalLifeOS"
        )}

        <meshBasicMaterial
          color={BRAND.muted}
        />
      </Text>

      {/* CARDS */}

      <OrbitingCard
        angleOffset={0}
        radius={2.65}
        title={t(
          "threeD.goals"
        )}
        value="72%"
      />

      <OrbitingCard
        angleOffset={
          Math.PI / 2
        }
        radius={2.65}
        title={t(
          "threeD.habits"
        )}
        value="84%"
      />

      <OrbitingCard
        angleOffset={Math.PI}
        radius={2.65}
        title={t(
          "threeD.today"
        )}
        value="63%"
      />

      <OrbitingCard
        angleOffset={
          (3 * Math.PI) / 2
        }
        radius={2.65}
        title={t(
          "threeD.progress"
        )}
        value="+18%"
      />

      {/* MAIN VALUE */}

      <Text
        position={[
          0,
          0,
          1.0,
        ]}
        fontSize={0.46}
        anchorX="center"
        anchorY="middle"
      >
        63%

        <meshBasicMaterial
          color={BRAND.white}
        />
      </Text>

      <Text
        position={[
          0,
          -0.36,
          1.0,
        ]}
        fontSize={0.09}
        anchorX="center"
        anchorY="middle"
      >
        {t(
          "threeD.dailyProgress"
        )}

        <meshBasicMaterial
          color="#999cb2"
        />
      </Text>

      <Text
        position={[
          0,
          -1.98,
          0,
        ]}
        fontSize={0.11}
        anchorX="center"
        anchorY="middle"
      >
        {t(
          "threeD.buildTrackGrow"
        )}

        <meshBasicMaterial
          color="#a5a7c0"
        />
      </Text>
    </group>
  );
}

/* =========================================================
   WEBGL CONTEXT MONITOR
   ========================================================= */

function WebGLContextMonitor({
  onLost,
}) {
  const { gl } =
    useThree();

  useEffect(() => {
    const canvas =
      gl.domElement;

    const handleContextLost =
      (event) => {
        event.preventDefault();

        console.warn(
          "Life Growth: WebGL context lost."
        );

        onLost();
      };

    const handleContextRestored =
      () => {
        console.info(
          "Life Growth: WebGL context restored."
        );
      };

    canvas.addEventListener(
      "webglcontextlost",
      handleContextLost,
      false
    );

    canvas.addEventListener(
      "webglcontextrestored",
      handleContextRestored,
      false
    );

    return () => {
      canvas.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );

      canvas.removeEventListener(
        "webglcontextrestored",
        handleContextRestored
      );
    };
  }, [gl, onLost]);

  return null;
}

/* =========================================================
   HERO SCENE
   ========================================================= */

function HeroScene({
  onContextLost,
}) {
  return (
    <Canvas
      camera={{
        position: [
          0,
          0,
          8.4,
        ],
        fov: 40,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 1]}
      gl={{
        antialias: true,
        alpha: true,

        /*
         * "default" is safer than forcing
         * high-performance GPU mode.
         */
        powerPreference:
          "default",

        toneMapping:
          THREE.ACESFilmicToneMapping,

        toneMappingExposure: 1,
      }}
      frameloop="always"
      performance={{
        min: 0.5,
        max: 1,
        debounce: 200,
      }}
    >
      <WebGLContextMonitor
        onLost={onContextLost}
      />

      {/* LIGHTING */}

      <ambientLight
        intensity={0.65}
      />

      <directionalLight
        position={[
          4,
          5,
          6,
        ]}
        intensity={2}
        color={
          BRAND.violetSoft
        }
      />

      <directionalLight
        position={[
          -4,
          -2,
          4,
        ]}
        intensity={1.1}
        color={BRAND.growth}
      />

      <pointLight
        position={[
          0,
          0,
          4,
        ]}
        intensity={2.5}
        color="#ffffff"
      />

      {/* SCENE */}

      <Float
        speed={0.55}
        rotationIntensity={0.04}
        floatIntensity={0.15}
      >
        <ResponsiveSceneScale>
          <LifeOSCore />
        </ResponsiveSceneScale>
      </Float>
    </Canvas>
  );
}

/* =========================================================
   FALLBACK
   ========================================================= */

function HeroSceneFallback() {
  const { t } =
    useLanguage();

  return (
    <div className="hero-3d-fallback">
      <div className="hero-3d-fallback-panel">
        <LogoMark size={44} />

        <strong>
          {t(
            "threeD.lifeGrowth"
          )}
        </strong>

        <span>
          {t(
            "threeD.personalLifeOS"
          )}
        </span>

        <div className="hero-3d-fallback-readout">
          63%
        </div>

        <span>
          {t(
            "threeD.dailyProgress"
          )}
        </span>
      </div>
    </div>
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
        {t(
          "common.language"
        )}
      </label>

      <select
        id="landing-language-select"
        value={language}
        onChange={(event) =>
          setLanguage(
            event.target.value
          )
        }
        className="landing-language-select"
        aria-label={t(
          "common.language"
        )}
      >
        <option value="en">
          🇬🇧{" "}
          {languageNames.en}
        </option>

        <option value="om">
          🟢{" "}
          {languageNames.om}
        </option>

        <option value="am">
          🇪🇹{" "}
          {languageNames.am}
        </option>
      </select>
    </div>
  );
}

/* =========================================================
   REVEAL WRAPPER
   ========================================================= */

function Reveal({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}) {
  const [
    ref,
    visible,
  ] = useReveal();

  const classes = [
    "reveal",
    visible
      ? "is-visible"
      : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      ref={ref}
      className={classes}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* =========================================================
   LANDING PAGE
   ========================================================= */

export default function Landing() {
  const { t } =
    useLanguage();

  const prefersReducedMotion =
    usePrefersReducedMotion();

  const [
    canRender3D,
    setCanRender3D,
  ] = useState(false);

  const [
    contextLost,
    setContextLost,
  ] = useState(false);

  useEffect(() => {
    const timer =
      window.setTimeout(() => {
        setCanRender3D(
          isWebGLAvailable()
        );
      }, 100);

    return () =>
      window.clearTimeout(
        timer
      );
  }, []);

  const handleContextLost =
    useMemo(
      () => () => {
        setContextLost(true);
      },
      []
    );

  return (
    <div className="landing-page">
      {/* ===================================================
          SKIP LINK
          =================================================== */}

      <a
        href="#main-content"
        className="skip-link"
      >
        {t(
          "common.skipToContent"
        ) ?? "Skip to content"}
      </a>

      {/* ===================================================
          NAVBAR
          =================================================== */}

      <nav
        className="landing-navbar"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="landing-logo"
          aria-label="Life Growth home"
        >
          <div className="landing-logo-mark">
            <LogoMark />
          </div>

          <div className="landing-logo-text">
            <strong>
              LIFE GROWTH
            </strong>

            <span>
              {t(
                "landing.personalLifeOS"
              )}
            </span>
          </div>
        </Link>

        <div className="landing-nav-links">
          <a href="#features">
            {t(
              "landing.oneSystem"
            )}
          </a>

          <a href="#how-it-works">
            {t(
              "landing.system"
            )}
          </a>

          <a href="#philosophy">
            {t(
              "landing.philosophyLabel"
            )}
          </a>
        </div>

        <div className="landing-navbar-actions">
          <LanguageSelector />

          <Link
            to="/dashboard"
            className="landing-nav-button"
          >
            {t(
              "common.openLifeOS"
            )}
          </Link>
        </div>
      </nav>

      <main id="main-content">
        {/* =================================================
            HERO
            ================================================= */}

        <section className="landing-hero">
          <div className="hero-content">
            <div className="hero-badge">
              <span />

              {t(
                "landing.badge"
              )}
            </div>

            <h1>
              {t(
                "landing.heroTitle1"
              )}

              <br />

              <span>
                {t(
                  "landing.heroTitle2"
                )}
              </span>
            </h1>

            <p className="hero-description">
              {t(
                "landing.heroDescription"
              )}
            </p>

            <div className="hero-actions">
              <Link
                to="/dashboard"
                className="hero-primary-button"
              >
                <span>
                  {t(
                    "common.startBuilding"
                  )}
                </span>

                <span aria-hidden="true">
                  →
                </span>
              </Link>

              <a
                href="#features"
                className="hero-secondary-button"
              >
                {t(
                  "common.exploreLifeOS"
                )}
              </a>
            </div>

            <div
              className="hero-trust"
              aria-label="Life Growth process"
            >
              <div>
                <strong>
                  01
                </strong>

                <span>
                  {t(
                    "landing.plan"
                  )}
                </span>
              </div>

              <div>
                <strong>
                  02
                </strong>

                <span>
                  {t(
                    "landing.execute"
                  )}
                </span>
              </div>

              <div>
                <strong>
                  03
                </strong>

                <span>
                  {t(
                    "landing.grow"
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* =================================================
              3D HERO
              ================================================= */}

          <div
            className="hero-3d"
            aria-hidden="true"
          >
            <div className="hero-3d-glow" />

            <div className="hero-3d-canvas">
              {prefersReducedMotion ||
              !canRender3D ||
              contextLost ? (
                <HeroSceneFallback />
              ) : (
                <SceneErrorBoundary
                  fallback={
                    <HeroSceneFallback />
                  }
                >
                  <Suspense
                    fallback={
                      <HeroSceneFallback />
                    }
                  >
                    <HeroScene
                      onContextLost={
                        handleContextLost
                      }
                    />
                  </Suspense>
                </SceneErrorBoundary>
              )}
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
          <Reveal className="section-intro">
            <span>
              {t(
                "landing.oneSystem"
              )}
            </span>

            <h2>
              {t(
                "landing.everythingTitle1"
              )}

              <br />

              {t(
                "landing.everythingTitle2"
              )}
            </h2>

            <p>
              {t(
                "landing.everythingDescription"
              )}
            </p>
          </Reveal>

          <div className="feature-grid">
            <Reveal
              as="article"
              className="feature-card"
            >
              <FeatureContent
                icon="◈"
                title={t(
                  "landing.features.vision.title"
                )}
                description={t(
                  "landing.features.vision.description"
                )}
              />
            </Reveal>

            <Reveal
              as="article"
              className="feature-card"
            >
              <FeatureContent
                icon="◎"
                title={t(
                  "landing.features.goals.title"
                )}
                description={t(
                  "landing.features.goals.description"
                )}
              />
            </Reveal>

            <Reveal
              as="article"
              className="feature-card"
            >
              <FeatureContent
                icon="▣"
                title={t(
                  "landing.features.planner.title"
                )}
                description={t(
                  "landing.features.planner.description"
                )}
              />
            </Reveal>

            <Reveal
              as="article"
              className="feature-card"
            >
              <FeatureContent
                icon="↻"
                title={t(
                  "landing.features.habits.title"
                )}
                description={t(
                  "landing.features.habits.description"
                )}
              />
            </Reveal>

            <Reveal
              as="article"
              className="feature-card"
            >
              <FeatureContent
                icon="📚"
                title={t(
                  "landing.features.learning.title"
                )}
                description={t(
                  "landing.features.learning.description"
                )}
              />
            </Reveal>

            <Reveal
              as="article"
              className="feature-card"
            >
              <FeatureContent
                icon="↗"
                title={t(
                  "landing.features.progress.title"
                )}
                description={t(
                  "landing.features.progress.description"
                )}
              />
            </Reveal>
          </div>
        </section>

        {/* =================================================
            HOW IT WORKS
            ================================================= */}

        <section
          className="how-section"
          id="how-it-works"
        >
          <Reveal className="how-header">
            <span>
              {t(
                "landing.system"
              )}
            </span>

            <h2>
              {t(
                "landing.systemTitle"
              )}
            </h2>
          </Reveal>

          <div className="steps">
            <Reveal
              as="article"
              className="step-card"
            >
              <StepContent
                number="01"
                title={t(
                  "landing.steps.plan.title"
                )}
                text={t(
                  "landing.steps.plan.text"
                )}
              />
            </Reveal>

            <Reveal
              as="article"
              className="step-card"
            >
              <StepContent
                number="02"
                title={t(
                  "landing.steps.execute.title"
                )}
                text={t(
                  "landing.steps.execute.text"
                )}
              />
            </Reveal>

            <Reveal
              as="article"
              className="step-card"
            >
              <StepContent
                number="03"
                title={t(
                  "landing.steps.review.title"
                )}
                text={t(
                  "landing.steps.review.text"
                )}
              />
            </Reveal>

            <Reveal
              as="article"
              className="step-card"
            >
              <StepContent
                number="04"
                title={t(
                  "landing.steps.grow.title"
                )}
                text={t(
                  "landing.steps.grow.text"
                )}
              />
            </Reveal>
          </div>
        </section>

        {/* =================================================
            PHILOSOPHY
            ================================================= */}

        <section
          className="philosophy-section"
          id="philosophy"
        >
          <Reveal className="philosophy-card">
            <span>
              {t(
                "landing.philosophyLabel"
              )}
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
          </Reveal>
        </section>

        {/* =================================================
            CTA
            ================================================= */}

        <Reveal
          as="section"
          className="landing-cta"
        >
          <span>
            {t(
              "landing.nextChapter"
            )}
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
              {t(
                "common.enterLifeGrowth"
              )}
            </span>

            <span aria-hidden="true">
              →
            </span>
          </Link>
        </Reveal>
      </main>

      {/* =================================================
          FOOTER
          ================================================= */}

      <footer className="landing-footer">
        <div>
          ©{" "}
          {new Date().getFullYear()}{" "}
          Life Growth
        </div>

        <div>
          {t(
            "landing.footer"
          )}
        </div>
      </footer>
    </div>
  );
}

/* =========================================================
   FEATURE CONTENT
   ========================================================= */

function FeatureContent({
  icon,
  title,
  description,
}) {
  return (
    <>
      <div
        className="feature-icon"
        aria-hidden="true"
      >
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>
    </>
  );
}

/* =========================================================
   STEP CONTENT
   ========================================================= */

function StepContent({
  number,
  title,
  text,
}) {
  return (
    <>
      <span
        className="step-number"
        aria-hidden="true"
      >
        {number}
      </span>

      <h3>{title}</h3>

      <p>{text}</p>
    </>
  );
}