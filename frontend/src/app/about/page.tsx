export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl mb-6">Our journey</h1>
      <p className="text-lg leading-relaxed text-[var(--text-muted)] mb-4">
        Adey Baltina started with a simple idea: the honey, rice, and spices found in
        Ethiopia's local markets deserve a wider table. We work directly with growers and
        cooperatives across the country to bring their harvest to your kitchen, without
        losing the quality or story behind each product.
      </p>
      <p className="text-lg leading-relaxed text-[var(--text-muted)] mb-4">
        Every jar of honey, every sack of rice, and every spice blend is checked for
        freshness before it reaches you. We handle sourcing, quality control, and delivery
        so you can focus on what matters — cooking and sharing good food.
      </p>
      <div className="tibeb-strip my-10" />
      <h2 className="font-display text-2xl mb-4">What we stand for</h2>
      <ul className="grid sm:grid-cols-3 gap-6">
        <li className="card-surface rounded-2xl p-6">
          <h3 className="font-semibold text-saffron mb-2">Fair sourcing</h3>
          <p className="text-sm text-[var(--text-muted)]">We pay growers and producers fairly and build lasting relationships.</p>
        </li>
        <li className="card-surface rounded-2xl p-6">
          <h3 className="font-semibold text-saffron mb-2">Freshness first</h3>
          <p className="text-sm text-[var(--text-muted)]">Small batches, checked quality, and fast delivery across Ethiopia.</p>
        </li>
        <li className="card-surface rounded-2xl p-6">
          <h3 className="font-semibold text-saffron mb-2">Made simple</h3>
          <p className="text-sm text-[var(--text-muted)]">Browse freely, pay with Telebirr or on delivery, and track your order.</p>
        </li>
      </ul>
    </div>
  );
}
