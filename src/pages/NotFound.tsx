import Fade from "../components/Fade";
import Links from "../components/Links";

export default function NotFound() {
  return (
    <>
    <section className="section-y wrap text-center">
      <h1 className="display">Page not found.</h1>
      <p className="lead mt-5 mb-8 text-ink-2">The address may have changed.</p>
      <Links primary={["Go to the home page", "/"]} />
    </section>
      <Fade to="fog" />
    </>
  );
}
