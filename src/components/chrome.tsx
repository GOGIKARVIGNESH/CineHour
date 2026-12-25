"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bookmark, Compass, Film, House, Moon, Search, Sun, UserRound, X } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";

export function Mark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><rect x="3.5" y="5" width="25" height="22" rx="5" stroke="currentColor" strokeWidth="1.7"/><path d="m13 11 9 5-9 5v-10Z" fill="currentColor"/><path d="M7 10h2m-2 6h2m-2 6h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></span>;
}

export function Brand() {
  return <Link href="/" className="brand" aria-label="CineHour home"><Mark /><span>Cine<span>Hour</span></span></Link>;
}

const navigation = [
  ["Home", "/", House], ["Discover", "/discover", Compass], ["Movies", "/movies", Film],
  ["Series", "/series", Film], ["Universes", "/universes", Compass], ["Library", "/library", Bookmark],
] as const;
const mobileNavigation = [navigation[0], navigation[1], ["Explore", "/explore", Film], navigation[5], ["Profile", "/profile", UserRound]] as const;

const themeSnapshot = () => document.documentElement.dataset.theme === "light";
const subscribeTheme = (callback: () => void) => {
  window.addEventListener("cinehour-theme", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("cinehour-theme", callback);
    window.removeEventListener("storage", callback);
  };
};

export function ThemeControl() {
  const isLight = useSyncExternalStore(subscribeTheme, themeSnapshot, () => false);
  function toggle() {
    const next = isLight ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("cinehour-theme", next); } catch { /* The theme still works for this tab. */ }
    window.dispatchEvent(new Event("cinehour-theme"));
  }
  return <button type="button" className="icon-btn theme-control" onClick={toggle} aria-label="Switch color theme" aria-pressed={isLight} title={isLight ? "Dark theme" : "Light theme"}>
    <Sun className="when-dark" size={19} /><Moon className="when-light" size={19} />
  </button>;
}

type Suggestion = { label: string; description: string; href: string };
export function SearchBox({ full = false, initial = "" }: { full?: boolean; initial?: string }) {
  const [value, setValue] = useState(initial);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const router = useRouter();
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (value.trim().length < 2 || !open) return;
    const abort = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/suggestions?q=${encodeURIComponent(value.trim())}`, { signal: abort.signal });
        if (response.ok) setSuggestions((await response.json()).items);
      } catch { /* The full search remains available. */ }
    }, 280);
    return () => { window.clearTimeout(timer); abort.abort(); };
  }, [value, open]);
  const visible = open && value.trim().length >= 2 && suggestions.length > 0;
  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") { setOpen(false); return; }
    if (!visible) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActive(index => index < 0 && direction < 0 ? suggestions.length - 1 : (index + direction + suggestions.length) % suggestions.length);
    }
    if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      setOpen(false);
      router.push(suggestions[active].href);
    }
  }
  return <div className={full ? "search-wrap search-full" : "search-wrap"} ref={list} onBlur={event => {
    if (!list.current?.contains(event.relatedTarget)) setOpen(false);
  }}>
    <form className="search-box" action="/search" onSubmit={() => setOpen(false)}>
      <Search size={17} aria-hidden="true" />
      <input name="q" value={value} onChange={event => {
        setValue(event.target.value); setSuggestions([]); setActive(-1); setOpen(true);
      }} onFocus={() => setOpen(true)} onKeyDown={keyDown} role="combobox" aria-expanded={visible} aria-autocomplete="list"
      aria-controls={visible ? id : undefined} aria-activedescendant={visible && active >= 0 ? `${id}-${active}` : undefined}
      autoComplete="off" aria-label="Search movies, series and people" placeholder={full ? "Search movies, series and people" : "Search titles or people"} minLength={2} maxLength={100} required />
      {full && <button className="button primary" type="submit">Search</button>}
      {!full && value && <button className="bare" type="button" aria-label="Clear search" onClick={() => { setValue(""); setSuggestions([]); }}><X size={15}/></button>}
    </form>
    {visible && <ul className="suggestions" id={id} role="listbox" aria-label="Search suggestions">{suggestions.map((item, index) =>
      <li key={item.href} id={`${id}-${index}`} role="option" aria-selected={active === index}>
        <Link href={item.href} onClick={() => setOpen(false)} tabIndex={-1}><strong>{item.label}</strong><small>{item.description}</small></Link>
      </li>)}</ul>}
  </div>;
}

export function Chrome() {
  const path = usePathname();
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([label, href]) =>
          <Link key={href} href={href} aria-current={path === href || (href !== "/" && path.startsWith(href + "/")) ? "page" : undefined}>{label}</Link>)}</nav>
        <div className="header-actions">
          <div className="header-search"><SearchBox /></div>
          <Link href="/search" className="icon-btn mobile-search" aria-label="Search"><Search size={20}/></Link>
          <ThemeControl />
          <Link href="/profile" className="icon-btn profile-link" aria-label="Profile"><UserRound size={18}/></Link>
        </div>
      </div>
    </header>
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {mobileNavigation.map(([label, href, Icon]) => <Link key={href} href={href} aria-current={path === href || (href !== "/" && path.startsWith(href + "/")) ? "page" : undefined}><Icon size={20}/><span>{label}</span></Link>)}
    </nav>
  </>;
}
