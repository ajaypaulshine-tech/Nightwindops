
const TILES = [
  {
    title: "Quote it. Invoice it. Done.",
    text: "An accepted quotation becomes an invoice in a click.",
    image: "/strata/invoices.jpg",
    alt: "STRATA-Books invoice list with payment status",
    wide: true,
  },
  {
    title: "Speaks Arabic, too.",
    text: "Documents print with item names in both languages.",
    image: "/strata/printed-invoice.jpg",
    alt: "Printed invoice with item names in English and Arabic",
  },
  {
    title: "Know what’s on the shelf.",
    text: "Stock and average cost, item by item.",
    image: "/strata/inventory.jpg",
    alt: "STRATA-Books inventory list",
  },
];

export default function Accounts() {
  return (
    <section className="section-y">
      <div className="wrap">
        <div className="text-center">
          <h2 className="display">Accounts, without the chasing.</h2>
          <p className="lead mx-auto mt-6 max-w-[36rem] text-ink-2">
            Sales, purchases, banking and stock, all posting to the same ledger.
          </p>
        </div>

      </div>

        <div className="tiles mt-16 grid-cols-1 md:mt-20 md:grid-cols-2">
          {TILES.map((tile) => (
            <div key={tile.title} className={tile.wide ? "md:col-span-2" : ""}><div className="h-full">
              <figure className="h-full overflow-hidden rounded-[28px] bg-fog text-center">
                <figcaption className="px-7 pt-12 md:pt-14">
                  <h3 className={`leading-tight tracking-[-0.03em] ${tile.wide ? "text-[clamp(1.8rem,4vw,3rem)]" : "text-[clamp(1.7rem,2.8vw,2.1rem)]"}`}>
                    {tile.title}
                  </h3>
                  <p className="mt-2 text-ink-2 md:text-[19px]">{tile.text}</p>
                </figcaption>
                <div className={`mx-auto mt-10 overflow-hidden ${tile.wide ? "h-[260px] w-[86%] max-w-[1176px] md:h-[clamp(420px,40vw,640px)]" : "h-[260px] w-[84%] max-w-[700px] md:h-[clamp(330px,30vw,500px)]"}`}>
                  <img
                    src={tile.image}
                    alt={tile.alt}
                    loading="lazy"
                    className={`rounded-t-2xl border border-b-0 border-black/10 ${
                      tile.wide ? "w-[640px] max-w-none md:w-full" : tile.image.includes("printed") ? "w-full" : "w-[640px] max-w-none xl:w-[860px]"
                    }`}
                  />
                </div>
              </figure>
            </div></div>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-ink-2">Screens show a demo company’s data.</p>
    </section>
  );
}
