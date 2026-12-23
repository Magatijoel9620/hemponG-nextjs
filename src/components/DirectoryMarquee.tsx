import Link from "next/link";

type DirectoryMarqueeItem = {
  label: string;
  href: string;
  ariaLabel: string;
};

type DirectoryMarqueeProps = {
  ariaLabel: string;
  items: DirectoryMarqueeItem[];
  variant: "projects" | "industries";
};

type MarqueeGroupProps = {
  items: DirectoryMarqueeItem[];
  duplicate?: boolean;
};

function MarqueeGroup({ items, duplicate = false }: MarqueeGroupProps) {
  return (
    <div
      aria-hidden={duplicate ? true : undefined}
      className="directory-marquee__group"
    >
      {items.map((item) => (
        <div className="directory-marquee__item" key={item.href}>
          <Link
            aria-label={duplicate ? undefined : item.ariaLabel}
            className="directory-marquee__link"
            href={item.href}
            prefetch={false}
            tabIndex={duplicate ? -1 : undefined}
          >
            {item.label}
          </Link>
          <span
            aria-hidden="true"
            className="directory-marquee__separator"
          />
        </div>
      ))}
    </div>
  );
}

export default function DirectoryMarquee({
  ariaLabel,
  items,
  variant,
}: DirectoryMarqueeProps) {
  return (
    <div
      aria-label={ariaLabel}
      className={`directory-marquee directory-marquee--${variant}`}
      role="region"
    >
      <div className="directory-marquee__viewport">
        <div className="directory-marquee__track">
          <MarqueeGroup items={items} />
          <MarqueeGroup duplicate items={items} />
        </div>
      </div>
    </div>
  );
}
