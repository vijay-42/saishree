"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, ChevronDown, Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { mainNav, type NavEntry } from "@/data/navigation";
import { links, site } from "@/data/site";
import { buttonClasses } from "@/components/common/Button";
import { NextAarti } from "@/components/common/NextAarti";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const isEntryActive = (pathname: string, entry: NavEntry) =>
  entry.children ? entry.children.some((c) => isActive(pathname, c.href)) : isActive(pathname, entry.href);

const ease = [0.22, 1, 0.36, 1] as const;

const linkBase = cn(
  "relative inline-flex items-center gap-1 py-2 text-[0.74rem] font-caps uppercase tracking-[0.12em] transition-colors xl:text-[0.78rem] xl:tracking-[0.16em]",
  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300",
);

/** Desktop dropdown: opens on hover, click or ArrowDown; closes on Escape, outside click or focus leaving. */
function NavDropdown({
  entry,
  pathname,
  overHero,
  open,
  onOpenChange,
}: {
  entry: NavEntry & { children: NonNullable<NavEntry["children"]> };
  pathname: string;
  overHero: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const active = isEntryActive(pathname, entry);
  const panelId = `nav-${entry.label.toLowerCase().replace(/\W+/g, "-")}`;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) onOpenChange(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, onOpenChange]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const focusItem = (index: number) => {
    const items = rootRef.current?.querySelectorAll<HTMLElement>("[data-menu-item]");
    if (!items?.length) return;
    items[(index + items.length) % items.length].focus();
  };

  const onKeyDown = (e: ReactKeyboardEvent) => {
    const items = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[data-menu-item]") ?? []);
    const current = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "Escape" && open) {
      e.stopPropagation();
      onOpenChange(false);
      buttonRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) onOpenChange(true);
      requestAnimationFrame(() => focusItem(current + 1));
    } else if (e.key === "ArrowUp" && open) {
      e.preventDefault();
      if (current <= 0) buttonRef.current?.focus();
      else focusItem(current - 1);
    }
  };

  return (
    <li
      ref={rootRef}
      className="relative"
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closeTimer.current);
        onOpenChange(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(() => onOpenChange(false), 160);
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) onOpenChange(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
        className={cn(
          linkBase,
          active || open ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
          overHero ? "text-ivory" : active ? "text-navy" : "text-ink/80 hover:text-navy",
        )}
      >
        {entry.label}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 transition-transform duration-300 ease-luxe", open && "rotate-180")}
        />
      </button>

      {/* Always rendered so the links stay in the HTML; hidden with visibility when closed. */}
      <div
        id={panelId}
        className={cn(
          "absolute left-1/2 top-full z-10 w-[22rem] -translate-x-1/2 pt-5 transition-[opacity,transform,visibility] duration-300 ease-luxe",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0",
        )}
      >
        <div className="relative overflow-hidden rounded-xl border border-line bg-surface p-2 shadow-[0_30px_60px_-25px_rgb(11_27_51/0.45)]">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-gold" />
          <ul>
            {entry.children.map((child) => {
              const childActive = isActive(pathname, child.href);
              return (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    data-menu-item
                    aria-current={childActive ? "page" : undefined}
                    onClick={() => onOpenChange(false)}
                    className={cn(
                      "group/item flex items-start justify-between gap-4 rounded-lg px-4 py-3.5 transition-colors hover:bg-sand focus-visible:bg-sand",
                      childActive && "bg-sand",
                    )}
                  >
                    <span>
                      <span className="block font-serif text-xl leading-tight text-navy">{child.label}</span>
                      {child.description && (
                        <span className="mt-1 block text-[0.8rem] leading-snug text-muted">{child.description}</span>
                      )}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-gold opacity-0 transition-[opacity,transform] duration-300 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:opacity-100 group-focus-visible/item:opacity-100"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </li>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Transparent only at the top of the homepage, over the hero photo.
  const overHero = pathname === "/" && !scrolled && !open && !dropdown;

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Hide while reading downwards; reveal as soon as the visitor scrolls up.
      if (Math.abs(y - lastY) > 6) {
        const down = y > lastY && y > 320;
        setHidden(down);
        if (down) setDropdown(null);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Lock page scroll, close on Escape, keep focus inside the open menu.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = [
        toggleRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>("a[href], button"),
      ].filter(Boolean) as HTMLElement[];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const primary = mainNav.filter((item) => !item.children);
  const groups = mainNav.filter((item) => item.children);
  const utilityLink = "inline-flex items-center gap-2 transition-colors";

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] bg-navy px-4 py-3 text-sm text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,transform] duration-500 ease-luxe",
          hidden && !open && "-translate-y-full focus-within:translate-y-0",
          overHero
            ? "border-b border-transparent bg-gradient-to-b from-navy-deep/70 via-navy-deep/30 to-transparent"
            : open
              ? "border-b border-transparent bg-navy-deep"
              : "border-b border-line bg-ivory/95 backdrop-blur-md",
        )}
      >
        {/* Contact strip: desktop only, folds away once the page scrolls */}
        <div
          inert={scrolled}
          className={cn(
            "hidden overflow-hidden transition-[height,opacity] duration-500 ease-luxe lg:block",
            scrolled ? "h-0 opacity-0" : "h-10 opacity-100",
          )}
        >
          <div
            className={cn(
              "container-luxe flex h-10 items-center justify-between border-b text-[0.74rem] tracking-wide",
              overHero ? "border-ivory/15 text-ivory/85" : "border-line text-muted",
            )}
          >
            <div className="flex items-center gap-5">
              <Link href="/location" className={cn(utilityLink, overHero ? "hover:text-ivory" : "hover:text-navy")}>
                <MapPin className="size-3.5 text-gold" aria-hidden="true" />
                {site.address.streetAddress.split(",")[0]}, {site.address.locality}
              </Link>
              <span aria-hidden="true" className={cn("h-3 w-px", overHero ? "bg-ivory/25" : "bg-line")} />
              <NextAarti className={overHero ? "hover:text-ivory" : "hover:text-navy"} />
            </div>
            <div className="flex items-center gap-6">
              <a href={links.tel} data-track="call" className={cn(utilityLink, overHero ? "hover:text-ivory" : "hover:text-navy")}>
                <Phone className="size-3.5 text-gold" aria-hidden="true" />
                {site.phone.display}
              </a>
              <a
                href={links.whatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                className={cn(utilityLink, overHero ? "hover:text-ivory" : "hover:text-navy")}
              >
                <MessageCircle className="size-3.5 text-gold" aria-hidden="true" />
                WhatsApp
              </a>
              <a href={links.mailto} className={cn(utilityLink, "hidden 2xl:inline-flex", overHero ? "hover:text-ivory" : "hover:text-navy")}>
                <Mail className="size-3.5 text-gold" aria-hidden="true" />
                {site.email}
              </a>
            </div>
          </div>
        </div>

        <div className="container-luxe grid h-20 grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[auto_1fr_auto]">
          <Link href="/" className="relative block h-10 w-[167px] lg:h-11 lg:w-[184px] xl:h-12 xl:w-[200px]" aria-label={`${site.fullName} — home`}>
            <Image
              src="/images/brand/logo-horizontal-alaukik-light.png"
              alt=""
              width={627}
              height={150}
              sizes="200px"
              fetchPriority="low"
              className={cn("absolute inset-0 h-full w-auto transition-opacity duration-500", overHero || open ? "opacity-100" : "opacity-0")}
            />
            <Image
              src="/images/brand/logo-horizontal-alaukik.png"
              alt=""
              width={627}
              height={150}
              sizes="200px"
              fetchPriority="low"
              className={cn("absolute inset-0 h-full w-auto transition-opacity duration-500", overHero || open ? "opacity-0" : "opacity-100")}
            />
          </Link>

          <nav aria-label="Main" className="hidden justify-self-center lg:block">
            <ul className="flex items-center gap-5 xl:gap-8">
              {mainNav.map((item) => {
                if (item.children) {
                  return (
                    <NavDropdown
                      key={item.label}
                      entry={{ ...item, children: item.children }}
                      pathname={pathname}
                      overHero={overHero}
                      open={dropdown === item.label}
                      onOpenChange={(o) => setDropdown((cur) => (o ? item.label : cur === item.label ? null : cur))}
                    />
                  );
                }
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        linkBase,
                        active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                        overHero ? "text-ivory" : active ? "text-navy" : "text-ink/80 hover:text-navy",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-2">
            <span className="hidden sm:block">
              <a
                href={links.booking}
                target="_blank"
                rel="noopener noreferrer"
                data-track="book"
                className={buttonClasses(overHero ? "gold" : "primary", "min-h-11 whitespace-nowrap px-5 py-3 xl:px-6")}
              >
                Book Now
              </a>
            </span>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => (open ? close(false) : setOpen(true))}
              className={cn(
                "inline-flex size-12 items-center justify-center lg:hidden",
                overHero || open ? "text-ivory" : "text-navy",
              )}
            >
              {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="on-dark fixed inset-0 z-40 flex flex-col overflow-y-auto bg-navy-deep pt-20 text-ivory lg:hidden"
          >
            {/* Brand monogram watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 bottom-24 size-80 bg-[url('/images/brand/monogram-light.png')] bg-contain bg-no-repeat opacity-[0.05]"
            />
            <nav aria-label="Mobile" className="container-luxe relative flex-1 py-6">
              <ul>
                {primary.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <m.li
                      key={item.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i + 0.05, duration: 0.4, ease }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => close(false)}
                        className={cn(
                          "flex min-h-14 items-center gap-4 border-b border-ivory/10 font-serif text-3xl",
                          active ? "text-gold-soft" : "text-ivory",
                        )}
                      >
                        {active && <span aria-hidden="true" className="h-px w-6 bg-gold" />}
                        {item.label}
                      </Link>
                    </m.li>
                  );
                })}
              </ul>

              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8">
                {groups.map((group, gi) => (
                  <m.div
                    key={group.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * (primary.length + gi) + 0.05, duration: 0.4, ease }}
                  >
                    <p className="text-[0.66rem] font-caps uppercase tracking-[0.22em] text-gold-soft">{group.label}</p>
                    <ul className="mt-3 space-y-1">
                      {group.children?.map((child) => {
                        const active = isActive(pathname, child.href);
                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              aria-current={active ? "page" : undefined}
                              onClick={() => close(false)}
                              className={cn(
                                "flex min-h-11 items-center font-serif text-xl leading-tight",
                                active ? "text-gold-soft" : "text-ivory/90",
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </m.div>
                ))}
              </div>
            </nav>
            <div className="container-luxe relative space-y-3 pb-10">
              <a
                href={links.booking}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => close(false)}
                data-track="book"
                className={buttonClasses("gold", "w-full")}
              >
                Book Now
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a href={links.tel} data-track="call" className={buttonClasses("outline-light", "w-full gap-2 px-3")}>
                  <Phone className="size-4" aria-hidden="true" /> Call
                </a>
                <a
                  href={links.whatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp"
                  className={buttonClasses("outline-light", "w-full gap-2 px-3")}
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
              <p className="flex items-center justify-center gap-2 pt-4 text-center text-sm text-ivory/70">
                <MapPin className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
                {site.address.streetAddress.split(",")[0]}, {site.address.locality}
              </p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
