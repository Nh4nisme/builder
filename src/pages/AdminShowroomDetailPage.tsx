import { Link, useNavigate, useParams } from 'react-router-dom'
import { EMPTY_SHOWROOM, SHOWROOMS } from '../features/admin-showrooms/data'
import { ShowroomDetailForm } from '../features/admin-showrooms/components/ShowroomDetailForm'
import { ShowroomPageFooter, ShowroomPageHeader } from '../features/admin-showrooms/components/ShowroomChrome'

export default function AdminShowroomDetailPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const showroom = code === 'new' ? EMPTY_SHOWROOM : SHOWROOMS.find((item) => item.code === code)

  return <main data-node-id="481:6021" className="min-h-screen bg-lambo-bold-black px-4 pb-8 pt-8 font-barlow-text text-lambo-secondary sm:px-8 lg:pl-[25.55%] lg:pr-12">
    <div className="mx-auto max-w-[1024px]">
      <ShowroomPageHeader detail />
      {showroom ? <ShowroomDetailForm key={showroom.code} showroom={showroom} onCancel={() => navigate('/admin/showrooms')} onSave={() => undefined} /> : <div className="mt-12 border border-lambo-pressed bg-lambo-tertiary p-5 text-sm text-lambo-secondary">Không tìm thấy showroom. <Link to="/admin/showrooms" className="text-lambo-primary underline">Quay lại danh sách</Link></div>}
      <ShowroomPageFooter detail />
    </div>
  </main>
}
