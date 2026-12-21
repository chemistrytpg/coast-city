import { i as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as $dd0187d7f28e386f$export$2e2bcd8739ae039 } from "../_libs/peerjs+[...].mjs";
import { C as Sprite, S as SphereGeometry, T as Vector3, _ as Object3D, a as Color, b as RingGeometry, c as DirectionalLight, d as HemisphereLight, f as InstancedMesh, g as MeshStandardMaterial, h as MeshPhysicalMaterial, i as CapsuleGeometry, l as FogExp2, m as MeshBasicMaterial, n as BoxGeometry, o as ConeGeometry, p as Mesh, r as CanvasTexture, s as CylinderGeometry, t as WebGLRenderer, u as Group, v as PerspectiveCamera, w as SpriteMaterial, x as Scene, y as PlaneGeometry } from "../_libs/three.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DtiCFPf-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SPAWN = {
	x: 0,
	z: 150,
	yaw: 0
};
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a |= 0;
		a = a + 0x6d2b79f5 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function clamp(v, a, b) {
	return Math.max(a, Math.min(b, v));
}
function bootViceCoast(root, presetName) {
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
	const youEl = hud.querySelector("#vc-you");
	const statusEl = hud.querySelector("#vc-status");
	function showGate() {
		const gate = document.createElement("form");
		gate.className = "vc-gate";
		gate.innerHTML = `
      <div class="vc-card">
        <h1><b>VICE</b> COAST</h1>
        <p>Offene Küstenstadt. Gib einen Namen ein — kein Passwort. Du spawnst direkt am Pier.</p>
        <label for="vc-name">BENUTZERNAME</label>
        <input id="vc-name" name="name" maxlength="16" required autocomplete="nickname" placeholder="z. B. Rio" value="${(localStorage.getItem("vc-name") || "").replace(/"/g, "")}" />
        <button type="submit">Start</button>
        <div class="vc-note">Läuft statisch auf GitHub Pages. Räume verbinden sich direkt über PeerJS, ohne Account-Server.</div>
      </div>`;
		gate.addEventListener("submit", (e) => {
			e.preventDefault();
			const name = (gate.querySelector("input").value || "").trim().slice(0, 16);
			if (!name) return;
			localStorage.setItem("vc-name", name);
			gate.remove();
			begin(name);
		});
		root.appendChild(gate);
		gate.querySelector("input").focus();
	}
	if (presetName) begin(presetName);
	else showGate();
	function begin(name) {
		if (started) return;
		started = true;
		youEl.textContent = name;
		const rnd = mulberry32(20261221);
		const renderer = new WebGLRenderer({
			canvas,
			antialias: true,
			powerPreference: "high-performance"
		});
		renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
		renderer.setSize(root.clientWidth, root.clientHeight);
		renderer.shadowMap.enabled = true;
		renderer.toneMapping = 4;
		renderer.toneMappingExposure = 1.05;
		const scene = new Scene();
		scene.background = new Color(0xf19b91);
		scene.fog = new FogExp2(0xf0a09b, .00115);
		const camera = new PerspectiveCamera(68, root.clientWidth / Math.max(1, root.clientHeight), .1, 1800);
		scene.add(new HemisphereLight(0xb9d9ff, 6833755, 1.15));
		const sun = new DirectionalLight(0xffc28c, 3);
		sun.position.set(-180, 240, 120);
		sun.castShadow = true;
		sun.shadow.mapSize.set(1024, 1024);
		sun.shadow.camera.left = sun.shadow.camera.bottom = -280;
		sun.shadow.camera.right = sun.shadow.camera.top = 280;
		scene.add(sun);
		const mat = (color, rough = .7, metal = 0) => new MeshStandardMaterial({
			color,
			roughness: rough,
			metalness: metal
		});
		const ground = new Mesh(new PlaneGeometry(2200, 2200), mat(6123608));
		ground.rotation.x = -Math.PI / 2;
		ground.position.y = -.35;
		ground.receiveShadow = true;
		scene.add(ground);
		const ocean = new Mesh(new PlaneGeometry(2200, 700), new MeshPhysicalMaterial({
			color: 556433,
			roughness: .22,
			metalness: .25,
			clearcoat: 1,
			transparent: true,
			opacity: .94
		}));
		ocean.rotation.x = -Math.PI / 2;
		ocean.position.set(0, -.2, 620);
		scene.add(ocean);
		const sand = new Mesh(new PlaneGeometry(2200, 220), mat(0xe9c69a));
		sand.rotation.x = -Math.PI / 2;
		sand.position.set(0, -.22, 300);
		scene.add(sand);
		const blocks = [];
		const asphalt = mat(2435897, .95);
		const lineMat = mat(0xe7d6a5);
		function addRoad(x, z, w, d) {
			const mesh = new Mesh(new BoxGeometry(w, .16, d), asphalt);
			mesh.position.set(x, -.08, z);
			mesh.receiveShadow = true;
			scene.add(mesh);
			const alongX = w >= d;
			const n = Math.floor((alongX ? w : d) / 18);
			for (let i = -n; i <= n; i++) {
				const dash = new Mesh(new BoxGeometry(alongX ? 5 : .22, .02, alongX ? .22 : 5), lineMat);
				dash.position.set(alongX ? x + i * 18 : x, .02, alongX ? z : z + i * 18);
				scene.add(dash);
			}
		}
		const avenues = [
			-360,
			-180,
			0,
			180,
			360
		];
		const streets = [
			-320,
			-160,
			0,
			160,
			320
		];
		for (const z of streets) addRoad(0, z, 980, z === 160 ? 34 : 22);
		for (const x of avenues) addRoad(x, -40, 22, 780);
		addRoad(0, 430, 16, 260);
		const pier = new Mesh(new BoxGeometry(18, .4, 220), mat(0xc4a27a, .8));
		pier.position.set(0, .2, 470);
		scene.add(pier);
		for (const s of [-1, 1]) for (let i = 0; i < 8; i++) {
			const post = new Mesh(new CylinderGeometry(.2, .25, 3.2, 6), mat(7033668));
			post.position.set(s * 8, 1.2, 380 + i * 26);
			scene.add(post);
		}
		const spawnRing = new Mesh(new RingGeometry(6, 7.2, 32), new MeshBasicMaterial({
			color: 5567720,
			side: 2
		}));
		spawnRing.rotation.x = -Math.PI / 2;
		spawnRing.position.set(SPAWN.x, .05, SPAWN.z);
		scene.add(spawnRing);
		const spawnSign = makeLabel("SPAWN", "#54f4e8");
		spawnSign.position.set(0, 4.2, SPAWN.z);
		scene.add(spawnSign);
		const facades = [
			0xefb99e,
			0xd7a4a4,
			0xb9c3cf,
			0xe9d2ac,
			0xa8b7c8,
			0xf0c7a8
		];
		for (let gx = -520; gx <= 520; gx += 46) for (let gz = -420; gz <= 240; gz += 46) {
			if (Math.abs(gx % 180) < 28 || Math.abs(gz % 160) < 26) continue;
			if (Math.abs(gx) < 30 && gz > 140) continue;
			const h = 12 + rnd() * (Math.abs(gz) < 80 && Math.abs(gx) < 200 ? 90 : 36);
			const w = 16 + rnd() * 14;
			const d = 16 + rnd() * 14;
			const b = new Mesh(new BoxGeometry(w, h, d), mat(facades[Math.floor(rnd() * facades.length)], .82));
			b.position.set(gx + (rnd() - .5) * 8, h / 2, gz + (rnd() - .5) * 8);
			b.castShadow = true;
			b.receiveShadow = true;
			scene.add(b);
			blocks.push({
				x: b.position.x,
				z: b.position.z,
				hw: w / 2 + .8,
				hd: d / 2 + .8
			});
			if (rnd() > .72) {
				const sign = new Mesh(new BoxGeometry(w * .55, 1.6, .4), new MeshBasicMaterial({ color: rnd() > .5 ? 0xff4eaa : 5567720 }));
				sign.position.set(b.position.x, h * .72, b.position.z + d / 2 + .3);
				scene.add(sign);
			}
		}
		const trunkGeo = new CylinderGeometry(.35, .55, 8, 6);
		const leafGeo = new ConeGeometry(1.3, 5, 5);
		const palms = [];
		for (let x = -500; x <= 500; x += 28) {
			palms.push([x, 210], [x, 250]);
			if (Math.abs(x) > 40) palms.push([x, 140]);
		}
		const trunks = new InstancedMesh(trunkGeo, mat(8806468), palms.length);
		const leaves = new InstancedMesh(leafGeo, mat(1535060), palms.length);
		const dummy = new Object3D();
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
		const lampPositions = [];
		for (const z of streets) for (let x = -480; x <= 480; x += 40) lampPositions.push([x, z + 14]);
		const poles = new InstancedMesh(new CylinderGeometry(.12, .16, 7, 6), mat(3687515, .4, .6), lampPositions.length);
		const heads = new InstancedMesh(new SphereGeometry(.35, 8, 6), new MeshBasicMaterial({ color: 0xffc68c }), lampPositions.length);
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
		function makeCar(color) {
			const g = new Group();
			const paint = mat(color, .35, .45);
			const glass = new MeshStandardMaterial({
				color: 0x9fd8e6,
				roughness: .1,
				metalness: .2,
				transparent: true,
				opacity: .75
			});
			const body = new Mesh(new BoxGeometry(2.05, .55, 4.2), paint);
			body.position.y = .7;
			body.castShadow = true;
			g.add(body);
			const cabin = new Mesh(new BoxGeometry(1.7, .5, 2), glass);
			cabin.position.set(0, 1.15, -.15);
			g.add(cabin);
			const rubber = mat(1118481, .9);
			for (const sx of [-.9, .9]) for (const sz of [-1.35, 1.35]) {
				const w = new Mesh(new CylinderGeometry(.36, .36, .28, 12), rubber);
				w.rotation.z = Math.PI / 2;
				w.position.set(sx, .38, sz);
				g.add(w);
			}
			const nose = new Mesh(new BoxGeometry(1.4, .12, .1), new MeshBasicMaterial({ color: 0xc9f9ff }));
			nose.position.set(0, .75, 2.12);
			g.add(nose);
			return g;
		}
		function makeWalker(color) {
			const g = new Group();
			const m = mat(color, .6);
			const torso = new Mesh(new CapsuleGeometry(.32, .7, 4, 8), m);
			torso.position.y = 1.15;
			torso.castShadow = true;
			g.add(torso);
			const head = new Mesh(new SphereGeometry(.22, 10, 8), mat(0xffd2b8));
			head.position.y = 1.85;
			g.add(head);
			return g;
		}
		function makeLabel(text, color) {
			const c = document.createElement("canvas");
			c.width = 256;
			c.height = 64;
			const g = c.getContext("2d");
			g.fillStyle = "rgba(8,10,24,0.55)";
			g.fillRect(0, 0, 256, 64);
			g.fillStyle = color;
			g.font = "bold 36px sans-serif";
			g.textAlign = "center";
			g.fillText(text, 128, 44);
			const sprite = new Sprite(new SpriteMaterial({
				map: new CanvasTexture(c),
				transparent: true,
				depthWrite: false
			}));
			sprite.scale.set(4.2, 1.05, 1);
			return sprite;
		}
		const car = makeCar(0xff4e9b);
		const walker = makeWalker(5567720);
		walker.visible = false;
		scene.add(car, walker);
		let mode = "car";
		let x = SPAWN.x;
		let z = SPAWN.z;
		let yaw = SPAWN.yaw;
		let speed = 0;
		let nitro = 100;
		let camMode = 0;
		const held = /* @__PURE__ */ new Set();
		let probe = null;
		const active = () => probe ?? held;
		const onDown = (e) => {
			held.add(e.code);
			if ([
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Space"
			].includes(e.code)) e.preventDefault();
			if (e.code === "KeyC") camMode = (camMode + 1) % 3;
		};
		const onUp = (e) => held.delete(e.code);
		window.addEventListener("keydown", onDown);
		window.addEventListener("keyup", onUp);
		window.addEventListener("blur", () => held.clear());
		hud.querySelectorAll("[data-k]").forEach((btn) => {
			const code = btn.dataset.k;
			const add = (ev) => {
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
			setKeys: (codes) => {
				probe = new Set(codes);
			}
		};
		const remotes = /* @__PURE__ */ new Map();
		const palette = [
			6596283,
			0xf1c85a,
			0xe05b69,
			0xdedbd2,
			0x9b7bff
		];
		function ensureRemote(b) {
			let r = remotes.get(b.id);
			if (!r) {
				const color = palette[remotes.size % palette.length];
				const mesh = new Group();
				mesh.add(makeCar(color));
				mesh.add(makeWalker(color));
				const tag = makeLabel(b.name, "#ffffff");
				scene.add(mesh, tag);
				mesh.position.set(b.x, 0, b.z);
				r = {
					body: b,
					mesh,
					tag,
					shown: "car"
				};
				remotes.set(b.id, r);
			}
			r.body = b;
			return r;
		}
		let selfId = "local";
		let isHost = false;
		let peer = null;
		const links = /* @__PURE__ */ new Map();
		const inbox = /* @__PURE__ */ new Map();
		function localBody() {
			return {
				id: selfId,
				name,
				mode,
				x,
				y: 0,
				z,
				yaw,
				speed
			};
		}
		function broadcastWorld() {
			const players = [localBody(), ...inbox.values()];
			for (const conn of links.values()) if (conn.open) conn.send({
				t: "world",
				players
			});
		}
		function wire(conn) {
			links.set(conn.peer, conn);
			conn.on("data", (raw) => {
				const msg = raw;
				if (msg.t === "state" && msg.body && isHost) inbox.set(msg.body.id || conn.peer, {
					...msg.body,
					id: msg.body.id || conn.peer
				});
				if (msg.t === "world" && msg.players && !isHost) {
					const keep = /* @__PURE__ */ new Set();
					for (const p of msg.players) {
						if (p.id === selfId) continue;
						keep.add(p.id);
						ensureRemote(p);
					}
					for (const id of [...remotes.keys()]) if (!keep.has(id)) {
						const r = remotes.get(id);
						scene.remove(r.mesh, r.tag);
						remotes.delete(id);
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
			peer = new $dd0187d7f28e386f$export$2e2bcd8739ae039(id);
			isHost = true;
			selfId = id;
			peer.on("open", () => {
				statusEl.textContent = "Raum " + code + " — Code teilen";
				hud.querySelector("#vc-code").value = code;
			});
			peer.on("connection", wire);
			peer.on("error", (err) => {
				statusEl.textContent = "Peer-Fehler: " + err.type;
			});
		}
		function joinRoom() {
			const code = hud.querySelector("#vc-code").value.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
			if (!code) return;
			const hostId = code.startsWith("vicecoast") ? code : "vicecoast" + code;
			peer?.destroy();
			peer = new $dd0187d7f28e386f$export$2e2bcd8739ae039();
			isHost = false;
			peer.on("open", (id) => {
				selfId = id;
				const conn = peer.connect(hostId, { reliable: true });
				wire(conn);
				conn.on("open", () => {
					statusEl.textContent = "Im Raum " + code;
				});
			});
			peer.on("error", (err) => {
				statusEl.textContent = "Beitritt fehlgeschlagen (" + err.type + ")";
			});
		}
		hud.querySelector("#vc-host").addEventListener("click", hostRoom);
		hud.querySelector("#vc-join").addEventListener("click", joinRoom);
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
					if (mode === "car") speed *= -.25;
				}
			}
			x = clamp(x, -620, 620);
			z = clamp(z, -480, 560);
		}
		function update(dt) {
			clock += dt;
			const k = active();
			const wantE = k.has("KeyE");
			if (wantE && !eLatch) {
				if (mode === "car" && Math.abs(speed) < 6) {
					mode = "foot";
					speed = 0;
					walker.visible = true;
					hud.querySelector("#vc-mode").textContent = "ZU FUSS";
					hud.querySelector("#vc-hint").textContent = "WASD laufen · Q/E drehen · E einsteigen";
				} else if (mode === "foot") {
					if (Math.hypot(x - car.position.x, z - car.position.z) < 3.2) {
						mode = "car";
						x = car.position.x;
						z = car.position.z;
						yaw = car.rotation.y + Math.PI;
						walker.visible = false;
						hud.querySelector("#vc-mode").textContent = "AUTO";
						hud.querySelector("#vc-hint").textContent = "WASD fahren · Shift Nitro · E aussteigen · C Kamera";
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
				speed *= Math.pow(.985, dt * 60);
				speed = clamp(speed, -16, max);
				nitro = boost ? Math.max(0, nitro - 28 * dt) : Math.min(100, nitro + 8 * dt);
				const reverse = speed >= 0 ? 1 : -1;
				const speedFactor = Math.min(1, Math.abs(speed) / 16);
				yaw += steer * 1.85 * Math.max(.45, speedFactor) * reverse * dt;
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
				if (k.has("KeyE") && !k.has("KeyQ")) {}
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
				x += mx / len * walk * dt * (mx || mz ? 1 : 0);
				z += mz / len * walk * dt * (mx || mz ? 1 : 0);
				speed = mx || mz ? walk : 0;
				pushOut();
				walker.visible = true;
				walker.position.set(x, 0, z);
				walker.rotation.y = yaw + Math.PI;
				car.visible = true;
			}
			const fx = -Math.sin(yaw);
			const fz = -Math.cos(yaw);
			const dist = camMode === 1 ? 4.2 : camMode === 2 ? .2 : mode === "foot" ? 7 : 11;
			const height = camMode === 2 ? 1.6 : mode === "foot" ? 3.2 : 4.6;
			const desired = new Vector3(x - fx * dist, height, z - fz * dist);
			camera.position.lerp(desired, 1 - Math.pow(.001, dt));
			camera.lookAt(x, mode === "foot" ? 1.4 : 1.1, z);
			for (const r of remotes.values()) {
				const b = r.body;
				r.mesh.position.lerp(new Vector3(b.x, 0, b.z), 1 - Math.pow(.04, dt));
				r.mesh.rotation.y = b.yaw + Math.PI;
				const carMesh = r.mesh.children[0];
				const footMesh = r.mesh.children[1];
				carMesh.visible = b.mode === "car";
				footMesh.visible = b.mode === "foot";
				r.tag.position.set(r.mesh.position.x, 3.3, r.mesh.position.z);
			}
			if (isHost) {
				for (const [id, b] of inbox) ensureRemote(b).body = {
					...b,
					id
				};
				sendAcc += dt;
				if (sendAcc > .08) {
					sendAcc = 0;
					broadcastWorld();
				}
			} else if (peer && links.size) {
				sendAcc += dt;
				if (sendAcc > .07) {
					sendAcc = 0;
					const body = localBody();
					for (const conn of links.values()) if (conn.open) conn.send({
						t: "state",
						body
					});
				}
			}
			const kmh = Math.round(Math.abs(speed) * 3.6);
			hud.querySelector("#vc-kmh").textContent = String(kmh).padStart(3, "0");
			const day = (Math.sin(clock * .03) + 1) / 2;
			sun.intensity = .7 + day * 2.6;
			scene.background = new Color().setHSL(.66 - day * .5, .48, .18 + day * .28);
			scene.fog.color.setHSL(.68 - day * .48, .45, .2 + day * .28);
		}
		let last = performance.now();
		let raf = 0;
		const loop = (now) => {
			raf = requestAnimationFrame(loop);
			const dt = Math.min(.05, (now - last) / 1e3);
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
		root.addEventListener("vc-dispose", () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("keydown", onDown);
			window.removeEventListener("keyup", onUp);
			window.removeEventListener("resize", onResize);
			peer?.destroy();
			renderer.dispose();
		}, { once: true });
	}
}
function Home() {
	const [phase, setPhase] = (0, import_react.useState)("gate");
	const [name, setName] = (0, import_react.useState)("");
	const rootRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("vc-name");
		if (saved) setName(saved);
	}, []);
	function start(e) {
		e.preventDefault();
		const nick = name.trim().slice(0, 16);
		if (!nick) return;
		localStorage.setItem("vc-name", nick);
		setPhase("play");
		requestAnimationFrame(() => {
			if (rootRef.current) bootViceCoast(rootRef.current, nick);
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "fixed inset-0 overflow-hidden bg-[#090c18] text-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: rootRef,
			className: "absolute inset-0"
		}), phase === "gate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
			onSubmit: start,
			className: "absolute inset-0 z-10 grid place-items-center bg-[radial-gradient(ellipse_at_50%_30%,#1a2348cc,#090c18f2)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-[min(420px,92vw)] border border-white/15 bg-[#0d1330]/95 px-6 py-7 text-center shadow-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "m-0 text-3xl font-extrabold tracking-[0.3em]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
							className: "text-[#54f4e8]",
							children: "VICE"
						}), " COAST"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-white/80",
						children: "Offene Küstenstadt. Nur ein Benutzername — kein Passwort. Danach spawnst du am Pier."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "nick",
						className: "mt-4 block text-left text-xs tracking-[0.2em] text-[#ffbd75]",
						children: "BENUTZERNAME"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "nick",
						value: name,
						onChange: (ev) => setName(ev.target.value),
						maxLength: 16,
						required: true,
						autoComplete: "nickname",
						placeholder: "z. B. Rio",
						suppressHydrationWarning: true,
						className: "mt-2 w-full rounded-lg border border-white/20 bg-[#090c18] px-3 py-3 text-base outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "mt-4 w-full rounded-lg bg-[#54f4e8] px-4 py-3 font-bold tracking-wide text-[#071018]",
						children: "Start"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[11px] text-white/55",
						children: "Kein Konto-Server. Multiplayer-Räume laufen über PeerJS und funktionieren auf GitHub Pages."
					})
				]
			})
		}) : null]
	});
}
export { Home as component };
