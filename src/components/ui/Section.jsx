/** Page band with a consistent container, spacing and heading. */
export default function Section({ id, title, lead, tint = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tint ? 'bg-mist' : 'bg-white'}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="mb-10 max-w-2xl lg:mb-14">
          <h2 id={`${id}-title`} className="text-4xl font-semibold sm:text-5xl">{title}</h2>
          {lead && <p className="mt-4 text-lg">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
