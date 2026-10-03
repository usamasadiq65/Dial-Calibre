export default function PageLoading() {
  return (
    <main className="container-dc min-h-[65vh] py-14 md:py-20" aria-busy="true">
      <p role="status" className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        Loading page…
      </p>
      <div className="mt-8 space-y-6" aria-hidden="true">
        <div className="h-10 w-64 max-w-full animate-pulse bg-paper" />
        <div className="h-5 w-96 max-w-full animate-pulse bg-paper" />
        <div className="grid gap-6 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="aspect-square animate-pulse bg-paper" />
          ))}
        </div>
      </div>
    </main>
  )
}
