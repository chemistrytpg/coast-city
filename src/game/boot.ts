import * as THREE from "three";
import Peer, { type DataConnection } from "peerjs";

export type NetBody = {
  id: string;
  name: string;
  mode: "car" | "foot";
  x: number;
  y: number;
  z: number;
  yaw: number;
  speed: number;
};

type Block = { x: number; z: number; hw: number; hd: number };

const SPAWN = { x: 0, z: 150, yaw: 0 };

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

export function bootViceCoast(root: HTMLElement, presetName?: string) {
  if (root.dataset.booted === "1") return;
  root.dataset.booted = "1";
  root.style.position = "absolute";
  root.style.inset = "0";
  root.style.overflow = "hidden";
  root.style.fontFamily = "'Segoe UI', sans-serif";

  const style = document.createElement("style");
  style.textContent = `
    .vc-gate{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 30%,#1a2348cc,#090c18f2);z-index:5}
    .vc-card{width:min(420px,92vw);padding:28px 26px 22px;border:1px solid #ffffff22;background:#0d1330ee;box-shadow:0 20px 80px #000a;text-align:center;color:#fff}
    .vc-card h1{margin:0;font-weight:800;letter-spacing:6px;font-size:28px}
    .vc-card h1 b{color:#54f4e8}
    .vc-card p{color:#ffffffb0;font-size:14px;line-height:1.45}
    .vc-card label{display:block;text-align:left;font-size:12px;letter-spacing:2px;color:#ffbd75;margin-top:8px}
    .vc-card input{width:100%;margin-top:6px;padding:12px 14px;border-radius:8px;border:1px solid #ffffff33;background:#090c18;color:#fff;font-size:16px}
    .vc-card button,.vc-hud button{background:#54f4e8;color:#071018;border:0;border-radius:8px;padding:12px 16px;font-weight:700;letter-spacing:1px}
    .vc-card button{width:100%;margin-top:14px;font-size:16px}
    .vc-note{font-size:11px;color:#ffffff80;margin-top:10px}
    .vc-hud{position:absolute;inset:0;pointer-events:none;z-index:3;color:#fff}
    .vc-hud button,.vc-hud input{pointer-events:auto}
    .vc-brand{position:absolute;top:16px;left:18px;letter-spacing:4px;font-size:13px;color:#ffffffaa}
    .vc-brand b{color:#54f4e8;font-size:16px}
    .vc-speed{position:absolute;right:18px;bottom:18px;text-align:right;font-weight:900;font-size:64px;line-height:.8}
    .vc-speed small{display:block;font-size:11px;letter-spacing:3px;font-weight:500;color:#ffffff99}
    .vc-hint{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);font-size:11px;letter-spacing:1px;color:#ffffffcc;text-align:center}
    .vc-net{position:absolute;top:16px;right:18px;width:min(260px,70vw);background:#0b1230cc;border:1px solid #ffffff22;padding:10px;border-radius:10px;pointer-events:auto;font-size:12px}
    .vc-net input{width:100%;margin:6px 0;padding:8px;border-radius:6px;border:1px solid #ffffff33;background:#090c18;color:#fff}
    .vc-net .row{display:flex;gap:6px}
    .vc-net .row button{flex:1;padding:8px;font-size:12px}
    .vc-touch{position:absolute;left:12px;bottom:12px;display:none;gap:8px;pointer-events:auto}
    .vc-touch button{width:52px;height:52px;border-radius:12px;background:#ffffff22;color:#fff;border:1px solid #ffffff44;font-weight:800}
    @media (pointer:coarse){.vc-touch{display:flex}.vc-hint{display:none}}
  `;
  root.appendChild(style);

  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none";
  root.appendChild(canvas);

  const hud = document.createElement("div");
  hud.className = "vc-hud";
  hud.innerHTML = `
    <div class="vc-brand"><b>VICE</b> COAST</div>
    <div class="vc-speed"><span id="vc-kmh">000</span><small>KM/H · <span id="vc-mode">AUTO</span></small></div>
    <div class="vc-hint" id="vc-hint">WASD fahren · Shift Nitro · E aussteigen · C Kamera</div>
    <div class="vc-net" id="vc-net">
      <div id="vc-you"></div>
      <div class="row" style="margin-top:8px">
        <button type="button" id="vc-host">Raum hosten</button>
        <button type="button" id="vc-join">Beitreten</button>
      </div>
      <input id="vc-code" placeholder="Raumcode" maxlength="12" autocomplete="off" />
      <div id="vc-status">Solo — Multiplayer ohne Server (PeerJS)</div>
    </div>
    <div class="vc-touch" id="vc-touch">
      <button data-k="KeyA">A</button>
      <button data-k="KeyW">W</button>
      <button data-k="KeyS">S</button>
      <button data-k="KeyD">D</button>
      <button data-k="KeyE">E</button>
    </div>
  `;
  root.appendChild(hud);

  let started = false;
  const youEl = hud.querySelector("#vc-you") as HTMLDivElement;
  const statusEl = hud.querySelector("#vc-status") as HTMLDivElement;

  function showGate() {
    const gate = document.createElement("form");
    gate.className = "vc-gate";
    const saved = localStorage.getItem("vc-name") || "";
    gate.innerHTML = `
      <div class="vc-card">
        <h1><b>VICE</b> COAST</h1>
        <p>Offene Küstenstadt. Gib einen Namen ein — kein Passwort. Du spawnst direkt am Pier.</p>
        <label for="vc-name">BENUTZERNAME</label>
        <input id="vc-name" name="name" maxlength="16" required autocomplete="nickname" placeholder="z. B. Rio" value="${saved.replace(/"/g, "")}" />
        <button type="submit">Start</button>
        <div class="vc-note">Läuft statisch auf GitHub Pages. Räume verbinden sich direkt über PeerJS, ohne Account-Server.</div>
      </div>`;
    gate.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = gate.querySelector("input") as HTMLInputElement;
      const name = (input.value || "").trim().slice(0, 16);
      if (!name) return;
      localStorage.setItem("vc-name", name);
      gate.remove();
      begin(name);
    });
    root.appendChild(gate);
    (gate.querySelector("input") as HTMLInputElement).focus();
  }

  if (presetName) begin(presetName);
  else showGate();

  function begin(name: string) {
    if (started) return;
    started = true;
    youEl.textContent = name;

    const rnd = mulberry32(20261221);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setSize(root.clientWidth, root.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf19b91);
    scene.fog = new THREE.FogExp2(0xf0a09b, 0.00115);
    const camera = new THREE.PerspectiveCamera(68, root.clientWidth / Math.max(1, root.clientHeight), 0.1, 1800);
    scene.add(new THREE.HemisphereLight(0xb9d9ff, 0x68465b, 1.15));
    const sun = new THREE.DirectionalLight(0xffc28c, 3);
    sun.position.set(-180, 240, 120);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = sun.shadow.camera.bottom = -280;
    sun.shadow.camera.right = sun.shadow.camera.top = 280;
    scene.add(sun);

    const mat = (color: number, rough = 0.7, metal = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2200, 2200), mat(0x5d7058));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.35;
    ground.receiveShadow = true;
    scene.add(ground);

    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(2200, 700),
      new THREE.MeshPhysicalMaterial({ color: 0x087d91, roughness: 0.22, metalness: 0.25, clearcoat: 1, transparent: true, opacity: 0.94 }),
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.set(0, -0.2, 620);
    scene.add(ocean);
    const sand = new THREE.Mesh(new THREE.PlaneGeometry(2200, 220), mat(0xe9c69a));
    sand.rotation.x = -Math.PI / 2;
    sand.position.set(0, -0.22, 300);
    scene.add(sand);

    const blocks: Block[] = [];
    const asphalt = mat(0x252b39, 0.95);
    const lineMat = mat(0xe7d6a5);

    function addRoad(x: number, z: number, w: number, d: number) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), asphalt);
      mesh.position.set(x, -0.08, z);
      mesh.receiveShadow = true;
      scene.add(mesh);
      const alongX = w >= d;
      const n = Math.floor((alongX ? w : d) / 18);
      for (let i = -n; i <= n; i++) {
        const dash = new THREE.Mesh(new THREE.BoxGeometry(alongX ? 5 : 0.22, 0.02, alongX ? 0.22 : 5), lineMat);
        dash.position.set(alongX ? x + i * 18 : x, 0.02, alongX ? z : z + i * 18);
        scene.add(dash);
      }
    }

    const avenues = [-360, -180, 0, 180, 360];
    const streets = [-320, -160, 0, 160, 320];
    for (const z of streets) addRoad(0, z, 980, z === 160 ? 34 : 22);
    for (const x of avenues) addRoad(x, -40, 22, 780);
    addRoad(0, 430, 16, 260);

    const pier = new THREE.Mesh(new THREE.BoxGeometry(18, 0.4, 220), mat(0xc4a27a, 0.8));
    pier.position.set(0, 0.2, 470);
    scene.add(pier);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 8; i++) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 3.2, 6), mat(0x6b5344));
        post.position.set(s * 8, 1.2, 380 + i * 26);
        scene.add(post);
      }
    }

    const spawnRing = new THREE.Mesh(
      new THREE.RingGeometry(6, 7.2, 32),
      new THREE.MeshBasicMaterial({ color: 0x54f4e8, side: THREE.DoubleSide }),
    );
    spawnRing.rotation.x = -Math.PI / 2;
    spawnRing.position.set(SPAWN.x, 0.05, SPAWN.z);
    scene.add(spawnRing);
    const spawnSign = makeLabel("SPAWN", "#54f4e8");
    spawnSign.position.set(0, 4.2, SPAWN.z);
    scene.add(spawnSign);

    const facades = [0xefb99e, 0xd7a4a4, 0xb9c3cf, 0xe9d2ac, 0xa8b7c8, 0xf0c7a8];
    for (let gx = -520; gx <= 520; gx += 46) {
      for (let gz = -420; gz <= 240; gz += 46) {
        if (Math.abs(gx % 180) < 28 || Math.abs(gz % 160) < 26) continue;
        if (Math.abs(gx) < 30 && gz > 140) continue;
        const h = 12 + rnd() * (Math.abs(gz) < 80 && Math.abs(gx) < 200 ? 90 : 36);
        const w = 16 + rnd() * 14;
        const d = 16 + rnd() * 14;
        const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(facades[Math.floor(rnd() * facades.length)]!, 0.82));
        b.position.set(gx + (rnd() - 0.5) * 8, h / 2, gz + (rnd() - 0.5) * 8);
        b.castShadow = true;
        b.receiveShadow = true;
        scene.add(b);
        blocks.push({ x: b.position.x, z: b.position.z, hw: w / 2 + 0.8, hd: d / 2 + 0.8 });
        if (rnd() > 0.72) {
          const sign = new THREE.Mesh(
            new THREE.BoxGeometry(w * 0.55, 1.6, 0.4),
            new THREE.MeshBasicMaterial({ color: rnd() > 0.5 ? 0xff4eaa : 0x54f4e8 }),
          );
          sign.position.set(b.position.x, h * 0.72, b.position.z + d / 2 + 0.3);
          scene.add(sign);
        }
      }
    }

    const trunkGeo = new THREE.CylinderGeometry(0.35, 0.55, 8, 6);
    const leafGeo = new THREE.ConeGeometry(1.3, 5, 5);
    const palms: Array<[number, number]> = [];
    for (let x = -500; x <= 500; x += 28) {
      palms.push([x, 210], [x, 250]);
      if (Math.abs(x) > 40) palms.push([x, 140]);
    }
    const trunks = new THREE.InstancedMesh(trunkGeo, mat(0x866044), palms.length);
    const leaves = new THREE.InstancedMesh(leafGeo, mat(0x176c54), palms.length);
    const dummy = new THREE.Object3D();
    palms.forEach(([x, z], i) => {
      dummy.position.set(x, 4, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);
      dummy.position.set(x, 8.2, z);
      dummy.updateMatrix();
      leaves.setMatrixAt(i, dummy.matrix);
    });
    scene.add(trunks, leaves);

    const lampPositions: Array<[number, number]> = [];
    for (const z of streets) {
      for (let x = -480; x <= 480; x += 40) lampPositions.push([x, z + 14]);
    }
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.16, 7, 6), mat(0x38445b, 0.4, 0.6), lampPositions.length);
    const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.35, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffc68c }), lampPositions.length);
    lampPositions.forEach(([x, z], i) => {
      dummy.position.set(x, 3.5, z);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      poles.setMatrixAt(i, dummy.matrix);
      dummy.position.set(x, 7.1, z);
      dummy.updateMatrix();
      heads.setMatrixAt(i, dummy.matrix);
    });
    scene.add(poles, heads);

    function makeCar(color: number) {
      const g = new THREE.Group();
      const paint = mat(color, 0.35, 0.45);
      const glass = new THREE.MeshStandardMaterial({ color: 0x9fd8e6, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.75 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.55, 4.2), paint);
      body.position.y = 0.7;
      body.castShadow = true;
      g.add(body);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.5, 2), glass);
      cabin.position.set(0, 1.15, -0.15);
      g.add(cabin);
      const rubber = mat(0x111111, 0.9);
      for (const sx of [-0.9, 0.9]) {
        for (const sz of [-1.35, 1.35]) {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.28, 12), rubber);
          w.rotation.z = Math.PI / 2;
          w.position.set(sx, 0.38, sz);
          g.add(w);
        }
      }
      const nose = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.1), new THREE.MeshBasicMaterial({ color: 0xc9f9ff }));
      nose.position.set(0, 0.75, 2.12);
      g.add(nose);
      return g;
    }

    function makeWalker(color: number) {
      const g = new THREE.Group();
      const m = mat(color, 0.6);
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.7, 4, 8), m);
      torso.position.y = 1.15;
      torso.castShadow = true;
      g.add(torso);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat(0xffd2b8));
      head.position.y = 1.85;
      g.add(head);
      return g;
    }

    function makeLabel(text: string, color: string) {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 64;
      const g = c.getContext("2d")!;
      g.fillStyle = "rgba(8,10,24,0.55)";
      g.fillRect(0, 0, 256, 64);
      g.fillStyle = color;
      g.font = "bold 36px sans-serif";
      g.textAlign = "center";
      g.fillText(text, 128, 44);
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
      sprite.scale.set(4.2, 1.05, 1);
      return sprite;
    }

    const myColor = 0xff4e9b;
    const car = makeCar(myColor);
    const walker = makeWalker(0x54f4e8);
    walker.visible = false;
    scene.add(car, walker);

    let mode: "car" | "foot" = "car";
    let x = SPAWN.x;
    let z = SPAWN.z;
    let yaw = SPAWN.yaw;
    let speed = 0;
    let nitro = 100;
    let camMode = 0;
    const held = new Set<string>();
    let probe: Set<string> | null = null;
    const active = () => probe ?? held;

    const onDown = (e: KeyboardEvent) => {
      held.add(e.code);
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
      if (e.code === "KeyC") camMode = (camMode + 1) % 3;
    };
    const onUp = (e: KeyboardEvent) => held.delete(e.code);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", () => held.clear());

    hud.querySelectorAll("[data-k]").forEach((btn) => {
      const code = (btn as HTMLElement).dataset.k!;
      const add = (ev: Event) => {
        ev.preventDefault();
        held.add(code);
      };
      const rm = () => held.delete(code);
      btn.addEventListener("pointerdown", add);
      btn.addEventListener("pointerup", rm);
      btn.addEventListener("pointercancel", rm);
      btn.addEventListener("pointerleave", rm);
    });

    window.__controlsTest = {
      getYaw: () => yaw,
      getSpeed: () => speed,
      setKeys: (codes: string[]) => {
        probe = new Set(codes);
      },
    };

    type Remote = { body: NetBody; mesh: THREE.Group; tag: THREE.Sprite; shown: "car" | "foot" };
    const remotes = new Map<string, Remote>();
    const palette = [0x64a6bb, 0xf1c85a, 0xe05b69, 0xdedbd2, 0x9b7bff];

    function ensureRemote(b: NetBody) {
      let r = remotes.get(b.id);
      if (!r) {
        const color = palette[remotes.size % palette.length]!;
        const mesh = new THREE.Group();
        mesh.add(makeCar(color));
        mesh.add(makeWalker(color));
        const tag = makeLabel(b.name, "#ffffff");
        scene.add(mesh, tag);
        mesh.position.set(b.x, 0, b.z);
        r = { body: b, mesh, tag, shown: "car" };
        remotes.set(b.id, r);
      }
      r.body = b;
      return r;
    }

    let selfId = "local";
    let isHost = false;
    let peer: Peer | null = null;
    const links = new Map<string, DataConnection>();
    const inbox = new Map<string, NetBody>();

    function localBody(): NetBody {
      return { id: selfId, name, mode, x, y: 0, z, yaw, speed };
    }

    function broadcastWorld() {
      const players = [localBody(), ...inbox.values()];
      for (const conn of links.values()) {
        if (conn.open) conn.send({ t: "world", players });
      }
    }

    function wire(conn: DataConnection) {
      links.set(conn.peer, conn);
      conn.on("data", (raw) => {
        const msg = raw as { t: string; body?: NetBody; players?: NetBody[] };
        if (msg.t === "state" && msg.body && isHost) {
          inbox.set(msg.body.id || conn.peer, { ...msg.body, id: msg.body.id || conn.peer });
        }
        if (msg.t === "world" && msg.players && !isHost) {
          const keep = new Set<string>();
          for (const p of msg.players) {
            if (p.id === selfId) continue;
            keep.add(p.id);
            ensureRemote(p);
          }
          for (const id of [...remotes.keys()]) {
            if (!keep.has(id)) {
              const r = remotes.get(id)!;
              scene.remove(r.mesh, r.tag);
              remotes.delete(id);
            }
          }
        }
      });
      conn.on("close", () => {
        links.delete(conn.peer);
        inbox.delete(conn.peer);
        const r = remotes.get(conn.peer);
        if (r) {
          scene.remove(r.mesh, r.tag);
          remotes.delete(conn.peer);
        }
        statusEl.textContent = "Verbindung getrennt";
      });
    }

    function hostRoom() {
      const code = Math.random().toString(36).slice(2, 7);
      const id = "vicecoast" + code;
      peer?.destroy();
      peer = new Peer(id);
      isHost = true;
      selfId = id;
      peer.on("open", () => {
        statusEl.textContent = "Raum " + code + " — Code teilen";
        (hud.querySelector("#vc-code") as HTMLInputElement).value = code;
      });
      peer.on("connection", wire);
      peer.on("error", (err) => {
        statusEl.textContent = "Peer-Fehler: " + err.type;
      });
    }

    function joinRoom() {
      const code = (hud.querySelector("#vc-code") as HTMLInputElement).value.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!code) return;
      const hostId = code.startsWith("vicecoast") ? code : "vicecoast" + code;
      peer?.destroy();
      peer = new Peer();
      isHost = false;
      peer.on("open", (id) => {
        selfId = id;
        const conn = peer!.connect(hostId, { reliable: true });
        wire(conn);
        conn.on("open", () => {
          statusEl.textContent = "Im Raum " + code;
        });
      });
      peer.on("error", (err) => {
        statusEl.textContent = "Beitritt fehlgeschlagen (" + err.type + ")";
      });
    }

    hud.querySelector("#vc-host")!.addEventListener("click", hostRoom);
    hud.querySelector("#vc-join")!.addEventListener("click", joinRoom);

    let sendAcc = 0;
    let eLatch = false;
    let clock = 0;

    function pushOut() {
      for (const b of blocks) {
        const dx = x - b.x;
        const dz = z - b.z;
        if (Math.abs(dx) < b.hw && Math.abs(dz) < b.hd) {
          const ox = b.hw - Math.abs(dx);
          const oz = b.hd - Math.abs(dz);
          if (ox < oz) x += Math.sign(dx || 1) * ox;
          else z += Math.sign(dz || 1) * oz;
          if (mode === "car") speed *= -0.25;
        }
      }
      x = clamp(x, -620, 620);
      z = clamp(z, -480, 560);
    }

    function update(dt: number) {
      clock += dt;
      const k = active();
      const wantE = k.has("KeyE");
      if (wantE && !eLatch) {
        if (mode === "car" && Math.abs(speed) < 6) {
          mode = "foot";
          speed = 0;
          walker.visible = true;
          (hud.querySelector("#vc-mode") as HTMLElement).textContent = "ZU FUSS";
          (hud.querySelector("#vc-hint") as HTMLElement).textContent = "WASD laufen · Q/E drehen · E einsteigen";
        } else if (mode === "foot") {
          const near = Math.hypot(x - car.position.x, z - car.position.z) < 3.2;
          if (near) {
            mode = "car";
            x = car.position.x;
            z = car.position.z;
            yaw = car.rotation.y + Math.PI;
            walker.visible = false;
            (hud.querySelector("#vc-mode") as HTMLElement).textContent = "AUTO";
            (hud.querySelector("#vc-hint") as HTMLElement).textContent = "WASD fahren · Shift Nitro · E aussteigen · C Kamera";
          }
        }
      }
      eLatch = wantE;

      if (mode === "car") {
        let steer = 0;
        if (k.has("KeyA") || k.has("ArrowLeft")) steer += 1;
        if (k.has("KeyD") || k.has("ArrowRight")) steer -= 1;
        const throttle = k.has("KeyW") || k.has("ArrowUp") ? 1 : 0;
        const brake = k.has("KeyS") || k.has("ArrowDown") ? 1 : 0;
        const boost = k.has("ShiftLeft") && nitro > 0 && throttle > 0;
        const max = boost ? 62 : 42;
        speed += throttle * (boost ? 38 : 26) * dt;
        speed -= brake * 40 * dt;
        speed *= Math.pow(0.985, dt * 60);
        speed = clamp(speed, -16, max);
        nitro = boost ? Math.max(0, nitro - 28 * dt) : Math.min(100, nitro + 8 * dt);
        const reverse = speed >= 0 ? 1 : -1;
        const speedFactor = Math.min(1, Math.abs(speed) / 16);
        yaw += steer * 1.85 * Math.max(0.45, speedFactor) * reverse * dt;
        const fx = -Math.sin(yaw);
        const fz = -Math.cos(yaw);
        x += fx * speed * dt;
        z += fz * speed * dt;
        pushOut();
        car.visible = true;
        car.position.set(x, 0, z);
        car.rotation.y = yaw + Math.PI;
        walker.position.set(x, 0, z);
      } else {
        let turn = 0;
        if (k.has("KeyQ") || k.has("ArrowLeft")) turn += 1;
        if (k.has("KeyE") && !k.has("KeyQ")) {
          /* enter uses E; turning on foot is Q and ArrowRight */
        }
        if (k.has("ArrowRight")) turn -= 1;
        yaw += turn * 2.2 * dt;
        const fx = -Math.sin(yaw);
        const fz = -Math.cos(yaw);
        const rx = Math.cos(yaw);
        const rz = -Math.sin(yaw);
        let mx = 0;
        let mz = 0;
        if (k.has("KeyW") || k.has("ArrowUp")) {
          mx += fx;
          mz += fz;
        }
        if (k.has("KeyS") || k.has("ArrowDown")) {
          mx -= fx;
          mz -= fz;
        }
        if (k.has("KeyA")) {
          mx -= rx;
          mz -= rz;
        }
        if (k.has("KeyD")) {
          mx += rx;
          mz += rz;
        }
        const len = Math.hypot(mx, mz) || 1;
        const walk = 7.5;
        x += (mx / len) * walk * dt * (mx || mz ? 1 : 0);
        z += (mz / len) * walk * dt * (mx || mz ? 1 : 0);
        speed = mx || mz ? walk : 0;
        pushOut();
        walker.visible = true;
        walker.position.set(x, 0, z);
        walker.rotation.y = yaw + Math.PI;
        car.visible = true;
      }

      const fx = -Math.sin(yaw);
      const fz = -Math.cos(yaw);
      const dist = camMode === 1 ? 4.2 : camMode === 2 ? 0.2 : mode === "foot" ? 7 : 11;
      const height = camMode === 2 ? 1.6 : mode === "foot" ? 3.2 : 4.6;
      const desired = new THREE.Vector3(x - fx * dist, height, z - fz * dist);
      camera.position.lerp(desired, 1 - Math.pow(0.001, dt));
      camera.lookAt(x, mode === "foot" ? 1.4 : 1.1, z);

      for (const r of remotes.values()) {
        const b = r.body;
        r.mesh.position.lerp(new THREE.Vector3(b.x, 0, b.z), 1 - Math.pow(0.04, dt));
        r.mesh.rotation.y = b.yaw + Math.PI;
        const carMesh = r.mesh.children[0] as THREE.Object3D;
        const footMesh = r.mesh.children[1] as THREE.Object3D;
        carMesh.visible = b.mode === "car";
        footMesh.visible = b.mode === "foot";
        r.tag.position.set(r.mesh.position.x, 3.3, r.mesh.position.z);
      }

      if (isHost) {
        for (const [id, b] of inbox) ensureRemote(b).body = { ...b, id };
        sendAcc += dt;
        if (sendAcc > 0.08) {
          sendAcc = 0;
          broadcastWorld();
        }
      } else if (peer && links.size) {
        sendAcc += dt;
        if (sendAcc > 0.07) {
          sendAcc = 0;
          const body = localBody();
          for (const conn of links.values()) if (conn.open) conn.send({ t: "state", body });
        }
      }

      const kmh = Math.round(Math.abs(speed) * 3.6);
      (hud.querySelector("#vc-kmh") as HTMLElement).textContent = String(kmh).padStart(3, "0");
      const day = (Math.sin(clock * 0.03) + 1) / 2;
      sun.intensity = 0.7 + day * 2.6;
      scene.background = new THREE.Color().setHSL(0.66 - day * 0.5, 0.48, 0.18 + day * 0.28);
      (scene.fog as THREE.FogExp2).color.setHSL(0.68 - day * 0.48, 0.45, 0.2 + day * 0.28);
    }

    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      update(dt);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => {
      const w = root.clientWidth || window.innerWidth;
      const h = root.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);
    onResize();

    root.addEventListener(
      "vc-dispose",
      () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("keydown", onDown);
        window.removeEventListener("keyup", onUp);
        window.removeEventListener("resize", onResize);
        peer?.destroy();
        renderer.dispose();
      },
      { once: true },
    );
  }
}

declare global {
  interface Window {
    __controlsTest?: {
      getYaw: () => number;
      getSpeed: () => number;
      setKeys?: (codes: string[]) => void;
    };
  }
}
