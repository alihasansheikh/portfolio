import { copy } from "@/data/copy";
import SiteMenu from "@/components/SiteMenu";
import NavDropdown from "@/components/NavDropdown";

// Grey header for inner pages: the mark, the same nav as the home page, a breadcrumb and the
// page title. Section links point back to the home page. On phones the nav is the round menu
// button, as on the home page; on wider screens that button appears once the nav scrolls away.
export default function InnerHeader({
  crumbs,
  current,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  /** Path of the page being shown, e.g. "/pricing" or "/services/business-websites", to mark it as current. */
  current?: string;
  children: React.ReactNode;
}) {
  const abs = (href: string) => (href.startsWith("/") ? href : `/${href}`);
  const links = copy.nav.map((l) => ({
    ...l,
    to: abs(l.href),
    children: l.children?.map((c) => ({ ...c, href: abs(c.href) })),
  }));
  return (
    <header className="on-stone bg-stone text-ink">
      <SiteMenu header={copy.header} nav={links.map((l) => ({ label: l.label, href: l.to, children: l.children }))} />
      <div className="relative z-30 mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-6 text-base font-medium sm:px-14 sm:py-8">
        <a href="/" className="inline-flex min-h-11 shrink-0 items-center">
          {copy.header.mark}
        </a>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex gap-0.5 lg:gap-2">
            {links.map((l) => {
              const here = l.href === current;
              return (
                <li key={l.href}>
                  {l.children ? (
                    <NavDropdown label={l.label} items={l.children} current={current} />
                  ) : (
                  <a
                    href={l.to}
                    aria-current={here ? "page" : undefined}
                    className="group relative inline-flex min-h-11 items-center whitespace-nowrap px-1.5 lg:px-3"
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className={`absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-ink transition-transform duration-300 group-hover:scale-100 ${here ? "scale-100" : "scale-0"}`}
                    />
                  </a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-6 sm:px-14 sm:pb-24 sm:pt-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm font-medium">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {c.href ? (
                  <a href={c.href} className="underline-offset-4 hover:underline">
                    {c.label}
                  </a>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {children}
      </div>
    </header>
  );
}
