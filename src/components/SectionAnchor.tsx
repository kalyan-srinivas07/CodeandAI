import { primaryNav } from "@/data/nav";

type SectionAnchorProps = {
  sectionId: (typeof primaryNav)[number]["id"];
  className?: string;
  children: React.ReactNode;
  /** `/` when linking to homepage sections from inner pages. Default `auto` for current landing root. */
  navHref?: "auto" | "/";
};

export default function SectionAnchor({
  sectionId,
  className,
  children,
  navHref = "auto",
}: SectionAnchorProps) {
  const href = navHref === "/" ? "/" : "/";

  return (
    <a href={href} className={className} data-section-id={sectionId} data-nav-href={navHref}>
      {children}
    </a>
  );
}