
export default function Steps({ title, steps }: { title: string; steps: string[][] }) {
  return (
    <section className="section-y bg-fog">
      <div className="wrap">
        <div className="text-center">
          <h2 className="display">{title}</h2>
        </div>
        <div className="mt-14 md:mt-20">
          <ol className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([name, text]) => (
              <li key={name}>
                <h3 className="text-[28px] tracking-[-0.03em]">{name}</h3>
                <p className="mt-1 text-ink-2">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
