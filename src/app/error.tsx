"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="shell page-space"><div className="empty" role="alert"><h1>This page couldn’t load.</h1><p>Try again or return to the CineHour home page.</p><div className="buttons"><button className="button primary" onClick={reset}>Try again</button><Link className="button secondary" href="/">Home</Link></div></div></div>;
}
