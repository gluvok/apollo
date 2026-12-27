"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  roughCircle,
  roughLine,
  roughPolygon,
  roughRect,
  type RoughSvgPath,
} from "@/lib/sketch";
import { BADGE_TONES } from "./badge-tones";
import { ICON_MAP } from "./icon-map";
import { SketchBadge } from "./sketch-primitives";

gsap.registerPlugin(useGSAP);

const PLATE = "DL1LAV0581";
const IN_TIME = "21:25";
const OUT_TIME = "22:10";
const TARE_KG = 3550;
const GROSS_KG = 6750;
const NET_KG = GROSS_KG - TARE_KG;

const LOAD_CELLS = [
  { id: "1", x: 158, label: "LC-01", seed: 101 },
  { id: "2", x: 238, label: "LC-02", seed: 102 },
  { id: "3", x: 318, label: "LC-03", seed: 103 },
  { id: "4", x: 398, label: "LC-04", seed: 104 },
  { id: "5", x: 478, label: "LC-05", seed: 105 },
  { id: "6", x: 558, label: "LC-06", seed: 106 },
] as const;

type PhaseState = "arriving" | "tare" | "loading" | "hold" | "gross" | "synced";

const PHASE_COPY: Record<PhaseState, { text: string; tone: "cool" | "person" | "ok" }> = {
  arriving: { text: "Empty arrival", tone: "cool" },
  tare: { text: "Tare recorded", tone: "cool" },
  loading: { text: "Loading at bay", tone: "cool" },
  hold: { text: "Human hold", tone: "person" },
  gross: { text: "Gross settled", tone: "cool" },
  synced: { text: "Saved on LAN", tone: "ok" },
};

const EVENT_LOG = [
  {
    id: "anpr",
    time: "21:25:04",
    channel: "ANPR",
    icon: ICON_MAP.cameras,
    message: "Existing or new IP cameras locked DL1LAV0581",
    tone: "cool",
    activeOn: ["arriving", "tare"] as PhaseState[],
  },
  {
    id: "safety",
    time: "22:10:02",
    channel: "Zone 01",
    icon: ICON_MAP.warning,
    message: "Hold triggered while person cleared deck",
    tone: "person",
    activeOn: ["loading", "hold"] as PhaseState[],
  },
  {
    id: "erp",
    time: "22:10:09",
    channel: "Ledger",
    icon: ICON_MAP.localStorage,
    message: "Signed slip #3 saved offline on local LAN",
    tone: "ok",
    activeOn: ["gross", "synced"] as PhaseState[],
  },
] as const;

