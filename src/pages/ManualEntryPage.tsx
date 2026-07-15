import { ManualEntryForm } from '../components/meal/ManualEntryForm'

export function ManualEntryPage() {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-2xl font-semibold text-stone-900">Manual Entry</h2>
        <p className="mt-1 text-base leading-relaxed text-stone-700">
          Local Catalog에서 음식을 선택하고 중량을 입력하면 영양 계산 Preview를 확인할 수
          있습니다. 결과는 화면에만 유지되며 저장되지 않습니다.
        </p>
      </div>
      <ManualEntryForm />
    </section>
  )
}
