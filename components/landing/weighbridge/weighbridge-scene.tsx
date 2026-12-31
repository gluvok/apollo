import type { RoughSvgPath } from "@/lib/sketch";
import { PLATE, SKETCH } from "./sketch-geometry";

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

function WheelSvg({ cx }: { cx: number }) {
  return (
    <g className="wb-wheel" transform={`translate(${cx}, 106)`}>
      <RoughPaths paths={SKETCH.wheelOuter} />
      <RoughPaths paths={SKETCH.wheelSidewall} />
      <RoughPaths paths={SKETCH.wheelRim} />
      <line x1="-5" y1="0" x2="5" y2="0" stroke="var(--color-ink-2)" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="0" y1="-5" x2="0" y2="5" stroke="var(--color-ink-2)" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="0" cy="-9.5" r="1.2" fill="var(--color-ink-2)" />
      <circle cx="9.5" cy="0" r="1.2" fill="var(--color-ink-2)" />
      <circle cx="0" cy="9.5" r="1.2" fill="var(--color-ink-2)" />
      <circle cx="-9.5" cy="0" r="1.2" fill="var(--color-ink-2)" />
    </g>
  );
}

function TruckSvg() {
  return (
    <g id="wbTruck" transform="translate(214, 112)">
      <g id="wbTruckFlip">
        <g id="wbSuspension">
          <RoughPaths paths={SKETCH.chassis} />
          <RoughPaths paths={SKETCH.fuelTank} />
          <RoughPaths paths={SKETCH.batteryBox} />
          <line x1="46" y1="96" x2="46" y2="114" stroke="var(--color-ink-2)" strokeWidth="2" strokeLinecap="round" />
          <line x1="194" y1="96" x2="194" y2="113" stroke="var(--color-ink-2)" strokeWidth="2" strokeLinecap="round" />
          <rect x="40" y="96" width="5" height="2.5" rx="1" fill="var(--color-person)" />
          <rect x="102" y="96" width="5" height="2.5" rx="1" fill="var(--color-person)" />

          <g id="wbCargo" opacity="0">
            <RoughPaths paths={SKETCH.cargo} />
          </g>
          <RoughPaths paths={SKETCH.rack} />
          <line x1="20" y1="36" x2="188" y2="36" stroke="var(--color-ink)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="20" y1="48" x2="188" y2="48" stroke="var(--color-ink-2)" strokeWidth="1" strokeOpacity="0.55" />
          {[20, 62, 104, 146, 188].map((x) => (
            <line key={`stake-${x}`} x1={x} y1="36" x2={x} y2="60" stroke="var(--color-ink)" strokeWidth="1.75" strokeLinecap="round" />
          ))}
          <rect x="14" y="79" width="4" height="9" rx="1" fill="var(--color-bad)" opacity="0.85" />

          <rect x="236" y="27" width="7" height="3" rx="1.5" fill="var(--color-person)" opacity="0.85" />
          <RoughPaths paths={SKETCH.cab} />
          <RoughPaths paths={SKETCH.windshield} />
          <line x1="208" y1="34" x2="208" y2="92" stroke="var(--color-ink-2)" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="208" y1="68" x2="272" y2="68" stroke="var(--color-ink-2)" strokeWidth="1" strokeOpacity="0.45" />
          <rect x="214" y="72" width="8" height="2.5" rx="1" fill="var(--color-ink-2)" />
          <line x1="258" y1="53" x2="266" y2="53" stroke="var(--color-ink-2)" strokeWidth="1.2" />
          <rect x="264" y="47" width="4" height="12" rx="1.5" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.1" />
          <line x1="264" y1="74" x2="272" y2="74" stroke="var(--color-ink-2)" strokeWidth="1.1" strokeOpacity="0.6" />
          <line x1="264" y1="78" x2="272" y2="78" stroke="var(--color-ink-2)" strokeWidth="1.1" strokeOpacity="0.6" />
          <rect x="269" y="78" width="5" height="9" rx="1" fill="var(--color-cool-soft)" stroke="var(--color-cool)" strokeWidth="1.1" />
          <rect x="268" y="89" width="9" height="7" rx="1.5" fill="var(--color-paper-3)" stroke="var(--color-ink)" strokeWidth="1.2" />

          <path d="M 48 106 A 22 22 0 0 1 92 106" fill="none" stroke="var(--color-ink-2)" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 196 106 A 22 22 0 0 1 240 106" fill="none" stroke="var(--color-ink-2)" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        <WheelSvg cx={70} />
        <WheelSvg cx={218} />
      </g>
    </g>
  );
}

