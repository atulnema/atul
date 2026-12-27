// Extruded 3D "7", drawn from timeline time only
import * as THREE from "three";
export function makeSeven(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(1080, 1100, false); 
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1080 / 1100, 0.1, 100); cam.position.set(0, 0, 12);
  const sh = new THREE.Shape(); [[-1.75, 2.35], [1.78, 2.35], [1.78, 1.42], [-0.32, -2.35], [-1.5, -2.35], [0.5, 1.32], [-1.75, 1.32]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: 1.15, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.09, bevelSegments: 5, curveSegments: 6 }); g.translate(0, 0, -0.6);
  // Small studio environment: soft boxes for reflections
  const env = new THREE.Scene(); env.background = new THREE.Color(0x05080f);
  const boxl = (c, i, w, hh, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  boxl(0xffffff, 6, 7, 3, -3, 6, 5); boxl(0x28d7ff, 7, 2, 9, 8, 0, 1); boxl(0x397bff, 6, 3, 9, -8, -1, 0); boxl(0x865dff, 4, 9, 2, 0, -7, 3); boxl(0xffffff, 2.2, 5, 5, 2, 1, 10);
  const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(env, 0.03).texture;
  const gc = document.createElement("canvas"); gc.width = 8; gc.height = 256; const gx = gc.getContext("2d"), gr = gx.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.45, "#d9f5ff"); gr.addColorStop(1, "#28D7FF"); gx.fillStyle = gr; gx.fillRect(0, 0, 8, 256);
  const tex = new THREE.CanvasTexture(gc); tex.colorSpace = THREE.SRGBColorSpace; tex.repeat.set(1 / 5, 1 / 5); tex.offset.set(0.5, 0.5);
  const face = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.42, metalness: 0.0, roughness: 0.22 }), side = new THREE.MeshStandardMaterial({ color: 0x2a6bff, metalness: 0.78, roughness: 0.24, emissive: 0x0b2f9a, emissiveIntensity: 0.55 });
  const m = new THREE.Mesh(g, [face, side]); sc.add(m);
  const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(-4, 6, 8); sc.add(key); const rim = new THREE.PointLight(0x28d7ff, 60); rim.position.set(5, 1, 2); sc.add(rim);
  return ({ scale, ry, rx, x = 0, y = 0, z = 0 }) => { m.scale.setScalar(Math.max(scale, 1e-4)); m.rotation.set(rx, ry, 0); m.position.set(x, y, z); r.render(sc, cam); };
}
