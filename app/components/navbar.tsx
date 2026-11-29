"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import { THORNE_DISPENSARY_URL } from "@/app/lib/external-links";
import {
  mergeTreatmentNav,
  type TreatmentNavLink,
} from "@/app/lib/treatment-nav";

type NavNode = {
  label: string;
  href: string;
  badgeLabel?: string;
  children?: NavNode[];
};

type NavItem = {
  label: string;
  href?: string;
  badgeLabel?: string;
  children?: NavNode[];
};

const CONTACT_HREF = "/patient-resources/contact-us";

function isExternalNavHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function NavBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-cyan-200/80 bg-cyan-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-700 shadow-sm">
      {label}
    </span>
  );
}

function renderNavLabel(label: string, badgeLabel?: string) {
  return (
    <span className="inline-flex items-center gap-2">
      <span>{label}</span>
      {badgeLabel ? <NavBadge label={badgeLabel} /> : null}
    </span>
  );
}

/** Visible menu label for a category landing page. Null for every other href. */
function navSlug(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function linksOwnedBy(panel: HTMLElement): HTMLAnchorElement[] {
  return [...panel.querySelectorAll("a")].filter(
    (anchor): anchor is HTMLAnchorElement =>
      anchor instanceof HTMLAnchorElement && anchor.closest("[data-nav-panel]") === panel,
  );
}

function categoryOverviewLabel(href: string): string | null {
  switch (href) {
    case "/men":
      return "All men's services";
    case "/women":
      return "All women's services";
    case "/clinical-research":
      return "Research overview";
    case "/patient-resources":
      return "Resources overview";
    default:
      return null;
  }
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Men",
    href: "/men",
    children: [
      { label: "Men's Wellness", href: "/men/mens-wellness" },
      { label: "Vasectomy", href: "/men/vasectomy" },
      {
        label: "Prostate Cancer",
        href: "/men/prostate-cancer",
        children: [
          { label: "Robotic Prostatectomy", href: "/men/prostate-cancer/robotic-prostatectomy" },
          {
            label: "PSA / Transperineal Prostate Biopsy",
            href: "/men/prostate-cancer/psa-transperineal-prostate-biopsy",
          },
          {
            label: "Radiation Treatments",
            href: "/men/prostate-cancer/radiation-treatments",
            badgeLabel: "New",
            children: [
              {
                label: "Brachytherapy",
                href: "/men/prostate-cancer/radiation-treatments/brachytherapy",
                badgeLabel: "New",
              },
              {
                label: "Rectal Spacer",
                href: "/men/prostate-cancer/radiation-treatments/rectal-spacer",
                badgeLabel: "New",
              },
            ],
          },
          { label: "TULSA for Prostate", href: "/men/prostate-cancer/tulsa-for-prostate" },
          { label: "Nuclear Medicine", href: "/men/prostate-cancer/nuclear-medicine" },
          {
            label: "Vanquish (Water Vapor Ablation)",
            href: "/men/prostate-cancer/vanquish",
            badgeLabel: "New",
          },
        ],
      },
      {
        label: "Enlarged Prostate",
        href: "/men/enlarged-prostate",
        children: [
          { label: "iTind for Enlarged Prostate (BPH)", href: "/men/enlarged-prostate/itind" },
          { label: "Rezūm", href: "/men/enlarged-prostate/rezum" },
          { label: "Enlarged Prostate Laser Treatment", href: "/men/enlarged-prostate/laser-treatment" },
          { label: "UroLift", href: "/men/enlarged-prostate/urolift" },
          {
            label: "Prostatic Artery Embolization (PAE)",
            href: "/men/enlarged-prostate/prostatic-artery-embolization",
            badgeLabel: "New",
          },
        ],
      },
      {
        label: "Bladder Cancer",
        href: "/men/bladder-cancer",
        children: [
          {
            label: "Zusduri, BCG & En Block",
            href: "/men/bladder-cancer/zusduri-bcg-en-block",
            badgeLabel: "New",
          },
        ],
      },
      { label: "Adult Circumcision", href: "/men/adult-circumcision" },
      { label: "Hematuria", href: "/men/hematuria" },
      { label: "Low Testosterone", href: "/men/low-testosterone" },
      {
        label: "Male Sexual Dysfunction",
        href: "/men/male-sexual-dysfunction",
        children: [
          { label: "Peyronie's Disease", href: "/men/male-sexual-dysfunction/peyronies" },
          { label: "GAINSWave", href: "/men/male-sexual-dysfunction/gainswave" },
          {
            label: "Varicocele",
            href: "/men/male-sexual-dysfunction/varicocele",
            badgeLabel: "New",
          },
        ],
      },
      { label: "Urinary Incontinence", href: "/men/urinary-incontinence" },
      { label: "Kidney Stones", href: "/men/kidney-stones" },
    ],
  },
  {
    label: "Women",
    href: "/women",
    children: [
      { label: "Hematuria", href: "/women/hematuria" },
      { label: "Emsella for Incontinence", href: "/women/emsella-for-incontinence" },
      {
        label: "Bulkamid for Stress Incontinence",
        href: "/women/bulkamid-for-stress-incontinence",
      },
      {
        label: "Hormone Replacement Therapy",
        href: "/women/hormone-replacement-therapy",
      },
      { label: "Kidney Stones", href: "/women/kidney-stones" },
    ],
  },
  {
    label: "Clinical Research",
    href: "/clinical-research",
    children: [
      {
        label: "Prostate Cancer Studies",
        href: "/clinical-research/prostate-cancer-studies",
      },
      {
        label: "Bladder Cancer Studies",
        href: "/clinical-research/bladder-cancer-studies",
      },
      {
        label: "Urinary Incontinence Studies",
        href: "/clinical-research/urinary-incontinence-studies",
      },
      {
        label: "Benign Prostatic Hyperplasia (BPH) Studies",
        href: "/clinical-research/bph-studies",
      },
      {
        label: "Hypertension Studies",
        href: "/clinical-research/hypertension-studies",
      },
    ],
  },
  {
    label: "Patient Resources",
    href: "/patient-resources",
    children: [
      { label: "Contact Us", href: "/patient-resources/contact-us" },
      { label: "Physician Referral", href: "/patient-resources/physician-referral" },
      { label: "Patient Portal", href: "/patient-resources/patient-portal" },
      { label: "Insurance", href: "/patient-resources/insurance" },
      { label: "Out of Town Patients", href: "/patient-resources/out-of-town-patients" },
      { label: "Blog", href: "/patient-resources/blog" },
      { label: "Order Supplements", href: THORNE_DISPENSARY_URL },
      { label: "Appointment Policy", href: "/patient-resources/appointment-policy" },
      { label: "Privacy Policy HIPAA", href: "/patient-resources/privacy-policy-hipaa" },
    ],
  },
  {
    label: "Financing",
    href: "/financing",
    badgeLabel: "New",
  },
  { label: "Join Our Team", href: "/join-our-team" },
  { label: "In-Office Anesthesia", href: "/in-office-anesthesia" },
];

