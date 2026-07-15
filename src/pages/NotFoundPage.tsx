import { Link } from 'react-router-dom'
import { PlaceholderPage } from '../components/common/PlaceholderPage'

export function NotFoundPage() {
  return (
    <div className="flex flex-col gap-4">
      <PlaceholderPage
        title="Not Found"
        description="요청한 주소를 찾을 수 없습니다. 아래 링크로 이동할 수 있습니다."
      />
      <Link
        to="/"
        className="inline-flex min-h-11 w-fit items-center justify-center rounded-md bg-stone-800 px-4 text-sm font-medium text-white"
      >
        Dashboard로 이동
      </Link>
    </div>
  )
}