const SKETCH = {
  runway: roughLine(0, 248, 720, 248, { stroke: "var(--color-rule-2)", strokeWidth: 2, seed: 1 }),
  rampLeft: roughPolygon(
    [
      [22, 248],
      [124, 238],
      [124, 264],
      [22, 264],
    ],
    { stroke: "var(--color-rule-2)", strokeWidth: 1.25, fill: "var(--color-paper-2)", fillStyle: "solid", seed: 2 },
  ),
  rampRight: roughPolygon(
    [
      [592, 238],
      [696, 248],
      [696, 264],
      [592, 264],
    ],
    { stroke: "var(--color-rule-2)", strokeWidth: 1.25, fill: "var(--color-paper-2)", fillStyle: "solid", seed: 3 },
  ),
  pit: roughRect(124, 238, 468, 28, {
    stroke: "var(--color-rule-2)",
    strokeWidth: 1.25,
    fill: "var(--color-paper)",
    fillStyle: "solid",
    seed: 4,
  }),
  deck: roughRect(126, 232, 464, 8, {
    stroke: "var(--color-ink)",
    strokeWidth: 1.5,
    fill: "var(--color-paper-2)",
    fillStyle: "solid",
    seed: 5,
  }),
  mastLeft: roughLine(62, 84, 62, 248, { stroke: "var(--color-ink-2)", strokeWidth: 3, seed: 7 }),
  armLeft: roughLine(62, 92, 106, 102, { stroke: "var(--color-ink-2)", strokeWidth: 2.5, seed: 8 }),
  mastRight: roughLine(624, 84, 624, 248, { stroke: "var(--color-ink-2)", strokeWidth: 3, seed: 9 }),
  armRight: roughLine(624, 94, 520, 104, { stroke: "var(--color-ink-2)", strokeWidth: 2.5, seed: 10 }),
  chassis: roughRect(14, 94, 256, 14, {
    stroke: "var(--color-ink)",
    strokeWidth: 1.5,
    fill: "var(--color-paper-3)",
    fillStyle: "solid",
    seed: 11,
  }),
  cargo: roughPolygon(
    [
      [24, 60],
      [46, 30],
      [114, 24],
      [170, 34],
      [188, 60],
    ],
    {
      stroke: "var(--color-cool)",
      strokeWidth: 1.4,
      fill: "var(--color-cool-soft)",
      fillStyle: "hachure",
      hachureGap: 6,
      seed: 12,
    },
  ),
  rack: roughRect(18, 60, 172, 34, {
    stroke: "var(--color-ink)",
    strokeWidth: 1.5,
    fill: "var(--color-paper-2)",
    fillStyle: "solid",
    seed: 13,
  }),
  cab: roughPolygon(
    [
      [198, 94],
      [198, 30],
      [244, 30],
      [274, 66],
      [274, 94],
    ],
    {
      stroke: "var(--color-ink)",
      strokeWidth: 1.75,
      fill: "var(--color-paper-2)",
      fillStyle: "solid",
      seed: 14,
    },
  ),
  windshield: roughPolygon(
    [
      [210, 40],
      [238, 40],
      [260, 66],
      [210, 66],
    ],
    {
      stroke: "var(--color-cool)",
      strokeWidth: 1.25,
      fill: "var(--color-cool-soft)",
      fillStyle: "solid",
      seed: 15,
    },
  ),
  wheelOuter: roughCircle(0, 0, 34, {
    stroke: "var(--color-ink)",
    strokeWidth: 2,
    fill: "var(--color-paper-3)",
    fillStyle: "solid",
    seed: 16,
  }),
  wheelInner: roughCircle(0, 0, 14, {
    stroke: "var(--color-ink-2)",
    strokeWidth: 1.4,
    fill: "var(--color-paper-2)",
    fillStyle: "solid",
    seed: 17,
  }),
  cells: LOAD_CELLS.map((cell) => ({
    ...cell,
    paths: roughRect(-12, 0, 24, 16, {
      stroke: "var(--color-ink-2)",
      strokeWidth: 1.25,
      fill: "var(--color-paper-2)",
      fillStyle: "solid",
      seed: cell.seed,
    }),
  })),
};