function prioritizeNewChildren(items: readonly NavNode[]): NavNode[] {
  const withNew = items.filter((i) => Boolean(i.badgeLabel));
  const withoutNew = items.filter((i) => !i.badgeLabel);
  return [...withNew, ...withoutNew].map((i) => {
    if (!i.children?.length) return i;
    return { ...i, children: prioritizeNewChildren(i.children) };
  });
}

function prioritizeNewNavItems(items: readonly NavItem[]): NavItem[] {
  return items.map((i) => {
    if (!i.children?.length) return i;
    return { ...i, children: prioritizeNewChildren(i.children) };
  });
}

// Ensures any tab with the "New" badge appears at the top of its subsection list.
export const NAV_ITEMS_SORTED = prioritizeNewNavItems(NAV_ITEMS);

const NO_TREATMENT_LINKS: TreatmentNavLink[] = [];

export function Navbar({
  treatmentLinks = NO_TREATMENT_LINKS,
}: {
  treatmentLinks?: readonly TreatmentNavLink[];
}) {
  const navItems = mergeTreatmentNav(NAV_ITEMS_SORTED, treatmentLinks);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);
  const [expandedMobileSubsection, setExpandedMobileSubsection] = useState<string | null>(null);
  const [expandedMobileNestedSubsection, setExpandedMobileNestedSubsection] = useState<string | null>(
    null,
  );
  const [activeDesktopFlyout, setActiveDesktopFlyout] = useState<{
    parentLabel: string;
    childLabel: string;
  } | null>(null);
  const [activeDesktopNestedFlyout, setActiveDesktopNestedFlyout] = useState<{
    parentLabel: string;
    childLabel: string;
    grandLabel: string;
  } | null>(null);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const suppressSubmenuOpen = useRef(false);

  const toggleMobile = () => setMobileOpen((prev) => !prev);

  const toggleMobileSection = (label: string) => {
    setExpandedMobileSection((current) => (current === label ? null : label));
    setExpandedMobileSubsection(null);
    setExpandedMobileNestedSubsection(null);
  };

  const toggleMobileSubsection = (key: string) => {
    setExpandedMobileSubsection((current) => (current === key ? null : key));
    setExpandedMobileNestedSubsection(null);
  };

  const toggleMobileNestedSubsection = (key: string) => {
    setExpandedMobileNestedSubsection((current) => (current === key ? null : key));
  };

  const isActive = (href?: string) => {
    if (!href || !pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const closeDesktopMenu = (label: string, restoreFocus: boolean) => {
    setOpenDesktopMenu((current) => (current === label ? null : current));
    setActiveDesktopFlyout((current) => (current?.parentLabel === label ? null : current));
    setActiveDesktopNestedFlyout((current) =>
      current?.parentLabel === label ? null : current,
    );
    if (restoreFocus) {
      document.getElementById(`desktop-nav-trigger-${navSlug(label)}`)?.focus();
    }
  };

  const onDesktopPanelKeyDown = (event: KeyboardEvent<HTMLDivElement>, label: string) => {
    const key = event.key;
    if (key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeDesktopMenu(label, true);
      return;
    }

    const target = event.target;
    if (!(target instanceof HTMLAnchorElement)) return;
    const panel = target.closest("[data-nav-panel]");
    if (!(panel instanceof HTMLElement)) return;

    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      const links = linksOwnedBy(panel);
      const index = links.indexOf(target);
      if (index < 0 || links.length === 0) return;
      const delta = key === "ArrowDown" ? 1 : -1;
      links[(index + delta + links.length) % links.length]?.focus();
      return;
    }

    if (key === "ArrowRight") {
      const owner = target.closest("[data-nav-item]");
      if (!(owner instanceof HTMLElement) || owner.dataset.hasSub !== "true") return;
      const submenuId = owner.dataset.submenuId;
      if (!submenuId) return;
      event.preventDefault();
      flushSync(() => {
        if (owner.dataset.navLevel === "grand") {
          setActiveDesktopNestedFlyout({
            parentLabel: label,
            childLabel: owner.dataset.navChild ?? "",
            grandLabel: owner.dataset.navLabel ?? "",
          });
          return;
        }
        setActiveDesktopFlyout({
          parentLabel: label,
          childLabel: owner.dataset.navLabel ?? "",
        });
        setActiveDesktopNestedFlyout(null);
      });
      const submenu = document.getElementById(submenuId);
      if (submenu) linksOwnedBy(submenu)[0]?.focus();
      return;
    }

    if (key === "ArrowLeft") {
      const level = panel.dataset.navPanel;
      if (level !== "flyout" && level !== "nested") return;
      event.preventDefault();
      const parentItem = panel.parentElement?.closest("[data-nav-item]");
      const parentLink = parentItem?.querySelector("a");
      suppressSubmenuOpen.current = true;
      flushSync(() => {
        if (level === "nested") {
          setActiveDesktopNestedFlyout(null);
          return;
        }
        setActiveDesktopFlyout(null);
        setActiveDesktopNestedFlyout(null);
      });
      if (parentLink instanceof HTMLAnchorElement) parentLink.focus();
      else suppressSubmenuOpen.current = false;
    }
  };

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 lg:px-6">
        {/* Mobile Controls + Logo / Brand (mobile-first left alignment) */}
        <div className="flex items-center gap-3 lg:gap-4">
          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={toggleMobile}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            <span className="sr-only">Open menu</span>
            <div className="space-y-1.5">
              <span className="block h-0.5 w-4 rounded bg-slate-700" />
              <span className="block h-0.5 w-4 rounded bg-slate-700" />
              <span className="block h-0.5 w-4 rounded bg-slate-700" />
            </div>
          </button>

          {/* Logo / Brand */}
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Image
              src="/images/branding/TheUrologyPlaceLogo.png"
              alt="The Urology Place"
              width={640}
              height={338}
              priority
              sizes="(min-width: 1024px) 140px, (min-width: 640px) 200px, 180px"
              className="h-8 w-auto max-w-[200px] object-contain sm:h-10 lg:max-w-[140px]"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden h-10 flex-nowrap items-center gap-3 text-sm font-medium text-slate-700 lg:ml-6 lg:mr-6 lg:flex xl:gap-4">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="group relative flex h-10 items-center after:absolute after:left-0 after:right-0 after:top-full after:h-2 after:content-['']"
                onMouseEnter={() => setOpenDesktopMenu(item.label)}
                onMouseLeave={(event) => {
                  const next = event.relatedTarget;
                  if (next instanceof Node && event.currentTarget.contains(next)) return;
                  if (event.currentTarget.contains(document.activeElement)) return;
                  setOpenDesktopMenu((current) => (current === item.label ? null : current));
                  setActiveDesktopFlyout((current) =>
                    current?.parentLabel === item.label ? null : current,
                  );
                  setActiveDesktopNestedFlyout((current) =>
                    current?.parentLabel === item.label ? null : current,
                  );
                }}
                onBlur={(event) => {
                  const next = event.relatedTarget;
                  if (next instanceof Node && event.currentTarget.contains(next)) return;
                  setOpenDesktopMenu((current) => (current === item.label ? null : current));
                  setActiveDesktopFlyout((current) =>
                    current?.parentLabel === item.label ? null : current,
                  );
                  setActiveDesktopNestedFlyout((current) =>
                    current?.parentLabel === item.label ? null : current,
                  );
                }}
              >
                <button
                  type="button"
                  id={`desktop-nav-trigger-${navSlug(item.label)}`}
                  aria-haspopup="true"
                  aria-expanded={openDesktopMenu === item.label}
                  aria-controls={`desktop-nav-panel-${navSlug(item.label)}`}
                  className={`flex h-10 items-center gap-1 whitespace-nowrap border-b-2 pb-0 pt-0.5 transition ${
                    isActive(item.href)
                      ? "border-blue-600 text-slate-900"
                      : "border-transparent text-slate-700 hover:border-slate-300 hover:text-slate-900"
                  }`}
                  onClick={() => {
                    setOpenDesktopMenu((current) => (current === item.label ? null : item.label));
                    setActiveDesktopFlyout((current) =>
                      current?.parentLabel === item.label ? null : current,
                    );
                    setActiveDesktopNestedFlyout((current) =>
                      current?.parentLabel === item.label ? null : current,
                    );
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowDown" && event.key !== "Escape") return;
                    event.preventDefault();
                    if (event.key === "Escape") {
                      closeDesktopMenu(item.label, false);
                      return;
                    }
                    const panelId = `desktop-nav-panel-${navSlug(item.label)}`;
                    flushSync(() => {
                      setOpenDesktopMenu(item.label);
                      setActiveDesktopFlyout((current) =>
                        current?.parentLabel === item.label ? null : current,
                      );
                      setActiveDesktopNestedFlyout((current) =>
                        current?.parentLabel === item.label ? null : current,
                      );
                    });
                    const panel = document.getElementById(panelId);
                    if (panel) linksOwnedBy(panel)[0]?.focus();
                  }}
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-slate-500">▾</span>
                </button>
                <div
                  id={`desktop-nav-panel-${navSlug(item.label)}`}
                  data-nav-panel="category"
                  className={`absolute left-0 top-full z-50 mt-0 rounded-xl border border-slate-200 bg-white pt-2 shadow-lg ${
                    openDesktopMenu === item.label ? "block" : "hidden group-hover:block"
                  }`}
                  onKeyDown={(event) => onDesktopPanelKeyDown(event, item.label)}
                >
                  <div className="w-72 py-2">
                    {item.href && categoryOverviewLabel(item.href) ? (
                      <div className="border-b border-slate-100 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900">
                        <Link
                          href={item.href}
                          className="block"
                          onFocus={() => {
                            setActiveDesktopFlyout(null);
                            setActiveDesktopNestedFlyout(null);
                          }}
                        >
                          {categoryOverviewLabel(item.href)}
                        </Link>
                      </div>
                    ) : null}
                    {item.children.map((child) => {
                      const hasFlyout = Boolean(child.children?.length);
                      const isFlyoutActive =
                        activeDesktopFlyout?.parentLabel === item.label &&
                        activeDesktopFlyout?.childLabel === child.label;
                      const openFlyout = () => {
                        if (suppressSubmenuOpen.current) {
                          suppressSubmenuOpen.current = false;
                          return;
                        }
                        if (!hasFlyout) {
                          setActiveDesktopFlyout(null);
                          setActiveDesktopNestedFlyout(null);
                          return;
                        }
                        setActiveDesktopFlyout({
                          parentLabel: item.label,
                          childLabel: child.label,
                        });
                        setActiveDesktopNestedFlyout(null);
                      };

                      return (
                        <div
                          key={child.href}
                          className="relative"
                          data-nav-item=""
                          data-nav-level="child"
                          data-nav-label={child.label}
                          data-has-sub={hasFlyout ? "true" : "false"}
                          data-submenu-id={
                            hasFlyout
                              ? `desktop-nav-flyout-${navSlug(item.label)}-${navSlug(child.label)}`
                              : undefined
                          }
                          onMouseEnter={openFlyout}
                        >
                          <div
                            className={`flex items-center justify-between gap-3 px-4 py-2 text-sm transition ${
                              isFlyoutActive
                                ? "bg-slate-50 text-slate-900"
                                : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                            }`}
                          >
                            {isExternalNavHref(child.href) ? (
                              <a
                                href={child.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-w-0 flex-1"
                              >
                                {renderNavLabel(child.label, child.badgeLabel)}
                              </a>
                            ) : (
                              <Link
                                href={child.href}
                                className="min-w-0 flex-1"
                                onFocus={openFlyout}
                              >
                                {renderNavLabel(child.label, child.badgeLabel)}
                              </Link>
                            )}
                            {hasFlyout ? (
                              <span className="text-slate-400" aria-hidden>
                                ▸
                              </span>
                            ) : null}
                          </div>
                          {hasFlyout ? (
                            <div
                              id={`desktop-nav-flyout-${navSlug(item.label)}-${navSlug(child.label)}`}
                              data-nav-panel="flyout"
                              hidden={!isFlyoutActive}
                              className={
                                isFlyoutActive
                                  ? "absolute left-full top-0 z-10 w-80 rounded-xl border border-slate-200 bg-white py-2 shadow-lg"
                                  : "hidden"
                              }
                            >
                              {child.children?.map((grand) => {
                                const hasNestedFlyout = Boolean(grand.children?.length);
                                const isNestedActive =
                                  activeDesktopNestedFlyout?.parentLabel === item.label &&
                                  activeDesktopNestedFlyout?.childLabel === child.label &&
                                  activeDesktopNestedFlyout?.grandLabel === grand.label;
                                const openNestedFlyout = () => {
                                  if (suppressSubmenuOpen.current) {
                                    suppressSubmenuOpen.current = false;
                                    return;
                                  }
                                  if (!hasNestedFlyout) {
                                    setActiveDesktopNestedFlyout(null);
                                    return;
                                  }
                                  setActiveDesktopNestedFlyout({
                                    parentLabel: item.label,
                                    childLabel: child.label,
                                    grandLabel: grand.label,
                                  });
                                };

                                return (
                                  <div
                                    key={grand.href}
                                    className="relative"
                                    data-nav-item=""
                                    data-nav-level="grand"
                                    data-nav-label={grand.label}
                                    data-nav-child={child.label}
                                    data-has-sub={hasNestedFlyout ? "true" : "false"}
                                    data-submenu-id={
                                      hasNestedFlyout
                                        ? `desktop-nav-nested-${navSlug(item.label)}-${navSlug(child.label)}-${navSlug(grand.label)}`
                                        : undefined
                                    }
                                    onMouseEnter={openNestedFlyout}
                                  >
                                    <div
                                      className={`flex items-center justify-between gap-3 px-4 py-2 text-sm transition ${
                                        isNestedActive
                                          ? "bg-slate-50 text-slate-900"
                                          : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                                      }`}
                                    >
                                      <Link
                                        href={grand.href}
                                        className="min-w-0 flex-1"
                                        onFocus={openNestedFlyout}
                                      >
                                        {renderNavLabel(grand.label, grand.badgeLabel)}
                                      </Link>
                                      {hasNestedFlyout ? (
                                        <span className="text-slate-400" aria-hidden>
                                          ▸
                                        </span>
                                      ) : null}
                                    </div>
                                    {hasNestedFlyout ? (
                                      <div
                                        id={`desktop-nav-nested-${navSlug(item.label)}-${navSlug(child.label)}-${navSlug(grand.label)}`}
                                        data-nav-panel="nested"
                                        hidden={!isNestedActive}
                                        className={
                                          isNestedActive
                                            ? "absolute left-full top-0 z-10 w-80 rounded-xl border border-slate-200 bg-white py-2 shadow-lg"
                                            : "hidden"
                                        }
                                      >
                                        {grand.children?.map((great) => (
                                          <Link
                                            key={great.href}
                                            href={great.href}
                                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                                          >
                                            {renderNavLabel(great.label, great.badgeLabel)}
                                          </Link>
                                        ))}
                                      </div>
                                    ) : null}
                                  </div>
                                );
                              })}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href || "#"}
                className={`flex h-10 items-center gap-2 whitespace-nowrap border-b-2 pb-0 pt-0.5 text-sm transition ${
                  isActive(item.href)
                    ? "border-blue-600 text-slate-900"
                    : "border-transparent text-slate-700 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {item.badgeLabel
                  ? renderNavLabel(item.label, item.badgeLabel)
                  : item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Desktop Contact Button */}
        <div className="hidden lg:block">
          <Link
            href={CONTACT_HREF}
            className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Contact (top-right) */}
        <div className="flex items-center gap-3 lg:hidden">
          <Link
            href={CONTACT_HREF}
            className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>

    {/* Mobile menu: outside header so it isn't clipped; fixed to viewport, above all content */}
    <div
      className={`fixed inset-0 z-[9999] lg:hidden ${
        mobileOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!mobileOpen}
    >
      {/* Full-screen backdrop */}
      <div
        className={`fixed inset-0 bg-slate-900/40 transition-opacity ${
          mobileOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={toggleMobile}
        aria-hidden="true"
      />

      {/* Panel: fixed to viewport, left-anchored */}
      <aside
        className={`fixed left-0 top-0 flex h-full w-72 max-w-[85vw] flex-col bg-white shadow-xl transition-[transform] duration-200 ease-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        inert={!mobileOpen}
        aria-modal={mobileOpen || undefined}
        aria-label="Main navigation"
      >
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <div className="flex items-center gap-2">
              <Image
                src="/images/branding/TheUrologyPlaceLogo.png"
                alt="The Urology Place"
                width={150}
                height={32}
                className="h-7 w-auto"
              />
            </div>
            <button
              type="button"
              onClick={toggleMobile}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              aria-label="Close navigation menu"
            >
              <span className="sr-only">Close menu</span>
              <span className="text-lg">&times;</span>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-4 text-sm">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.label} className="border-b border-slate-100 pb-2 last:border-b-0">
                  {item.children ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleMobileSection(item.label)}
                        className={`flex w-full items-center justify-between gap-2 py-2 text-left text-sm font-medium ${
                          isActive(item.href) ? "text-blue-700" : "text-slate-800"
                        }`}
                        aria-expanded={expandedMobileSection === item.label}
                        aria-controls={`mobile-nav-${item.label.replace(/\s+/g, "-")}`}
                        id={`mobile-nav-trigger-${item.label.replace(/\s+/g, "-")}`}
                      >
                        <span>{item.label}</span>
                        <span
                          className={`ml-1 shrink-0 transition-transform duration-200 ease-out ${
                            expandedMobileSection === item.label ? "rotate-180" : ""
                          }`}
                          aria-hidden
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600">
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </span>
                      </button>
                      <ul
                        id={`mobile-nav-${item.label.replace(/\s+/g, "-")}`}
                        hidden={expandedMobileSection !== item.label}
                        className={`space-y-1 overflow-hidden pl-3 text-slate-600 transition-[height] duration-200 ease-out ${
                          expandedMobileSection === item.label ? "visible" : "hidden"
                        }`}
                      >
                        {item.href && categoryOverviewLabel(item.href) ? (
                          <li>
                            <Link
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className={`block py-1.5 text-sm font-medium ${
                                pathname === item.href ? "text-blue-700" : "text-slate-800"
                              }`}
                            >
                              {categoryOverviewLabel(item.href)}
                            </Link>
                          </li>
                        ) : null}
                        {item.children.map((child) => {
                          const hasSub = Boolean(child.children?.length);
                          const subKey = `${item.label}:${child.label}`;
                          const isSubOpen = expandedMobileSubsection === subKey;

                          if (!hasSub) {
                            const external = isExternalNavHref(child.href);
                            return (
                              <li key={child.href}>
                                {external ? (
                                  <a
                                    href={child.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-1.5 text-sm text-slate-700"
                                  >
                                    {renderNavLabel(child.label, child.badgeLabel)}
                                  </a>
                                ) : (
                                  <Link
                                    href={child.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block py-1.5 text-sm ${
                                      pathname === child.href
                                        ? "text-blue-700 font-medium"
                                        : "text-slate-700"
                                    }`}
                                  >
                                    {renderNavLabel(child.label, child.badgeLabel)}
                                  </Link>
                                )}
                              </li>
                            );
                          }

                          return (
                            <li key={child.href}>
                              <div className="flex items-center justify-between gap-3">
                                <Link
                                  href={child.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={`min-w-0 flex-1 py-1.5 text-left text-sm font-medium ${
                                    pathname === child.href
                                      ? "text-blue-700"
                                      : "text-slate-800 hover:text-slate-900"
                                  }`}
                                >
                                  {renderNavLabel(child.label, child.badgeLabel)}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => toggleMobileSubsection(subKey)}
                                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
                                  aria-expanded={isSubOpen}
                                  aria-label={`Toggle ${child.label} submenu`}
                                >
                                  <span aria-hidden>{isSubOpen ? "−" : "+"}</span>
                                </button>
                              </div>
                              <ul
                                hidden={!isSubOpen}
                                className={`mt-1 space-y-1 pl-4 ${isSubOpen ? "" : "hidden"}`}
                              >
                                  {child.children?.map((grand) => {
                                    const hasNested = Boolean(grand.children?.length);
                                    const nestedKey = `${subKey}:${grand.label}`;
                                    const isNestedOpen = expandedMobileNestedSubsection === nestedKey;

                                    if (!hasNested) {
                                      return (
                                        <li key={grand.href}>
                                          <Link
                                            href={grand.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="block py-1 text-sm text-slate-700 hover:text-slate-900"
                                          >
                                            {renderNavLabel(grand.label, grand.badgeLabel)}
                                          </Link>
                                        </li>
                                      );
                                    }

                                    return (
                                      <li key={grand.href}>
                                        <div className="flex items-center justify-between gap-3">
                                          <Link
                                            href={grand.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="min-w-0 flex-1 py-1 text-left text-sm text-slate-700 hover:text-slate-900"
                                          >
                                            {renderNavLabel(grand.label, grand.badgeLabel)}
                                          </Link>
                                          <button
                                            type="button"
                                            onClick={() => toggleMobileNestedSubsection(nestedKey)}
                                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
                                            aria-expanded={isNestedOpen}
                                            aria-label={`Toggle ${grand.label} submenu`}
                                          >
                                            <span aria-hidden>{isNestedOpen ? "−" : "+"}</span>
                                          </button>
                                        </div>
                                        <ul
                                          hidden={!isNestedOpen}
                                          className={`mt-1 space-y-1 pl-4 ${isNestedOpen ? "" : "hidden"}`}
                                        >
                                            {grand.children?.map((great) => (
                                              <li key={great.href}>
                                                <Link
                                                  href={great.href}
                                                  onClick={() => setMobileOpen(false)}
                                                  className="block py-1 text-sm text-slate-700 hover:text-slate-900"
                                                >
                                                  {renderNavLabel(great.label, great.badgeLabel)}
                                                </Link>
                                              </li>
                                            ))}
                                        </ul>
                                      </li>
                                    );
                                  })}
                                </ul>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href={item.href || "#"}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-2 py-2 text-sm font-medium ${
                        isActive(item.href) ? "text-blue-700" : "text-slate-800"
                      }`}
                    >
                      {item.badgeLabel
                        ? renderNavLabel(item.label, item.badgeLabel)
                        : item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-slate-200 p-4">
            <Link
              href={CONTACT_HREF}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Contact
            </Link>
          </div>
        </aside>
    </div>
    </>
  );
}

