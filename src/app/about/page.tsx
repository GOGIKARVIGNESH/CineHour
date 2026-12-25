import Link from "next/link";
import { PageIntro } from "@/components/cards";

export const metadata = { title: "About CineHour" };
export default function About() {
  return <div className="shell page-space prose">
    <PageIntro title="About CineHour">Every mood has a movie.</PageIntro>
    <p>CineHour is a cinema discovery club for finding your next film or series. Browse world cinema, follow a franchise or describe the kind of story you want to watch.</p>
    <h2>How discovery works</h2>
    <p>CineHour reads supported phrases into catalogue filters. Recommendations consider genre, language, runtime, catalogue votes and your saved interests where available. Each result explains the criteria it used.</p>
    <h2>Catalogue and artwork</h2>
    <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    <p>Read about the catalogue and provider sources on the <Link href="/attribution">attribution page</Link>.</p>
  </div>;
}
