import { PageIntro } from "@/components/cards";

export const metadata = { title: "Privacy" };
export default function Privacy() {
  return <div className="shell page-space prose">
    <PageIntro title="Privacy"/>
    <h2>Browsing and account data</h2>
    <p>You can browse without signing in. CineHour stores your theme, guest watchlist and guest recommendation feedback in your browser. Clearing site data removes these local choices. Guest records are not copied to an account.</p>
    <p>If you create an account, Supabase Auth processes your email and credentials. Your saved titles, reviews, viewing history, preferences and progress are stored in Supabase and used to run the library and personalize discovery. Authentication cookies maintain your session.</p>
    <h2>What others can see</h2>
    <p>Profiles and collections are private by default. Publishing a profile exposes your display name and bio. Publishing a collection exposes its name, description and selected titles. You can revert sharing in your settings. Discovery and Watch Together links include the selected filters and query text in the address.</p>
    <h2>External services</h2>
    <p>Catalogue queries go to TMDB. Server requests to TMDB do not include your account identity. If you open a trailer or a provider page, the destination handles your visit under its own privacy terms. Your hosting platform may process request and error logs.</p>
    <h2>Managing your information</h2>
    <p>Use the account and library controls to update profile details, unpublish or delete collections, and remove diary entries or saved titles. The service worker caches a generic offline page only. CineHour uses no advertising or analytics trackers.</p>
  </div>;
}
