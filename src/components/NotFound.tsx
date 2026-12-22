import Shell from './Shell'

export default function NotFound() {
  return (
    <Shell route="notfound">
      <div className="pb-14 pt-24 lg:pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-dim">error / 404</p>
        <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight text-ink sm:text-4xl">Page not found</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-steel">
          That address doesn&apos;t exist on this site. Head back to the homepage or browse the cybersecurity resources.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-primary" href="#top">
            Back to home
          </a>
          <a className="btn" href="#/resources">
            Cybersecurity Resources
          </a>
        </div>
      </div>
    </Shell>
  )
}
