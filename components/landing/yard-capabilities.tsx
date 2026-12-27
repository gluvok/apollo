import { CameraReuseCard } from "./capabilities/camera-reuse-card";
import { OfflineLanCard } from "./capabilities/offline-lan-card";

export function YardCapabilities() {
  return (
    <section id="features" aria-label="Yard capabilities" className="section-open-lg">
      <div className="site-container">
        <div className="max-w-[58ch]">
          <h2 className="text-section font-semibold leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)]">
            Built for rain, outages and busy yards.
          </h2>
          <p className="lead mt-[var(--space-md)] text-[var(--color-ink-2)]">
            Dust, rain, patchy internet and high-volume gate traffic.
          </p>
        </div>

        <div className="mt-[var(--space-xl)] grid grid-cols-1 gap-[var(--gap-columns)] lg:grid-cols-12">
          <OfflineLanCard />
          <CameraReuseCard />
        </div>
      </div>
    </section>
  );
}
