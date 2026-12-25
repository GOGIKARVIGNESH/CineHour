import { Empty } from "@/components/cards";

export default function NotFound() {
  return <div className="shell page-space"><h1 className="sr-only">Page not found</h1><Empty title="This page isn’t in the programme." href="/" action="Back to CineHour">The link may have changed, or the title may have been removed from the catalogue.</Empty></div>;
}
