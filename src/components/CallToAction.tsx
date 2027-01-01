import Links from "./Links";

export default function CallToAction({ title, text, label, interest }: {
  title: string;
  text: string;
  label: string;
  interest?: string;
}) {
  return (
    <section className="section-y text-center">
      <div className="wrap">
        <h2 className="display">{title}</h2>
        <p className="lead mx-auto mt-5 mb-8 max-w-[36rem] text-ink-2">{text}</p>
        <Links primary={[label, `/contact/${interest ? `?interest=${interest}` : ""}`]} />
      </div>
    </section>
  );
}
