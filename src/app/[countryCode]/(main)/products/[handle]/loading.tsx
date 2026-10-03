export default function ProductLoading() {
  return (
    <main className="container-dc min-h-screen py-6 md:py-8" aria-busy="true">
      <p role="status" className="mb-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
        Loading timepiece…
      </p>
      <div className="grid gap-8 lg:grid-cols-12" aria-hidden="true">
        <div className="aspect-square animate-pulse bg-paper lg:col-span-7" />
        <div className="space-y-6 py-6 lg:col-span-5">
          <div className="h-4 w-24 animate-pulse bg-paper" />
          <div className="h-10 w-4/5 animate-pulse bg-paper" />
          <div className="h-5 w-28 animate-pulse bg-paper" />
          <div className="h-24 w-full animate-pulse bg-paper" />
          <div className="h-12 w-full animate-pulse bg-paper" />
        </div>
      </div>
    </main>
  )
}