export function WeighbridgeScene() {
  return (
    <div className="relative bg-[var(--color-paper-3)]">
      <svg
        viewBox="0 0 720 296"
        className="block h-auto w-full"
        role="img"
        aria-label="Weighbridge telemetry system diagram: an empty truck enters from the IN gate on the left for tare weight, leaves to load, returns loaded from the right where a person triggers a hold before clearing, then gross and net weights route to the offline local LAN ledger before exit at the OUT gate."
      >
        <g stroke="var(--color-rule)" strokeOpacity="0.6" strokeWidth="0.75">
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
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle id="wbPacket" cx="138" cy="232" r="4.5" fill="var(--color-cool)" opacity="0" />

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
            strokeWidth="1.4"
          />
          <text className="max-sm:translate-y-[10px] max-sm:text-[20px]" x="62" y="19" textAnchor="middle" fill="var(--color-ink)" fontSize="12.5" fontFamily="var(--font-display)" fontWeight="600">
            LAN ledger
          </text>
          <text className="max-sm:hidden" x="62" y="34" textAnchor="middle" fill="var(--color-cool)" fontSize="10" fontFamily="var(--font-outlier)">
            Offline + SHA-256
          </text>
        </g>

        <g>
          <RoughPaths paths={SKETCH.mastLeft} />
          <RoughPaths paths={SKETCH.armLeft} />
          <rect x="98" y="96" width="24" height="10" rx="2" transform="rotate(18 110 101)" fill="var(--color-paper-2)" stroke="var(--color-cool)" strokeWidth="1.25" />
          <text className="max-sm:text-[22px]" x="62" y="74" textAnchor="middle" fill="var(--color-ink-2)" fontSize="12" fontFamily="var(--font-body)" fontWeight="500">
            ANPR rear
          </text>
          <polygon id="wbShutterLeft" points="120,106 196,242 292,242" fill="var(--color-cool)" opacity="0" />
        </g>

        <g>
          <RoughPaths paths={SKETCH.mastRight} />
          <RoughPaths paths={SKETCH.armRight} />
          <rect x="502" y="100" width="26" height="10" rx="2" transform="rotate(-20 515 105)" fill="var(--color-paper-2)" stroke="var(--color-cool)" strokeWidth="1.25" />
          <text className="max-sm:-translate-x-[16px] max-sm:text-[22px]" x="570" y="88" textAnchor="middle" fill="var(--color-ink-2)" fontSize="12" fontFamily="var(--font-body)" fontWeight="500">
            ANPR front
          </text>
          <polygon id="wbScanBeam" points="508,110 434,242 508,242" fill="var(--color-cool)" opacity="0" />
          <polygon id="wbShutterRight" points="508,110 416,242 528,242" fill="var(--color-cool)" opacity="0" />
        </g>

        <g transform="translate(88, 184)">
          <text className="max-sm:text-[22px]" x="7" y="-8" textAnchor="middle" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-outlier)" fontWeight="600">
            IN
          </text>
          <rect x="0" y="0" width="14" height="32" rx="3" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" strokeWidth="1.1" />
          <circle id="wbEntryRed" cx="7" cy="10" r="3.5" fill="var(--color-bad)" opacity="0.2" />
          <circle id="wbEntryGreen" cx="7" cy="22" r="3.5" fill="var(--color-ok)" opacity="1" />
          <line x1="7" y1="32" x2="7" y2="64" stroke="var(--color-rule-2)" strokeWidth="1.6" />
        </g>
        <g transform="translate(646, 184)">
          <text className="max-sm:text-[22px]" x="7" y="-8" textAnchor="middle" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-outlier)" fontWeight="600">
            OUT
          </text>
          <rect x="0" y="0" width="14" height="32" rx="3" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" strokeWidth="1.1" />
          <circle id="wbExitRed" cx="7" cy="10" r="3.5" fill="var(--color-bad)" opacity="1" />
          <circle id="wbExitGreen" cx="7" cy="22" r="3.5" fill="var(--color-ok)" opacity="0.2" />
          <line x1="7" y1="32" x2="7" y2="64" stroke="var(--color-rule-2)" strokeWidth="1.6" />
        </g>

        <RoughPaths paths={SKETCH.runway} />
        <RoughPaths paths={SKETCH.rampLeft} />
        <RoughPaths paths={SKETCH.rampRight} />
        <RoughPaths paths={SKETCH.pit} />
        <RoughPaths paths={SKETCH.deck} />

        {SKETCH.cells.map((cell) => (
          <g key={cell.id} transform={`translate(${cell.x}, 243)`}>
            <RoughPaths paths={cell.paths} />
            <rect className="wb-cell-active" x="-7" y="4" width="14" height="8" rx="1" fill="var(--color-cool)" opacity="0.15" />
            <text className="max-sm:text-[22px]" x="0" y="38" textAnchor="middle" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-outlier)">
              {cell.label}
            </text>
          </g>
        ))}

        <TruckSvg />

        <g id="wbReticle" transform="translate(484, 196)" opacity="0">
          <rect x="-24" y="-14" width="48" height="26" rx="3" fill="none" stroke="var(--color-cool)" strokeWidth="1.4" strokeDasharray="4 3" />
          <rect className="max-sm:hidden" x="-46" y="-48" width="92" height="22" rx="4" fill="var(--color-paper-2)" stroke="var(--color-cool)" strokeWidth="1.2" />
          <text className="max-sm:hidden" x="0" y="-33" textAnchor="middle" fill="var(--color-cool)" fontSize="11" fontFamily="var(--font-outlier)">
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
              <rect x="-6" y="-4" width="40" height="74" rx="3" fill="none" stroke="var(--color-person)" strokeWidth="1.25" strokeDasharray="4 3" />
              <rect className="max-sm:hidden" x="-26" y="-28" width="80" height="20" rx="4" fill="var(--color-person)" />
              <text className="max-sm:hidden" x="14" y="-14" textAnchor="middle" fill="var(--color-paper-2)" fontSize="11" fontFamily="var(--font-body)" fontWeight="500">
                Hold zone
              </text>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
