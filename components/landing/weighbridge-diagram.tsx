"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BADGE_TONES } from "./badge-tones";
import { ICON_MAP } from "./icon-map";
import { SketchBadge } from "./sketch-primitives";
import {
  formatKg,
  GROSS_KG,
  IN_TIME,
  NET_KG,
  OUT_TIME,
  PHASE_COPY,
  PLATE,
  TARE_KG,
  type PhaseState,
} from "./weighbridge/sketch-geometry";
import { TelemetryEventLog, TelemetryReadout } from "./weighbridge/telemetry-readout";
import { WeighbridgeScene } from "./weighbridge/weighbridge-scene";

gsap.registerPlugin(useGSAP);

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
          <WeighbridgeScene />
          <Separator />
          <TelemetryReadout
            plate={plate}
            inTime={inTime}
            outTime={outTime}
            tare={tare}
            gross={gross}
            net={net}
          />
        </CardContent>

        <TelemetryEventLog phase={phase} />
      </Card>
    </div>
  );
}
