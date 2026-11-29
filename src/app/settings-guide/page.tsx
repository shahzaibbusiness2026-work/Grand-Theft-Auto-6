import Link from "next/link";
import { SiteShell } from "@/components/shells";
import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/page-metadata";
import {
  RETAIL_HDR_MENU,
  ROCKSTAR_ACCESSIBILITY,
  ROCKSTAR_CONSOLE_PERFORMANCE,
  ROCKSTAR_CONTROL_SETTINGS,
} from "@/lib/published-guide-revisions";

const title = "GTA 6 Settings Guide for PS5 and Xbox";
const description = "Find GTA 6’s HDR, controls, camera, subtitles and audio settings. See the 30 FPS console target and setup guides for PS5, PS5 Pro and Xbox Series X|S.";
const textLink = "font-semibold text-primary underline";

export const metadata: Metadata = {
  openGraph: { ...pageOpenGraph("/settings-guide"), title, description },
  title,
  description,
  alternates: { canonical: "/settings-guide" },
  robots: { index: true, follow: true },
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="rounded-xl border border-white/10 bg-black/20 p-5 sm:p-6">
      <h2 id={id} className="font-bold text-xl mb-3">{title}</h2>
      <div className="text-sm text-foreground/75 leading-relaxed space-y-2">{children}</div>
    </section>
  );
}

export default function SettingsGuidePage() {
  return (
    <SiteShell>
      <div className="container-site py-8">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">Guides</p>
          <h1 className="font-display text-4xl sm:text-5xl font-black uppercase leading-tight tracking-tight text-foreground mt-2">
            GTA 6 Settings Guide
          </h1>
          <p className="text-foreground/70 mt-3">
            Pause GTA 6 and select <strong>Settings</strong>. Open <strong>Display</strong> for HDR, {" "}
            <strong>Control Scheme</strong> for button layouts or <strong>UI</strong> for subtitles.
            The PS5 and Xbox Series X|S versions target <strong>30 FPS</strong> and offer no selectable 60 FPS performance mode as of 29 November 2026.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Reviewed <time dateTime="2026-11-29">29 November 2026</time> against Rockstar documentation and retail menu captures.
          </p>
        </div>
        <div className="grid gap-4">
          <Section id="where-settings-live" title="Where to find each in-game setting">
            <dl className="grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-foreground">Control Scheme</dt>
                <dd>Preview Default, Classic or Left-Handed. Find button bindings in the <Link href="/controls" className={textLink}>PS5 and Xbox controls guide</Link>.</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Controller</dt>
                <dd>Change look and aim sensitivity, stick deadzones and inversion. DualSense users can adjust vibration and adaptive triggers.</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Gameplay</dt>
                <dd>Open movement, combat and gameplay accessibility settings.</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Display</dt>
                <dd>Open HDR Calibration for Max Brightness, Black Levels and Paper White. Visual Effects includes motion blur strength.</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">UI → Subtitles &amp; Captions</dt>
                <dd>Adjust subtitles and captions. The UI tab also covers HUD and reticle options.</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Camera</dt>
                <dd>Adjust camera-follow speed and camera shake.</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Audio</dt>
                <dd>Adjust dialogue and effects volume, mono output, screen narration and audio descriptions. Narration and descriptions are available in English.</dd>
              </div>
            </dl>
            <p className="pt-2">
              <a href={ROCKSTAR_CONTROL_SETTINGS} className={textLink}>Rockstar’s settings menu reference</a>{" · "}
              <a href={ROCKSTAR_ACCESSIBILITY} className={textLink}>Accessibility options</a>{" · "}
              <a href={RETAIL_HDR_MENU} className={textLink}>PS5 retail Display menu captures</a>
            </p>
          </Section>
          <Section id="console-performance" title="Console frame rate and PS5 Pro graphics">
            <p>Rockstar’s target is 30 FPS on PS5, PS5 Pro, Xbox Series X and Series S. The publisher confirms PSSR reconstruction and Pro-only ray-traced shadows on PS5 Pro. <a href={ROCKSTAR_CONSOLE_PERFORMANCE} className={textLink}>Rockstar’s announcement</a></p>
            <p>Frame rates can dip below the target under load. The <Link href="/news/gta-6-fps-performance" className={textLink}>console performance comparison</Link> explains Digital Foundry’s retail measurements. Video-output settings such as 120 Hz and VRR are managed by your console and display.</p>
          </Section>
          <Section id="platform-guides" title="Setup guides by console">
            <ul className="list-disc space-y-2 pl-5">
              <li>Calibrate the picture and adjust DualSense in the <Link href="/guides/best-gta-6-settings-ps5" className={textLink}>PS5 setup guide</Link>.</li>
              <li>Check the output signal, PSSR and shadows in the <Link href="/guides/best-gta-6-settings-ps5-pro" className={textLink}>PS5 Pro setup guide</Link>.</li>
              <li>Find display, controller and cloud settings in the <Link href="/guides/best-gta-6-settings-xbox-series-x" className={textLink}>Xbox Series X|S setup guide</Link>.</li>
            </ul>
          </Section>
        </div>
      </div>
    </SiteShell>
  );
}