function RoughPaths({ paths }: { paths: RoughSvgPath[] }) {
  return (
    <>
      {paths.map((item, idx) => (
        <path
          key={idx}
          d={item.d}
          stroke={item.stroke}
          strokeWidth={item.strokeWidth}
          fill={item.fill}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </>
  );
}

function formatKg(value: number) {
  return `${Math.round(value).toLocaleString("en-US")}\u00A0kg`;
}

export function WeighbridgeDiagram() {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [plate, setPlate] = useState(PLATE);
  const [inTime, setInTime] = useState(IN_TIME);
  const [outTime, setOutTime] = useState(OUT_TIME);
  const [tare, setTare] = useState(formatKg(TARE_KG));
  const [gross, setGross] = useState(formatKg(GROSS_KG));
  const [net, setNet] = useState(formatKg(NET_KG));
  const [phase, setPhase] = useState<PhaseState>("synced");
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const shouldPlay = inView && !userPaused && !hovered && !focused && !reducedMotion;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tl = timelineRef.current;
    if (!tl) return;
    if (shouldPlay) tl.play();
    else tl.pause();
  }, [shouldPlay]);

  const applyPopulatedState = useCallback(() => {
    gsap.set("#wbTruck", { x: 214, y: 112 });
    gsap.set("#wbTruckFlip", { scaleX: -1, svgOrigin: "144 0" });
    gsap.set("#wbCargo", { opacity: 1 });
    gsap.set("#wbScanBeam", { opacity: 0 });
    gsap.set("#wbShutterLeft", { opacity: 0 });
    gsap.set("#wbShutterRight", { opacity: 0 });
    gsap.set("#wbReticle", { opacity: 1, x: 228, y: 196 });
    gsap.set("#wbPerson", { opacity: 0, x: 0 });
    gsap.set("#wbSafetyBox", { opacity: 0 });
    gsap.set("#wbPacket", { opacity: 0 });
    gsap.set("#wbErpNode", { stroke: "var(--color-ok)" });
    gsap.set(".wb-cell-active", { opacity: 1, fill: "var(--color-ok)" });
    gsap.set("#wbEntryGreen", { opacity: 0.2 });
    gsap.set("#wbEntryRed", { opacity: 1 });
    gsap.set("#wbExitGreen", { opacity: 1 });
    gsap.set("#wbExitRed", { opacity: 0.2 });
    setPlate(PLATE);
    setInTime(IN_TIME);
    setOutTime(OUT_TIME);
    setTare(formatKg(TARE_KG));
    setGross(formatKg(GROSS_KG));
    setNet(formatKg(NET_KG));
    setPhase("synced");
  }, []);

  useGSAP(
    () => {
      if (reducedMotion) {
        applyPopulatedState();
        timelineRef.current = null;
        return;
      }

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.7,
        defaults: { ease: "power2.inOut" },
      });
      timelineRef.current = tl;

      const setReading = (
        setter: (value: string) => void,
        from: number,
        to: number,
        start: number,
        duration: number,
      ) => {
        const counter = { n: from };
        tl.to(
          counter,
          {
            n: to,
            duration,
            ease: "power2.out",
            onUpdate: () => setter(formatKg(counter.n)),
          },
          start,
        );
      };

      gsap.set("#wbTruck", { x: -310, y: 112 });
      gsap.set("#wbTruckFlip", { scaleX: 1, svgOrigin: "144 0" });
      gsap.set("#wbCargo", { opacity: 0 });
      gsap.set("#wbSuspension", { rotation: 0, y: 0, svgOrigin: "218 118" });
      gsap.set(".wb-wheel", { rotation: 0, transformOrigin: "center center" });
      gsap.set(".wb-cell-active", { opacity: 0.12, fill: "var(--color-cool)" });
      gsap.set("#wbErpNode", { stroke: "var(--color-rule-2)" });
      gsap.set("#wbScanBeam", { opacity: 0 });
      gsap.set("#wbShutterLeft", { opacity: 0 });
      gsap.set("#wbShutterRight", { opacity: 0 });
      gsap.set("#wbReticle", { opacity: 0 });
      gsap.set("#wbPerson", { opacity: 0, x: 0 });
      gsap.set("#wbSafetyBox", { opacity: 0 });
      gsap.set("#wbPacket", { opacity: 0, x: 0, y: 0 });
      gsap.set("#wbEntryGreen", { opacity: 1 });
      gsap.set("#wbEntryRed", { opacity: 0.2 });
      gsap.set("#wbExitGreen", { opacity: 0.2 });
      gsap.set("#wbExitRed", { opacity: 1 });

      tl.call(() => {
        setPhase("arriving");
        setPlate("Scanning");
        setInTime("Pending");
        setOutTime("Pending");
        setTare("Pending");
        setGross("Pending");
        setNet("Pending");
      }, [], 0);
      tl.set("#wbTruckFlip", { scaleX: 1 }, 0);
      tl.set("#wbCargo", { opacity: 0 }, 0);
      tl.set("#wbErpNode", { stroke: "var(--color-rule-2)" }, 0);
      tl.to("#wbTruck", { x: 214, duration: 2.5, ease: "power2.out" }, 0);
      tl.to(".wb-wheel", { rotation: "+=720", duration: 2.5, ease: "power2.out" }, 0);
      tl.to(".wb-cell-active", { opacity: 1, fill: "var(--color-cool)", duration: 0.22, stagger: 0.08 }, 1.1);
      tl.to("#wbSuspension", { rotation: 1.4, y: 2, duration: 0.18, ease: "power2.in" }, 2.35);
      tl.to("#wbSuspension", { rotation: 0, y: 0, duration: 0.35, ease: "power2.out" }, 2.53);
      tl.to("#wbEntryGreen", { opacity: 0.2, duration: 0.18 }, 2.6);
      tl.to("#wbEntryRed", { opacity: 1, duration: 0.18 }, 2.6);

      tl.call(() => {
        setPhase("tare");
        setInTime(IN_TIME);
      }, [], 3.0);
      tl.set("#wbReticle", { x: 484, y: 196, scale: 1.15 }, 3.0);
      tl.to("#wbScanBeam", { opacity: 0.26, duration: 0.22 }, 3.0);
      tl.to("#wbScanBeam", { opacity: 0, duration: 0.25 }, 4.2);
      tl.to(["#wbShutterLeft", "#wbShutterRight"], { opacity: 0.24, duration: 0.12 }, 4.0);
      tl.to(["#wbShutterLeft", "#wbShutterRight"], { opacity: 0, duration: 0.26 }, 4.15);
      tl.to("#wbReticle", { opacity: 1, scale: 1, duration: 0.28 }, 3.85);
      tl.call(() => setPlate("DL1L"), [], 3.7);
      tl.call(() => setPlate("DL1LAV"), [], 4.0);
      tl.call(() => setPlate(PLATE), [], 4.3);
      setReading(setTare, 0, TARE_KG, 4.4, 1.3);
      tl.to("#wbReticle", { opacity: 0, duration: 0.24 }, 6.9);

      tl.to("#wbExitRed", { opacity: 0.2, duration: 0.2 }, 7.5);
      tl.to("#wbExitGreen", { opacity: 1, duration: 0.2 }, 7.5);
      tl.to("#wbTruck", { x: 780, duration: 2.0, ease: "power2.in" }, 7.6);
      tl.to(".wb-wheel", { rotation: "+=680", duration: 2.0, ease: "power2.in" }, 7.6);
      tl.call(() => setPhase("loading"), [], 9.2);
      tl.to(".wb-cell-active", { opacity: 0.12, duration: 0.2 }, 9.7);
      tl.set("#wbTruckFlip", { scaleX: -1 }, 10.1);
      tl.set("#wbCargo", { opacity: 1 }, 10.1);

      tl.set("#wbTruck", { x: 780 }, 10.8);
      tl.to("#wbTruck", { x: 214, duration: 2.7, ease: "power2.out" }, 10.8);
      tl.to(".wb-wheel", { rotation: "+=740", duration: 2.7, ease: "power2.out" }, 10.8);
      tl.to(".wb-cell-active", { opacity: 1, fill: "var(--color-cool)", duration: 0.2, stagger: { each: 0.08, from: "end" } }, 12.0);
      tl.to("#wbSuspension", { rotation: 1.8, y: 3, duration: 0.2, ease: "power2.in" }, 13.3);
      tl.to("#wbSuspension", { rotation: 0, y: 1, duration: 0.35, ease: "power2.out" }, 13.5);
      tl.call(() => setPhase("hold"), [], 13.8);
      tl.to("#wbPerson", { opacity: 1, duration: 0.25 }, 13.8);
      tl.to("#wbSafetyBox", { opacity: 1, duration: 0.25 }, 13.95);
      tl.to("#wbPerson", { x: 42, duration: 1.0, ease: "power2.inOut" }, 15.1);
      tl.to("#wbSafetyBox", { opacity: 0, duration: 0.22 }, 15.9);
      tl.to("#wbPerson", { opacity: 0, duration: 0.3 }, 16.4);

      tl.call(() => {
        setPhase("gross");
        setOutTime(OUT_TIME);
      }, [], 17.2);
      tl.set("#wbReticle", { x: 228, y: 196, scale: 1.15 }, 17.2);
      tl.to("#wbReticle", { opacity: 1, scale: 1, duration: 0.28 }, 17.4);
      tl.to(["#wbShutterLeft", "#wbShutterRight"], { opacity: 0.24, duration: 0.12 }, 17.6);
      tl.to(["#wbShutterLeft", "#wbShutterRight"], { opacity: 0, duration: 0.26 }, 17.75);
      setReading(setGross, 0, GROSS_KG, 18.0, 1.3);
      setReading(setNet, 0, NET_KG, 19.5, 1.0);
      tl.to(".wb-cell-active", { fill: "var(--color-ok)", duration: 0.25 }, 20.6);
      tl.fromTo(
        "#wbPacket",
        { opacity: 1, x: 0, y: 0 },
        { opacity: 1, x: 0, y: -186, duration: 0.45, ease: "power1.inOut" },
        21.0,
      );
      tl.to(
        "#wbPacket",
        { x: 434, y: -186, opacity: 0, duration: 0.65, ease: "power2.out" },
        21.45,
      );
      tl.to("#wbErpNode", { stroke: "var(--color-ok)", duration: 0.25 }, 22.05);

      tl.call(() => setPhase("synced"), [], 22.2);
      tl.to("#wbReticle", { opacity: 0, duration: 0.22 }, 24.0);
      tl.to("#wbEntryRed", { opacity: 0.2, duration: 0.2 }, 24.2);
      tl.to("#wbEntryGreen", { opacity: 1, duration: 0.2 }, 24.2);
      tl.to("#wbTruck", { x: -310, duration: 2.2, ease: "power2.in" }, 24.5);
      tl.to(".wb-wheel", { rotation: "+=700", duration: 2.2, ease: "power2.in" }, 24.5);
      tl.to(".wb-cell-active", { opacity: 0.12, fill: "var(--color-cool)", duration: 0.2 }, 26.7);

      tl.timeScale(1.5);
      tl.seek(22.3);
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  );

  const status = PHASE_COPY[phase];

  return (
    <div
      ref={rootRef}
      data-slot="hero"
      data-kind="product"
      data-alt="Animated Mesto Automations weighbridge schematic drawn with roughjs showing dual ANPR, load cells, safety hold, and offline local LAN ledger"
      data-loop
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <Card className="gap-0 border border-[var(--color-rule)] py-0 ring-0">
        <CardHeader className="flex flex-row flex-nowrap items-center justify-between gap-[var(--space-sm)] px-[var(--space-md)] py-[var(--space-sm)]">
          <div className="flex min-w-0 items-center gap-[var(--space-xs)]">
            <HugeiconsIcon
              icon={ICON_MAP.vehicleLane}
              size={18}
              strokeWidth={1.75}
              className="shrink-0 text-[var(--color-accent)]"
              aria-hidden="true"
            />
            <CardTitle className="truncate font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--color-ink)]">
              Lane 1
              <span className="hidden sm:inline"> telemetry</span>
            </CardTitle>
            <SketchBadge
              seed={91}
              tone={
                status.tone === "person"
                  ? BADGE_TONES.person
                  : status.tone === "ok"
                    ? BADGE_TONES.ok
                    : BADGE_TONES.cool
              }
              className="shrink-0"
            >
              <HugeiconsIcon
                icon={
                  status.tone === "person"
                    ? ICON_MAP.security
                    : status.tone === "ok"
                      ? ICON_MAP.confirmed
                      : ICON_MAP.offline
                }
                size={13}
                strokeWidth={1.75}
                data-icon="inline-start"
                aria-hidden="true"
              />
              {status.text}
            </SketchBadge>
          </div>

          <CardAction className="self-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => setUserPaused((p) => !p)}
              aria-pressed={userPaused}
              aria-label={userPaused ? "Play weighbridge animation" : "Pause weighbridge animation"}
              className="min-h-11 min-w-11 shrink-0 bg-[var(--color-paper)] px-3 text-sm"
            >
              <HugeiconsIcon
                icon={userPaused ? ICON_MAP.play : ICON_MAP.pause}
                size={14}
                strokeWidth={1.75}
                data-icon="inline-start"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">{userPaused ? "Play" : "Pause"}</span>
            </Button>
          </CardAction>
        </CardHeader>

        <Separator />

        <CardContent className="p-0">
        <div className="relative bg-[var(--color-paper-3)]">
          <svg
            viewBox="0 0 720 296"
            className="block h-auto w-full"
            role="img"
            aria-label="Weighbridge telemetry system diagram: an empty truck enters from the IN gate on the left for tare weight, leaves to load, returns loaded from the right where a person triggers a hold before clearing, then gross and net weights route to the offline local LAN ledger before exit at the OUT gate."
          >
          <g stroke="var(--color-rule)" strokeOpacity="0.65" strokeWidth="0.75">
            {[64, 128, 192, 248].map((y) => (
              <line key={`h-${y}`} x1="0" y1={y} x2="720" y2={y} />
            ))}
            {[120, 240, 360, 480, 600].map((x) => (
              <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="296" />
            ))}
          </g>

          <path
            d="M 138 232 L 138 46 L 572 46"
            fill="none"
            stroke="var(--color-rule-2)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle id="wbPacket" cx="138" cy="232" r="5" fill="var(--color-cool)" opacity="0" />

          <g transform="translate(572, 24)">
            <rect
              id="wbErpNode"
              x="0"
              y="0"
              width="124"
              height="44"
              rx="6"
              fill="var(--color-paper-2)"
              stroke="var(--color-rule-2)"
              strokeWidth="1.75"
            />
            <text
              x="62"
              y="19"
              textAnchor="middle"
              fill="var(--color-ink)"
              fontSize="12.5"
              fontFamily="var(--font-display)"
              fontWeight="600"
            >
              LAN ledger
            </text>
            <text
              x="62"
              y="34"
              textAnchor="middle"
              fill="var(--color-cool)"
              fontSize="10"
              fontFamily="var(--font-outlier)"
            >
              Offline + SHA-256
            </text>
          </g>

          <g>
            <RoughPaths paths={SKETCH.mastLeft} />
            <RoughPaths paths={SKETCH.armLeft} />
            <rect
              x="98"
              y="96"
              width="24"
              height="10"
              rx="2"
              transform="rotate(18 110 101)"
              fill="var(--color-paper-2)"
              stroke="var(--color-cool)"
              strokeWidth="1.5"
            />
            <text
              x="62"
              y="74"
              textAnchor="middle"
              fill="var(--color-ink-2)"
              fontSize="12"
              fontFamily="var(--font-body)"
              fontWeight="500"
            >
              ANPR rear
            </text>
            <polygon
              id="wbShutterLeft"
              points="120,106 196,242 292,242"
              fill="var(--color-cool)"
              opacity="0"
            />
          </g>

          <g>
            <RoughPaths paths={SKETCH.mastRight} />
            <RoughPaths paths={SKETCH.armRight} />
            <rect
              x="502"
              y="100"
              width="26"
              height="10"
              rx="2"
              transform="rotate(-20 515 105)"
              fill="var(--color-paper-2)"
              stroke="var(--color-cool)"
              strokeWidth="1.5"
            />
            <text
              x="570"
              y="88"
              textAnchor="middle"
              fill="var(--color-ink-2)"
              fontSize="12"
              fontFamily="var(--font-body)"
              fontWeight="500"
            >
              ANPR front
            </text>
            <polygon
              id="wbScanBeam"
              points="508,110 434,242 508,242"
              fill="var(--color-cool)"
              opacity="0"
            />
            <polygon
              id="wbShutterRight"
              points="508,110 416,242 528,242"
              fill="var(--color-cool)"
              opacity="0"
            />
          </g>

          <g transform="translate(88, 184)">
            <text
              x="7"
              y="-8"
              textAnchor="middle"
              fill="var(--color-ink-2)"
              fontSize="11"
              fontFamily="var(--font-outlier)"
              fontWeight="600"
            >
              IN
            </text>
            <rect x="0" y="0" width="14" height="32" rx="3" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" />
            <circle id="wbEntryRed" cx="7" cy="10" r="3.5" fill="var(--color-bad)" opacity="0.2" />
            <circle id="wbEntryGreen" cx="7" cy="22" r="3.5" fill="var(--color-ok)" opacity="1" />
            <line x1="7" y1="32" x2="7" y2="64" stroke="var(--color-ink-2)" strokeWidth="2" />
          </g>
          <g transform="translate(646, 184)">
            <text
              x="7"
              y="-8"
              textAnchor="middle"
              fill="var(--color-ink-2)"
              fontSize="11"
              fontFamily="var(--font-outlier)"
              fontWeight="600"
            >
              OUT
            </text>
            <rect x="0" y="0" width="14" height="32" rx="3" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" />
            <circle id="wbExitRed" cx="7" cy="10" r="3.5" fill="var(--color-bad)" opacity="1" />
            <circle id="wbExitGreen" cx="7" cy="22" r="3.5" fill="var(--color-ok)" opacity="0.2" />
            <line x1="7" y1="32" x2="7" y2="64" stroke="var(--color-ink-2)" strokeWidth="2" />
          </g>

          <RoughPaths paths={SKETCH.runway} />
          <RoughPaths paths={SKETCH.rampLeft} />
          <RoughPaths paths={SKETCH.rampRight} />
          <RoughPaths paths={SKETCH.pit} />
          <RoughPaths paths={SKETCH.deck} />

          {SKETCH.cells.map((cell) => (
            <g key={cell.id} transform={`translate(${cell.x}, 243)`}>
              <RoughPaths paths={cell.paths} />
              <rect
                className="wb-cell-active"
                x="-7"
                y="4"
                width="14"
                height="8"
                rx="1"
                fill="var(--color-cool)"
                opacity="0.15"
              />
              <text
                x="0"
                y="38"
                textAnchor="middle"
                fill="var(--color-ink-2)"
                fontSize="11"
                fontFamily="var(--font-outlier)"
              >
                {cell.label}
              </text>
            </g>
          ))}

          <g id="wbTruck" transform="translate(214, 112)">
            <g id="wbTruckFlip">
              <g id="wbSuspension">
                <RoughPaths paths={SKETCH.chassis} />
                <g id="wbCargo" opacity="0">
                  <RoughPaths paths={SKETCH.cargo} />
                </g>
                <RoughPaths paths={SKETCH.rack} />
                <line x1="20" y1="36" x2="188" y2="36" stroke="var(--color-ink)" strokeWidth="2" />
                {[20, 62, 104, 146, 188].map((x) => (
                  <line key={`stake-${x}`} x1={x} y1="36" x2={x} y2="60" stroke="var(--color-ink)" strokeWidth="2" />
                ))}
                <RoughPaths paths={SKETCH.cab} />
                <RoughPaths paths={SKETCH.windshield} />
                <rect x="270" y="78" width="6" height="12" rx="1" fill="var(--color-cool)" />
              </g>
              <g className="wb-wheel" transform="translate(70, 106)">
                <RoughPaths paths={SKETCH.wheelOuter} />
                <RoughPaths paths={SKETCH.wheelInner} />
                <line x1="-5" y1="0" x2="5" y2="0" stroke="var(--color-ink)" strokeWidth="1.5" />
              </g>
              <g className="wb-wheel" transform="translate(218, 106)">
                <RoughPaths paths={SKETCH.wheelOuter} />
                <RoughPaths paths={SKETCH.wheelInner} />
                <line x1="-5" y1="0" x2="5" y2="0" stroke="var(--color-ink)" strokeWidth="1.5" />
              </g>
            </g>
          </g>

          <g id="wbReticle" transform="translate(484, 196)" opacity="0">
            <rect
              x="-24"
              y="-14"
              width="48"
              height="26"
              rx="3"
              fill="none"
              stroke="var(--color-cool)"
              strokeWidth="1.75"
              strokeDasharray="4 3"
            />
            <rect
              x="-46"
              y="-48"
              width="92"
              height="22"
              rx="4"
              fill="var(--color-paper-2)"
              stroke="var(--color-cool)"
              strokeWidth="1.4"
            />
            <text
              x="0"
              y="-33"
              textAnchor="middle"
              fill="var(--color-cool)"
              fontSize="11"
              fontFamily="var(--font-outlier)"
            >
              {PLATE}
            </text>
          </g>

          <g transform="translate(550, 166)">
            <g id="wbPerson" opacity="0">
              <circle cx="14" cy="10" r="7" fill="var(--color-person)" />
              <rect x="7" y="19" width="14" height="24" rx="3" fill="var(--color-person)" />
              <line x1="10" y1="43" x2="9" y2="66" stroke="var(--color-person)" strokeWidth="4" strokeLinecap="round" />
              <line x1="18" y1="43" x2="19" y2="66" stroke="var(--color-person)" strokeWidth="4" strokeLinecap="round" />
              <g id="wbSafetyBox" opacity="0">
                <rect
                  x="-6"
                  y="-4"
                  width="40"
                  height="74"
                  rx="3"
                  fill="none"
                  stroke="var(--color-person)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <rect x="-26" y="-28" width="80" height="20" rx="4" fill="var(--color-person)" />
                <text
                  x="14"
                  y="-14"
                  textAnchor="middle"
                  fill="var(--color-paper-2)"
                  fontSize="11"
                  fontFamily="var(--font-body)"
                  fontWeight="500"
                >
                  Hold zone
                </text>
              </g>
            </g>
          </g>
        </svg>
      </div>

      <Separator />

      <dl className="grid grid-cols-2 gap-x-[var(--space-md)] gap-y-[var(--space-sm)] px-[var(--space-md)] py-[var(--space-md)] sm:grid-cols-3">
        <div className="min-w-0">
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
            <HugeiconsIcon icon={ICON_MAP.vehiclePlate} size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Vehicle</span>
          </dt>
          <dd className="measured mt-[var(--space-3xs)] truncate text-md font-medium text-[var(--color-ink)]">
            {plate}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
            <HugeiconsIcon icon={ICON_MAP.inTime} size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>In</span>
          </dt>
          <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
            {inTime}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
            <HugeiconsIcon icon={ICON_MAP.outTime} size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Out</span>
          </dt>
          <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
            {outTime}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
            <HugeiconsIcon icon={ICON_MAP.tare} size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Tare</span>
          </dt>
          <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
            {tare}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-muted)]">
            <HugeiconsIcon icon={ICON_MAP.gross} size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Gross</span>
          </dt>
          <dd className="measured mt-[var(--space-3xs)] text-md font-medium text-[var(--color-ink)]">
            {gross}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="inline-flex items-center gap-[var(--space-2xs)] text-xs font-normal text-[var(--color-cool)]">
            <HugeiconsIcon icon={ICON_MAP.net} size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Net weight</span>
          </dt>
          <dd className="measured mt-[var(--space-3xs)] flex items-center gap-[var(--space-2xs)] text-md font-medium text-[var(--color-cool)]">
            <span>{net}</span>
            {net !== "Pending" ? (
              <HugeiconsIcon icon={ICON_MAP.check} size={14} strokeWidth={2} aria-hidden="true" />
            ) : null}
          </dd>
        </div>
      </dl>
      </CardContent>

      <CardFooter className="hidden flex-col items-stretch border-t bg-[var(--color-paper-2)] p-0 sm:flex">
        <ul className="w-full divide-y divide-[var(--color-rule)]">
          {EVENT_LOG.map((entry) => {
            const isActive = entry.activeOn.includes(phase);
            const rowTone = !isActive
              ? ""
              : entry.tone === "person"
                ? "bg-[var(--color-person-soft)]"
                : entry.tone === "ok"
                  ? "bg-[var(--color-ok-soft)]"
                  : "bg-[var(--color-cool-soft)]";
            const channelTone =
              entry.tone === "person"
                ? "text-[var(--color-person)]"
                : entry.tone === "ok"
                  ? "text-[var(--color-ok)]"
                  : "text-[var(--color-cool)]";

            return (
              <li
                key={entry.id}
                className={`grid grid-cols-[auto_6.25rem_minmax(0,1fr)] items-center gap-[var(--space-md)] px-[var(--space-md)] py-[var(--space-sm)] text-sm transition-[background-color] duration-[var(--dur-short)] ease-[var(--ease-out)] ${rowTone}`}
              >
                <span className="measured text-xs text-[var(--color-muted)]">{entry.time}</span>
                <span className={`inline-flex items-center gap-[var(--space-2xs)] font-medium ${channelTone}`}>
                  <HugeiconsIcon icon={entry.icon} size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{entry.channel}</span>
                </span>
                <span className="truncate text-[var(--color-ink-2)]">{entry.message}</span>
              </li>
            );
          })}
        </ul>
      </CardFooter>
      </Card>
    </div>
  );
}
