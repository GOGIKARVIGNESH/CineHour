import Link from "next/link";
import { ArrowRight, Brain, Coffee, Compass, Eye, Flame, Heart, Leaf, Moon, Shuffle, Smile, Sparkles, Sun, Video, Waves, Zap } from "lucide-react";
import { moods } from "@/lib/recommend";

const icons = { sun: Sun, smile: Smile, waves: Waves, zap: Zap, heart: Heart, brain: Brain, coffee: Coffee, moon: Moon, tape: Video,
  eye: Eye, flame: Flame, compass: Compass, leaf: Leaf, shuffle: Shuffle } as const;
export function MoodIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = icons[name as keyof typeof icons] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.65} aria-hidden="true"/>;
}

export function MoodPreview() {
  return <section className="mood-preview content-section" aria-labelledby="mood-heading">
    <div className="section-head">
      <div><p className="kicker"><span/> Find your next watch</p><h2 id="mood-heading">Tonight, I’m in the mood for...</h2></div>
      <Link href="/discover" className="text-link">All moods <ArrowRight size={17}/></Link>
    </div>
    <div className="mood-grid">{[...moods.slice(0, 6), moods[moods.length - 1]].map(mood =>
      <Link key={mood.key} href={mood.key === "surprise" ? "/discover?mode=roulette" : `/discover?mood=${mood.key}`} className={`mood-tile mood-${mood.key}`}>
        <MoodIcon name={mood.icon} /><span>{mood.short}</span>
      </Link>)}</div>
  </section>;
}
