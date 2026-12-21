import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { bootViceCoast } from "@/game/boot";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [phase, setPhase] = useState<"gate" | "play">("gate");
  const [name, setName] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("vc-name");
    if (saved) setName(saved);
  }, []);

  function start(e: FormEvent) {
    e.preventDefault();
    const nick = name.trim().slice(0, 16);
    if (!nick) return;
    localStorage.setItem("vc-name", nick);
    setPhase("play");
    requestAnimationFrame(() => {
      if (rootRef.current) bootViceCoast(rootRef.current, nick);
    });
  }

  return (
    <main className="fixed inset-0 overflow-hidden bg-[#090c18] text-white">
      <div ref={rootRef} className="absolute inset-0" />
      {phase === "gate" ? (
        <form
          onSubmit={start}
          className="absolute inset-0 z-10 grid place-items-center bg-[radial-gradient(ellipse_at_50%_30%,#1a2348cc,#090c18f2)]"
        >
          <div className="w-[min(420px,92vw)] border border-white/15 bg-[#0d1330]/95 px-6 py-7 text-center shadow-2xl">
            <h1 className="m-0 text-3xl font-extrabold tracking-[0.3em]">
              <b className="text-[#54f4e8]">VICE</b> COAST
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Offene Küstenstadt. Nur ein Benutzername — kein Passwort. Danach spawnst du am Pier.
            </p>
            <label htmlFor="nick" className="mt-4 block text-left text-xs tracking-[0.2em] text-[#ffbd75]">
              BENUTZERNAME
            </label>
            <input
              id="nick"
              value={name}
              onChange={(ev) => setName(ev.target.value)}
              maxLength={16}
              required
              autoComplete="nickname"
              placeholder="z. B. Rio"
              suppressHydrationWarning
              className="mt-2 w-full rounded-lg border border-white/20 bg-[#090c18] px-3 py-3 text-base outline-none"
            />
            <button type="submit" className="mt-4 w-full rounded-lg bg-[#54f4e8] px-4 py-3 font-bold tracking-wide text-[#071018]">
              Start
            </button>
            <p className="mt-3 text-[11px] text-white/55">
              Kein Konto-Server. Multiplayer-Räume laufen über PeerJS und funktionieren auf GitHub Pages.
            </p>
          </div>
        </form>
      ) : null}
    </main>
  );
}
