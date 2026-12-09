import { Link } from '../lib/router.jsx';

export default function NotFound() {
  return (
    <section className="px-5 md:px-10 pt-40 pb-32 min-h-[70vh]">
      <p className="mono text-silver eyebrow mb-7">404</p>
      <h1 className="display d-xl max-w-[14ch]">This page doesn’t exist.</h1>
      <Link to="/" className="btn btn-ghost mt-10">Back to home</Link>
    </section>
  );
}
