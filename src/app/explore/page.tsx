import { PageIntro } from "@/components/cards";
import { ShelfLinks } from "@/components/shelves";

export const metadata = { title: "Explore" };
export default function Explore() {
  return <div className="shell page-space"><PageIntro title="Explore cinema">Browse by place, time, franchise or the people who made it.</PageIntro><ShelfLinks /></div>;
}
