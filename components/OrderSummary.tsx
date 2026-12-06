import { ProductImage } from "@/components/ProductImage";
import { formatPrice } from "@/lib/format";
import type { OrderLine } from "@/types/cart";

interface Props {
  lines: OrderLine[];
  total: number;
  title?: string;
}

export function OrderSummary({ lines, total, title = "Pregled porudžbine" }: Props) {
  const count = lines.reduce((s, l) => s + l.quantity, 0);
  return (
    <section aria-labelledby="order-summary-title" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg md:p-gutter-xl">
      <h2 id="order-summary-title" className="font-headline text-headline-md mb-gutter-md">{title}</h2>
      <ul className="divide-y divide-light-outline-variant">
        {lines.map((l) => (
          <li key={l.slug} className="flex gap-gutter-md py-gutter-md">
            <div className="relative shrink-0 w-14 aspect-[3/4] rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <ProductImage src={l.image} alt={l.imageAlt} sizes="56px" className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-label text-label-sm uppercase text-light-secondary">{l.brand}</p>
              <p className="font-headline text-title-lg leading-snug">{l.name}</p>
              <p className="font-mono text-mono-md text-light-on-surface-variant">{l.quantity} × {formatPrice(l.unitPrice)}</p>
            </div>
            <span className="font-mono text-mono-md tabular-nums">{formatPrice(l.unitPrice * l.quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="border-t border-light-outline-variant pt-gutter-md mt-gutter-sm flex flex-col gap-gutter-sm font-body text-body-md">
        <div className="flex justify-between">
          <dt className="text-light-on-surface-variant">Međuzbir ({count} {count === 1 ? "proizvod" : "proizvoda"})</dt>
          <dd className="font-mono tabular-nums">{formatPrice(total)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-light-on-surface-variant">Dostava</dt>
          <dd className="font-mono tabular-nums">Besplatno (demo)</dd>
        </div>
        <div className="flex justify-between pt-gutter-sm border-t border-light-outline-variant text-title-lg">
          <dt className="font-headline">Ukupno</dt>
          <dd className="font-mono tabular-nums">{formatPrice(total)}</dd>
        </div>
      </dl>
    </section>
  );
}
