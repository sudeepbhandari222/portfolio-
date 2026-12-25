import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { L, FLOOR } from '../timeline.js';
import { store } from '../store.js';

const SW = 512;
const SH = 900;
const RES = 1.6; // supersampled screens

function drawPlayground(g, t) {
  g.fillStyle = '#0b0b0c';
  g.fillRect(0, 0, SW, SH);
  g.font = '500 18px "JetBrains Mono"';
  g.fillStyle = 'rgba(255,255,255,.45)';
  g.fillText('GRASSP  HUB', 48, 70);
  g.fillText('● LIVE', SW - 130, 70);

  // live sketch canvas frame
  const dx = 48, dy = 110, dw = SW - 96, dh = 430;
  g.fillStyle = '#121214';
  g.fillRect(dx, dy, dw, dh);
  g.strokeStyle = 'rgba(255,255,255,.12)';
  g.strokeRect(dx + 0.5, dy + 0.5, dw, dh);

  // subtle canvas grid
  g.strokeStyle = 'rgba(255,255,255,.04)';
  for (let x = dx + 42; x < dx + dw; x += 42) {
    g.beginPath();
    g.moveTo(x, dy);
    g.lineTo(x, dy + dh);
    g.stroke();
  }
  for (let y = dy + 42; y < dy + dh; y += 42) {
    g.beginPath();
    g.moveTo(dx, y);
    g.lineTo(dx + dw, y);
    g.stroke();
  }

  // animated multiplayer brush stroke
  const steps = 64;
  const prog = ((t * 0.35) % 1.25);
  const drawN = Math.min(steps, Math.floor(prog * steps));
  if (drawN > 1) {
    g.strokeStyle = 'rgba(255,255,255,.9)';
    g.lineWidth = 3.5;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    let px = 0, py = 0;
    for (let i = 0; i <= drawN; i++) {
      const u = i / steps;
      const angle = u * Math.PI * 3.2;
      px = dx + dw * 0.5 + Math.sin(angle) * (dw * 0.32) * (0.55 + 0.45 * Math.cos(u * Math.PI));
      py = dy + dh * 0.5 + Math.cos(angle * 0.75) * (dh * 0.3);
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
    const gr = g.createRadialGradient(px, py, 0, px, py, 20);
    gr.addColorStop(0, 'rgba(255,255,255,.95)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(px - 20, py - 20, 40, 40);
  }

  // 3 game mode pills
  const modes = ['SKETCH', 'IMPOSTER', 'UNO'];
  modes.forEach((m, i) => {
    const active = Math.floor(t * 0.6) % 3 === i;
    const mx = 48 + i * 142;
    const my = 574;
    g.fillStyle = active ? 'rgba(255,255,255,.92)' : '#141417';
    g.fillRect(mx, my, 128, 36);
    g.strokeStyle = 'rgba(255,255,255,.16)';
    g.strokeRect(mx + 0.5, my + 0.5, 128, 36);
    g.font = '500 13px "JetBrains Mono"';
    g.fillStyle = active ? '#0b0b0c' : 'rgba(255,255,255,.65)';
    g.textAlign = 'center';
    g.fillText(m, mx + 64, my + 23);
  });

  // realtime room footer
  g.fillStyle = '#fff';
  g.font = '300 44px "Inter Tight"';
  g.fillText('Socket.IO', SW / 2, 725);
  g.font = 'italic 400 38px "Instrument Serif"';
  g.fillStyle = 'rgba(255,255,255,.6)';
  g.fillText('2–10 players live', SW / 2, 775);
  g.font = '500 13px "JetBrains Mono"';
  g.fillStyle = 'rgba(255,255,255,.42)';
  g.fillText('ROOM  SYNC  ·  CANVAS', SW / 2, 822);
  g.textAlign = 'left';
}

function drawHealth(g, t) {
  g.fillStyle = '#0b0b0c';
  g.fillRect(0, 0, SW, SH);
  g.font = '500 18px "JetBrains Mono"';
  g.fillStyle = 'rgba(255,255,255,.45)';
  g.fillText('SWASTHYA  AI', 48, 70);
  g.fillText('● CARE', SW - 125, 70);

  // vitals card
  const dx = 48, dy = 110, dw = SW - 96, dh = 460;
  g.fillStyle = '#121214';
  g.fillRect(dx, dy, dw, dh);
  g.strokeStyle = 'rgba(255,255,255,.1)';
  g.strokeRect(dx + 0.5, dy + 0.5, dw, dh);

  // sweeping ECG waveform
  const midY = dy + 200;
  const scanX = dx + ((t * 0.28) % 1) * dw;
  g.lineWidth = 2.5;
  g.strokeStyle = 'rgba(255,255,255,.88)';
  g.beginPath();
  for (let x = 0; x <= dw; x += 4) {
    const px = dx + x;
    const phase = ((x / dw) * 2.5 + t * 0.35) % 1;
    let y = 0;
    if (phase > 0.42 && phase < 0.48) y = -18;
    else if (phase >= 0.48 && phase < 0.52) y = 26;
    else if (phase >= 0.52 && phase < 0.57) y = -74;
    else if (phase >= 0.57 && phase < 0.62) y = 38;
    else if (phase >= 0.65 && phase < 0.74) y = -14 * Math.sin(((phase - 0.65) / 0.09) * Math.PI);
    const fade = Math.max(0.15, 1 - Math.abs(px - scanX) / (dw * 0.65));
    if (x === 0) g.moveTo(px, midY + y * fade);
    else g.lineTo(px, midY + y * fade);
  }
  g.stroke();

  // status bars
  for (let i = 0; i < 4; i++) {
    const by = dy + 320 + i * 28;
    const bw = (0.4 + 0.45 * (0.5 + 0.5 * Math.sin(t + i * 1.3))) * (dw - 70);
    g.fillStyle = 'rgba(255,255,255,.1)';
    g.fillRect(dx + 35, by, dw - 70, 6);
    g.fillStyle = 'rgba(255,255,255,.7)';
    g.fillRect(dx + 35, by, bw, 6);
  }

  // care index ring
  const cx = SW / 2, cy = 730, r = 72;
  const v = 0.94 * (0.5 - 0.5 * Math.cos(Math.min(1, (t % 6) / 2.2) * Math.PI));
  g.lineWidth = 8;
  g.strokeStyle = 'rgba(255,255,255,.08)';
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = '#f2f2f4';
  g.lineCap = 'round';
  g.beginPath();
  g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + v * Math.PI * 2);
  g.stroke();
  g.fillStyle = '#fff';
  g.font = '300 50px "Inter Tight"';
  g.textAlign = 'center';
  g.fillText(String(Math.round(v * 100)), cx, cy + 14);
  g.font = '500 13px "JetBrains Mono"';
  g.fillStyle = 'rgba(255,255,255,.45)';
  g.fillText('SANJEEVAN  AI', cx, cy + 40);
  g.textAlign = 'left';
}

function drawKishan(g, t) {
  g.fillStyle = '#0b0b0c';
  g.fillRect(0, 0, SW, SH);
  g.font = '500 18px "JetBrains Mono"';
  g.fillStyle = 'rgba(255,255,255,.45)';
  g.fillText('KISHAN  SATHI', 48, 70);
  g.fillText('IVR 55555', SW - 150, 70);

  // Dual-access frame: Web + Keypad Phone IVR
  const dx = 48, dy = 110, dw = SW - 96, dh = 460;
  g.fillStyle = '#121214';
  g.fillRect(dx, dy, dw, dh);
  g.strokeStyle = 'rgba(255,255,255,.1)';
  g.strokeRect(dx + 0.5, dy + 0.5, dw, dh);

  // Keypad phone silhouette (3x4 grid)
  const kw = 160, kh = 270;
  const kx = SW / 2 - kw / 2, ky = dy + 56;
  g.strokeStyle = 'rgba(255,255,255,.24)';
  g.lineWidth = 2;
  g.strokeRect(kx, ky, kw, kh);
  g.fillStyle = 'rgba(255,255,255,.08)';
  g.fillRect(kx + 18, ky + 18, kw - 36, 54);
  g.font = '500 13px "JetBrains Mono"';
  g.fillStyle = 'rgba(255,255,255,.85)';
  g.textAlign = 'center';
  g.fillText('DIAL 55555', SW / 2, ky + 50);

  const activeKey = Math.floor(t * 2.2) % 12;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const idx = r * 3 + c;
      const bx = kx + 22 + c * 42;
      const by = ky + 92 + r * 40;
      const lit = idx === activeKey;
      g.fillStyle = lit ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.14)';
      g.fillRect(bx, by, 32, 26);
    }
  }

  // Sync wave between Keypad & Web
  const sy = dy + 382;
  g.strokeStyle = 'rgba(255,255,255,.55)';
  g.lineWidth = 2;
  g.beginPath();
  for (let x = 0; x <= dw - 80; x += 6) {
    const px = dx + 40 + x;
    const py = sy + Math.sin(x * 0.04 - t * 3) * 12;
    if (x === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.stroke();

  g.font = '300 42px "Inter Tight"';
  g.fillStyle = '#fff';
  g.fillText('Web + Keypad', SW / 2, 725);
  g.font = 'italic 400 36px "Instrument Serif"';
  g.fillStyle = 'rgba(255,255,255,.6)';
  g.fillText('accessible agri-market', SW / 2, 775);
  g.font = '500 13px "JetBrains Mono"';
  g.fillStyle = 'rgba(255,255,255,.42)';
  g.fillText('HISSAN  HACKATHON  2083', SW / 2, 822);
  g.textAlign = 'left';
}

const DRAW = [drawPlayground, drawHealth, drawKishan];

function Monolith({ i, pos }) {
  const root = useRef();
  const body = useRef();
  const { canvas, tex } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = SW * RES;
    c.height = SH * RES;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return { canvas: c, tex: t };
  }, []);
  const ctx = useMemo(() => {
    const g = canvas.getContext('2d');
    g.setTransform(RES, 0, 0, RES, 0, 0);
    return g;
  }, [canvas]);
  const shot = useMemo(() => store.tl.shots[store.tl.index[`work${i}`]], [i]);
  const yaw = useMemo(() => Math.atan2(shot.pos.x - pos.x, shot.pos.z - pos.z), [shot, pos]);
  const beamMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: { uO: { value: 0.0 } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} ',
        fragmentShader:
          'varying vec2 vUv; uniform float uO; void main(){ float a = pow(vUv.y,2.2)*0.13*uO; a*= 0.6+0.4*sin(vUv.x*6.2832*3.0); gl_FragColor=vec4(vec3(1.0),a);} ',
      }),
    []
  );
  let frame = 0;

  useFrame((s) => {
    const d = Math.abs(s.camera.position.z - pos.z);
    root.current.visible = d < 50;
    if (!root.current.visible) return;
    const t = s.clock.elapsedTime;
    if (d < 32 && frame++ % 2 === 0) {
      DRAW[i](ctx, t);
      tex.needsUpdate = true;
    }
    body.current.position.y = Math.sin(t * 0.7 + i) * 0.06;
    body.current.rotation.y = yaw + Math.sin(t * 0.35 + i) * 0.05;
    beamMat.uniforms.uO.value = THREE.MathUtils.clamp(1.4 - d / 18, 0.15, 1);
  });

  const W = 2.5, H = 4.3, D = 0.22;
  return (
    <group ref={root} position={[pos.x, 0, pos.z]}>
      <group ref={body}>
        <mesh>
          <boxGeometry args={[W, H, D]} />
          <meshPhysicalMaterial color="#0d0d0f" metalness={0.9} roughness={0.22} clearcoat={1} clearcoatRoughness={0.15} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(W, H, D)]} />
          <lineBasicMaterial color="#cfcfd6" transparent opacity={0.55} />
        </lineSegments>
        <mesh position={[0, 0, D / 2 + 0.004]}>
          <planeGeometry args={[W - 0.16, H - 0.16]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
      {/* light shaft from above */}
      <mesh position={[0, FLOOR + 6.5, 0]} material={beamMat}>
        <cylinderGeometry args={[0.35, 2.6, 13, 32, 1, true]} />
      </mesh>
      <spotLight position={[0, 7, 1.5]} angle={0.45} penumbra={0.9} intensity={60} distance={16} color="#e6e6ee" />
    </group>
  );
}

export default function Gallery() {
  return (
    <>
      {L.m.map((p, i) => (
        <Monolith key={i} i={i} pos={p} />
      ))}
    </>
  );
}
