import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Stars } from "@react-three/drei";
import * as THREE from "three";
import { pointer, startPointerTracking } from "../pointer.js";

const damp = THREE.MathUtils.damp;
const clamp = THREE.MathUtils.clamp;

// How the robot reacts in each section
const MOODS = {
  home:     { color: "#00e5ff", eye: 1.0,  tilt: 0.0,   lean: 0, wave: 0, bob: 1 },
  about:    { color: "#4ade80", eye: 0.85, tilt: 0.28,  lean: 0, wave: 0, bob: 0.4 },
  projects: { color: "#7c5cff", eye: 1.4,  tilt: 0.0,   lean: 1, wave: 0, bob: 1 },
  contact:  { color: "#ff8a3d", eye: 1.1,  tilt: -0.15, lean: 0, wave: 1, bob: 2 },
};

const TARGET_Z = 3; // plane in front of the robot where the cursor is projected

function Robot() {
  const root = useRef();
  const head = useRef();
  const eyeL = useRef();
  const eyeR = useRef();
  const pupilL = useRef();
  const pupilR = useRef();
  const armL = useRef();
  const armR = useRef();
  const light = useRef();
  const antenna = useRef();

  const glow = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#00e5ff",
        emissive: "#00e5ff",
        emissiveIntensity: 2,
      }),
    []
  );

  const st = useRef({
    eye: 1, tilt: 0, lean: 0, wave: 0, bob: 1,
    blink: 1, blinkAt: 2, blinkEnd: 0,
    color: new THREE.Color("#00e5ff"),
  });

  const tmp = useMemo(
    () => ({
      ndc: new THREE.Vector3(),
      dir: new THREE.Vector3(),
      target: new THREE.Vector3(),
      hp: new THREE.Vector3(),
      local: new THREE.Vector3(),
      moodColor: new THREE.Color(),
    }),
    []
  );

  useFrame(({ camera, clock, size, viewport }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    const s = st.current;
    const mood = MOODS[pointer.section] || MOODS.home;

    // ---- 1. smoothly blend into the current section's mood ----
    s.eye = damp(s.eye, mood.eye, 5, dt);
    s.tilt = damp(s.tilt, mood.tilt, 5, dt);
    s.lean = damp(s.lean, mood.lean, 4, dt);
    s.wave = damp(s.wave, mood.wave, 4, dt);
    s.bob = damp(s.bob, mood.bob, 4, dt);
    s.color.lerp(tmp.moodColor.set(mood.color), 1 - Math.exp(-5 * dt));
    glow.color.copy(s.color);
    glow.emissive.copy(s.color);
    light.current.color.copy(s.color);

    // ---- 2. layout: right side on desktop, top on mobile ----
    const desktop = size.width > 900;
    const tx = desktop ? viewport.width * 0.27 : 0;
    const ty = desktop ? -0.7 : viewport.height * 0.1;
    const sc = desktop ? 1 : 0.6;
    root.current.position.x = damp(root.current.position.x, tx, 4, dt);
    root.current.position.y = ty + Math.sin(t * 1.5) * 0.08 * s.bob;
    root.current.position.z = s.lean * 0.9; // leans toward you on Projects
    const k = damp(root.current.scale.x, sc, 4, dt);
    root.current.scale.setScalar(k);

    // ---- 3. cursor -> real 3D point ----
    tmp.ndc.set(pointer.x, pointer.y, 0.5).unproject(camera);
    tmp.dir.copy(tmp.ndc).sub(camera.position).normalize();
    const dist = (TARGET_Z - camera.position.z) / tmp.dir.z;
    tmp.target.copy(camera.position).addScaledVector(tmp.dir, dist);

    // ---- 4. head tracking (yaw + pitch, clamped, damped) ----
    root.current.updateWorldMatrix(true, true);
    head.current.getWorldPosition(tmp.hp);
    const dx = tmp.target.x - tmp.hp.x;
    const dy = tmp.target.y - tmp.hp.y;
    const dz = tmp.target.z - tmp.hp.z;
    const yaw = clamp(Math.atan2(dx, dz), -1.0, 1.0);
    const pitch = clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -0.6, 0.6);
    head.current.rotation.y = damp(head.current.rotation.y, yaw * 0.85, 6, dt);
    head.current.rotation.x = damp(head.current.rotation.x, pitch * 0.8, 6, dt);
    head.current.rotation.z = damp(
      head.current.rotation.z,
      s.tilt + Math.sin(t * 2) * 0.02 * s.bob,
      5,
      dt
    );

    // ---- 5. eye tracking (pupils move inside the eyeballs) ----
    head.current.updateWorldMatrix(true, false);
    const look = (eye, pupil) => {
      tmp.local.copy(tmp.target);
      head.current.worldToLocal(tmp.local);
      tmp.local.sub(eye.position).normalize();
      tmp.local.z = Math.max(tmp.local.z, 0.45); // never look inside the head
      tmp.local.normalize().multiplyScalar(0.15);
      pupil.position.x = damp(pupil.position.x, tmp.local.x, 14, dt);
      pupil.position.y = damp(pupil.position.y, tmp.local.y, 14, dt);
      pupil.position.z = damp(pupil.position.z, tmp.local.z, 14, dt);
    };
    look(eyeL.current, pupilL.current);
    look(eyeR.current, pupilR.current);

    // ---- 6. blinking + eye size per section ----
    if (t > s.blinkAt) {
      s.blinkEnd = t + 0.12;
      s.blinkAt = t + 2 + Math.random() * 3;
    }
    s.blink = damp(s.blink, t < s.blinkEnd ? 0.08 : 1, 30, dt);
    eyeL.current.scale.set(s.eye, s.eye * s.blink, s.eye);
    eyeR.current.scale.set(s.eye, s.eye * s.blink, s.eye);

    // ---- 7. arms (wave on Contact) + antenna pulse ----
    armR.current.rotation.z = 0.15 + s.wave * (2.4 + Math.sin(t * 9) * 0.35);
    armL.current.rotation.z = -0.15 - Math.sin(t * 1.5) * 0.03;
    antenna.current.scale.setScalar(1 + Math.sin(t * 4) * 0.15 * s.bob);
  });

  const metal = { color: "#cfd3ff", metalness: 0.4, roughness: 0.35 };

  return (
    <group ref={root}>
      <pointLight ref={light} position={[0, 1, 4]} intensity={30} />

      {/* torso */}
      <RoundedBox args={[1.4, 1.5, 0.9]} radius={0.25} smoothness={4}>
        <meshStandardMaterial {...metal} />
      </RoundedBox>
      <mesh position={[0, 0.1, 0.46]}>
        <circleGeometry args={[0.16, 24]} />
        <primitive object={glow} attach="material" />
      </mesh>

      {/* arms */}
      <group ref={armR} position={[0.95, 0.5, 0]}>
        <mesh position={[0, -0.45, 0]}>
          <capsuleGeometry args={[0.13, 0.7, 8, 16]} />
          <meshStandardMaterial {...metal} />
        </mesh>
      </group>
      <group ref={armL} position={[-0.95, 0.5, 0]}>
        <mesh position={[0, -0.45, 0]}>
          <capsuleGeometry args={[0.13, 0.7, 8, 16]} />
          <meshStandardMaterial {...metal} />
        </mesh>
      </group>

      {/* neck */}
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.3, 16]} />
        <meshStandardMaterial color="#6b6f9c" />
      </mesh>

      {/* head (rotates to track the cursor) */}
      <group ref={head} position={[0, 1.55, 0]}>
        <RoundedBox args={[1.5, 1.2, 1.2]} radius={0.25} smoothness={4}>
          <meshStandardMaterial {...metal} />
        </RoundedBox>

        {/* dark visor */}
        <RoundedBox args={[1.25, 0.65, 0.1]} radius={0.1} position={[0, 0.05, 0.6]}>
          <meshStandardMaterial color="#0b0b1a" roughness={0.2} />
        </RoundedBox>

        {/* eyes */}
        <group ref={eyeL} position={[-0.32, 0.05, 0.66]}>
          <mesh>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh ref={pupilL} position={[0, 0, 0.15]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <primitive object={glow} attach="material" />
          </mesh>
        </group>
        <group ref={eyeR} position={[0.32, 0.05, 0.66]}>
          <mesh>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh ref={pupilR} position={[0, 0, 0.15]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <primitive object={glow} attach="material" />
          </mesh>
        </group>

        {/* mouth */}
        <mesh position={[0, -0.32, 0.62]}>
          <boxGeometry args={[0.4, 0.05, 0.05]} />
          <primitive object={glow} attach="material" />
        </mesh>

        {/* ears */}
        {[-0.8, 0.8].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.12, 24]} />
            <meshStandardMaterial color="#6b6f9c" />
          </mesh>
        ))}

        {/* antenna */}
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 8]} />
          <meshStandardMaterial color="#6b6f9c" />
        </mesh>
        <mesh ref={antenna} position={[0, 1.05, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <primitive object={glow} attach="material" />
        </mesh>
      </group>
    </group>
  );
}

export default function RobotScene() {
  useEffect(() => startPointerTracking(), []);

  return (
    <div className="three-bg">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 5, 5]} intensity={1.4} />
        <Stars radius={30} depth={30} count={1500} factor={3} fade speed={1} />
        <Robot />
      </Canvas>
    </div>
  );
}
