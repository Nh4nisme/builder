import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { SHOWROOMS } from '../features/admin-showrooms/data'
import { ShowroomCard } from '../features/admin-showrooms/components/ShowroomCard'
import { ShowroomPageFooter, ShowroomPageHeader } from '../features/admin-showrooms/components/ShowroomChrome'
import { ShowroomToolbar } from '../features/admin-showrooms/components/ShowroomToolbar'

export default function AdminShowroomPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('vi')
    if (!normalized) return SHOWROOMS
    return SHOWROOMS.filter((showroom) => [showroom.name, showroom.city, showroom.code].some((value) => value.toLocaleLowerCase('vi').includes(normalized)))
  }, [query])

  return <main data-node-id="481:5908" className="min-h-screen bg-lambo-bold-black px-4 pb-8 pt-8 font-barlow-text text-lambo-secondary sm:px-8 lg:pl-[25.55%] lg:pr-12">
    <div className="mx-auto max-w-[1024px]">
      <ShowroomPageHeader />
      <div className="mt-[58px]"><ShowroomToolbar query={query} onQueryChange={setQuery} onAdd={() => navigate('/admin/showrooms/new')} /></div>
      <section aria-labelledby="showroom-list-title" className="mt-12">
        <h2 id="showroom-list-title" data-node-id="481:5917" className="text-xs font-semibold leading-4 tracking-[0.08em] text-lambo-primary">{String(filtered.length).padStart(2, '0')} SHOWROOM / DỮ LIỆU MINH HỌA</h2>
        {filtered.length ? <div className="mt-7 grid gap-6 sm:grid-cols-2">
          {filtered.map((showroom) => <div key={showroom.code} className="min-w-0">
            <ShowroomCard showroom={showroom} onEdit={() => navigate(`/admin/showrooms/${showroom.code}`)} />
            <p data-node-id={showroom.code === 'SR-001' ? '481:5919' : '481:5921'} className="mt-5 text-xs font-semibold leading-4 tracking-[0.08em] text-lambo-primary">{String(showroom.dealers).padStart(2, '0')} DEALER &nbsp; / &nbsp; {showroom.requests} YÊU CẦU</p>
          </div>)}
        </div> : <div className="mt-7 flex items-center justify-center gap-2 border border-lambo-pressed bg-lambo-tertiary px-5 py-12 text-sm text-lambo-secondary"><SearchX size={18} className="text-lambo-primary" aria-hidden="true" />Không tìm thấy showroom phù hợp.</div>}
      </section>
      <p data-node-id="481:5922" className="mt-16 text-base leading-6 text-lambo-hover">Thông tin showroom được dùng trong form enquiry và khi phân công Dealer.</p>
      <ShowroomPageFooter />
    </div>
  </main>
}
