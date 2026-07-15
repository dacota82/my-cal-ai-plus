type PlaceholderPageProps = {
  title: string
  description: string
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-2xl font-semibold text-stone-900">{title}</h2>
      <p className="text-base leading-relaxed text-stone-700">{description}</p>
      <p className="rounded-md border border-dashed border-stone-400 bg-white px-4 py-3 text-sm text-stone-600">
        이 화면은 Placeholder입니다. 실제 기능은 이후 Stage에서 구현합니다.
      </p>
    </section>
  )
}
