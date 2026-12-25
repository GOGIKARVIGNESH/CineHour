import Image from "next/image";
import { PageIntro } from "@/components/cards";

export const metadata = { title: "Attribution" };
export default function Attribution() {
  return <div className="shell page-space prose">
    <PageIntro title="Attribution"/>
    <h2>TMDB</h2>
    <p><a href="https://www.themoviedb.org/" rel="noreferrer"><Image src="/tmdb-logo.svg" width={72} height={52} alt="The Movie Database" unoptimized/></a></p>
    <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    <p>Catalogue data, title artwork, credits and selected metadata come from TMDB. Artwork remains the property of the respective rights holders. CineHour uses this material for non-commercial discovery.</p>
    <p>The unmodified TMDB attribution mark is by Travis Bell, as documented on <a href="https://commons.wikimedia.org/wiki/File:Tmdb.new.logo.svg">Wikimedia Commons</a>.</p>
    <h2>JustWatch</h2>
    <p>Streaming availability comes from <a href="https://www.justwatch.com/">JustWatch</a> via TMDB. Region, access model, audio options and upcoming schedules can change.</p>
    <h2>Typography and icons</h2>
    <p>Space Grotesk and DM Sans are distributed under the SIL Open Font License. Interface icons are from <a href="https://lucide.dev/">Lucide</a>.</p>
  </div>;
}
