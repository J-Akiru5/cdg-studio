import type { PrintPriceList as PrintPriceListData } from "@/lib/content";

export default function PrintingPriceList({
  list,
}: {
  list: PrintPriceListData;
}) {
  return (
    <article className="print-price-panel" aria-labelledby={`print-${list.id}`}>
      <header className="print-price-panel__head">
        <span className="micro text-ink/70">CDG printing services</span>
        <h3 id={`print-${list.id}`} className="print-price-panel__size">
          {list.size}
        </h3>
        <p className="print-price-panel__sub">{list.subtitle}</p>
      </header>

      <div className="print-price-panel__rows">
        {list.rows.map((row) => (
          <div className="print-price-row" key={row.label}>
            <div className="print-price-row__main">
              <span className="print-price-row__label">{row.label}</span>
              <span className="print-price-row__leader" aria-hidden="true" />
              <span className="print-price-row__price">
                {row.price}
                <span className="print-price-row__unit">/page</span>
              </span>
            </div>
            <p className="print-price-row__note">{row.note}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
