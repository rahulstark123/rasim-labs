import { LogoMark } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { VISION_MISSION } from "@/data/content";
import { ICONS } from "@/lib/icons";

export function VisionMission() {
  return (
    <section id="vision" className="relative overflow-hidden bg-black py-28 text-white sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-start justify-between gap-8">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-widest text-zinc-400">{VISION_MISSION.eyebrow}</p>
            <h2 className="mt-5 text-balance text-4xl font-bold tracking-[-0.01em] sm:text-6xl">{VISION_MISSION.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="hidden shrink-0 text-white md:block">
            <LogoMark className="size-28 lg:size-36" />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-20">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-zinc-400">Vision</p>
            <p className="mt-5 text-2xl leading-snug sm:text-4xl sm:leading-tight">{VISION_MISSION.vision}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-sm font-medium uppercase tracking-widest text-zinc-400">Mission</p>
            <p className="mt-5 text-2xl leading-snug sm:text-4xl sm:leading-tight">{VISION_MISSION.mission}</p>
          </Reveal>
        </div>

        <ul className="mt-24 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {VISION_MISSION.values.map((value) => {
            const Icon = ICONS[value.icon];
            return (
              <li key={value.title} className="bg-black p-8">
                <Icon className="size-6 text-white" aria-hidden="true" />
                <h3 className="mt-6 font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{value.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
