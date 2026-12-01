import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Search, X } from 'lucide-react'

type RequestStatus = 'Chờ xác nhận' | 'Chưa phân công' | 'Đã xác nhận'
type RequestItem = { id: string; subject: string; customer: string; dealer: string; status: RequestStatus; showroom: string }
type Tab = 'all' | 'unassigned' | 'pending'

const initialRequests: RequestItem[] = [
  { id: 'LH-1124', subject: 'Trải nghiệm Revuelto', customer: 'Nguyễn Minh Anh', dealer: 'Trần Hoàng Nam', status: 'Chờ xác nhận', showroom: 'Hồ Chí Minh' },
  { id: 'YC-2048', subject: 'Tư vấn Revuelto', customer: 'Trần Quốc Bảo', dealer: 'Chưa phân công', status: 'Chưa phân công', showroom: 'Hồ Chí Minh' },
  { id: 'LH-1125', subject: 'Tư vấn Urus SE', customer: 'Trần Quốc Bảo', dealer: 'Trần Hoàng Nam', status: 'Chờ xác nhận', showroom: 'Hà Nội' },
  { id: 'YC-2046', subject: 'Tư vấn Revuelto', customer: 'Lê Thảo Vy', dealer: 'Trần Hoàng Nam', status: 'Chờ xác nhận', showroom: 'Hồ Chí Minh' },
  { id: 'LH-1120', subject: 'Tư vấn Revuelto', customer: 'Nguyễn Minh Anh', dealer: 'Trần Hoàng Nam', status: 'Đã xác nhận', showroom: 'Hà Nội' },
]

const buttonClass = 'h-10 bg-lambo-secondary px-5 text-sm font-semibold tracking-[0.04em] text-lambo-bold-black transition-colors hover:bg-lambo-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lambo-primary'

function PageHeader() {
  return <header>
    <p data-node-id="445:6488" className="text-xs font-semibold tracking-[0.08em] text-lambo-primary">ADMIN / PRIVATE AREA</p>
    <h1 data-node-id="445:6489" className="mt-[14px] font-barlow text-[40px] font-bold leading-[1.08] text-lambo-secondary sm:text-5xl">YÊU CẦU &amp; LỊCH HẸN</h1>
    <p data-node-id="445:6490" className="mt-3 text-base leading-6 text-lambo-hover">Lamborghini · Không gian quản lý dành riêng cho ADMIN.</p>
  </header>
}

function Toolbar({ query, onQueryChange, showroom, onShowroomChange }: { query: string; onQueryChange: (value: string) => void; showroom: string; onShowroomChange: (value: string) => void }) {
  const [open, setOpen] = useState(false)
  return <div className="relative grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(220px,320px)] sm:gap-6">
    <label data-node-id="445:6493" className="flex h-12 items-center border border-lambo-pressed bg-lambo-tertiary px-4 focus-within:border-lambo-hover">
      <span className="sr-only">Tìm kiếm yêu cầu</span>
      <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Tìm mã yêu cầu, khách hàng, mẫu xe" className="min-w-0 flex-1 bg-transparent text-sm text-lambo-secondary outline-none placeholder:text-lambo-hover" />
      <Search size={19} className="text-lambo-primary" aria-hidden="true" />
    </label>
    <div className="relative">
      <button data-node-id="445:6494" type="button" className={`${buttonClass} w-full`} aria-expanded={open} onClick={() => setOpen(!open)}>BỘ LỌC / SHOWROOM</button>
      {open && <div className="absolute right-0 top-12 z-10 w-full border border-lambo-pressed bg-lambo-tertiary p-4 shadow-xl">
        <label htmlFor="showroom" className="mb-2 block text-xs font-semibold tracking-[0.08em] text-lambo-hover">SHOWROOM</label>
        <select id="showroom" value={showroom} onChange={(event) => { onShowroomChange(event.target.value); setOpen(false) }} className="w-full border border-lambo-pressed bg-lambo-bold-black p-2 text-sm text-lambo-secondary outline-none">
          <option value="all">Tất cả showroom</option><option value="Hồ Chí Minh">Hồ Chí Minh</option><option value="Hà Nội">Hà Nội</option>
        </select>
      </div>}
    </div>
  </div>
}

function RequestTabs({ active, onChange, counts }: { active: Tab; onChange: (tab: Tab) => void; counts: Record<Tab, number> }) {
  const tabs: { key: Tab; label: string }[] = [{ key: 'all', label: 'TẤT CẢ' }, { key: 'unassigned', label: 'CHƯA PHÂN CÔNG' }, { key: 'pending', label: 'CHỜ XÁC NHẬN' }]
  return <div data-node-id="445:6495" className="grid grid-cols-3 border-b-4 border-lambo-tertiary" role="tablist" aria-label="Trạng thái yêu cầu">
    {tabs.map((tab) => <button key={tab.key} type="button" role="tab" aria-selected={active === tab.key} onClick={() => onChange(tab.key)} className={`relative min-h-14 px-1 text-xs font-semibold tracking-[0.04em] transition-colors sm:text-sm ${active === tab.key ? 'text-lambo-primary after:absolute after:-bottom-1 after:left-0 after:h-1 after:w-full after:bg-lambo-primary' : 'text-lambo-secondary hover:text-lambo-hover'}`}>{tab.label} ({counts[tab.key]})</button>)}
  </div>
}

function StatusBadge({ status }: { status: RequestStatus }) {
  const Icon = status === 'Đã xác nhận' ? CheckCircle2 : AlertTriangle
  return <span className={`inline-flex min-h-6 items-center gap-2 whitespace-nowrap border bg-lambo-tertiary px-2 text-xs font-medium text-lambo-secondary ${status === 'Đã xác nhận' ? 'border-lambo-hover' : 'border-lambo-primary'}`}><Icon size={14} className="text-lambo-primary" aria-hidden="true" />{status}</span>
}

function RequestTable({ requests, onSelect }: { requests: RequestItem[]; onSelect: (request: RequestItem) => void }) {
  return <div className="overflow-x-auto">
    <table className="w-full min-w-[850px] table-fixed border-collapse text-left">
      <colgroup><col className="w-[17.6%]" /><col className="w-[21.5%]" /><col className="w-[20%]" /><col className="w-[18.4%]" /><col className="w-[22.5%]" /></colgroup>
      <thead data-node-id="445:6496" className="h-12 border border-lambo-pressed bg-lambo-tertiary text-sm font-medium tracking-[0.01em] text-lambo-hover"><tr>{['YÊU CẦU', 'KHÁCH HÀNG', 'DEALER', 'TRẠNG THÁI', 'THAO TÁC'].map((label) => <th key={label} className="px-4 font-medium">{label}</th>)}</tr></thead>
      <tbody>{requests.map((request, index) => <tr key={request.id} data-node-id={['445:6502', '445:6509', '445:6516', '445:6523', '445:6530'][initialRequests.findIndex((item) => item.id === request.id)]} className={`h-20 border border-lambo-pressed text-sm text-lambo-secondary ${index % 2 ? 'bg-lambo-tertiary' : 'bg-lambo-bold-black'}`}>
        <td className="px-4"><div className="text-lg font-semibold leading-6">{request.id}</div><div className="mt-2 text-xs leading-4 text-lambo-primary">{request.subject}</div></td>
        <td className="px-4">{request.customer}</td><td className="px-4">{request.dealer}</td><td className="px-4"><StatusBadge status={request.status} /></td>
        <td className="px-4"><button type="button" onClick={() => onSelect(request)} className={`${buttonClass} w-full`}>{request.status === 'Chưa phân công' ? 'PHÂN CÔNG' : 'CHI TIẾT'}</button></td>
      </tr>)}</tbody>
    </table>
    {requests.length === 0 && <div className="border border-t-0 border-lambo-pressed p-8 text-center text-sm text-lambo-secondary">Không tìm thấy yêu cầu phù hợp.</div>}
  </div>
}

function RequestDialog({ request, onClose, onAssign }: { request: RequestItem; onClose: () => void; onAssign: () => void }) {
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={onClose}>
    <section role="dialog" aria-modal="true" aria-labelledby="request-title" className="w-full max-w-md border border-lambo-pressed bg-lambo-tertiary p-6 text-lambo-secondary" onClick={(event) => event.stopPropagation()}>
      <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold tracking-[0.08em] text-lambo-primary">YÊU CẦU &amp; LỊCH HẸN</p><h2 id="request-title" className="mt-2 font-barlow text-3xl font-bold">{request.id}</h2></div><button type="button" onClick={onClose} aria-label="Đóng" className="text-lambo-secondary hover:text-lambo-hover"><X size={22} /></button></div>
      <dl className="mt-6 space-y-4 text-sm">{[['Yêu cầu', request.subject], ['Khách hàng', request.customer], ['Dealer', request.dealer], ['Showroom', request.showroom]].map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b border-lambo-pressed/50 pb-3"><dt className="text-lambo-hover">{label}</dt><dd>{value}</dd></div>)}<div className="flex items-center justify-between gap-4"><dt className="text-lambo-hover">Trạng thái</dt><dd><StatusBadge status={request.status} /></dd></div></dl>
      {request.status === 'Chưa phân công' && <button type="button" onClick={onAssign} className={`${buttonClass} mt-6 w-full`}>PHÂN CÔNG TRẦN HOÀNG NAM</button>}
    </section>
  </div>
}

export default function AdminRequestsPage() {
  const navigate = useNavigate()
  const [requests, setRequests] = useState(initialRequests)
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<Tab>('all')
  const [showroom, setShowroom] = useState('all')
  const [selected, setSelected] = useState<RequestItem | null>(null)
  const counts = { all: requests.length, unassigned: requests.filter((item) => item.status === 'Chưa phân công').length, pending: requests.filter((item) => item.status === 'Chờ xác nhận').length }
  const filtered = useMemo(() => requests.filter((item) => {
    const matchesQuery = [item.id, item.subject, item.customer].some((value) => value.toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi')))
    return matchesQuery && (showroom === 'all' || item.showroom === showroom) && (tab === 'all' || (tab === 'unassigned' ? item.status === 'Chưa phân công' : item.status === 'Chờ xác nhận'))
  }), [requests, query, showroom, tab])

  return <main data-node-id="445:6486" className="min-h-screen bg-lambo-bold-black px-4 pb-8 pt-8 font-barlow-text sm:px-8 lg:pl-[25.55%] lg:pr-12">
    <div className="mx-auto max-w-[1024px]">
      <PageHeader />
      <div className="mt-[58px]"><Toolbar query={query} onQueryChange={setQuery} showroom={showroom} onShowroomChange={setShowroom} /></div>
      <div className="mt-10"><RequestTabs active={tab} onChange={setTab} counts={counts} /></div>
      <div className="mt-10"><RequestTable requests={filtered} onSelect={(request) => request.id === 'LH-1124' ? navigate('/admin/requests/LH-1124') : setSelected(request)} /></div>
      <div className="mt-9 flex flex-wrap items-end justify-between gap-4">
        <p data-node-id="445:6538" className="text-sm text-lambo-hover">Hiển thị {filtered.length ? 1 : 0}–{filtered.length} / {filtered.length} yêu cầu &amp; lịch hẹn</p>
        <nav data-node-id="445:6537" aria-label="Phân trang" className="flex items-center gap-1.5"><button type="button" disabled aria-label="Trang trước" className="p-2 text-lambo-primary disabled:opacity-50"><ChevronLeft size={18} /></button><span aria-current="page" className="flex h-12 w-12 items-center justify-center bg-lambo-primary text-sm text-lambo-bold-black">1</span><button type="button" disabled aria-label="Trang sau" className="p-2 text-lambo-primary disabled:opacity-50"><ChevronRight size={18} /></button></nav>
      </div>
      <footer className="mt-5 flex flex-wrap justify-between gap-3 text-xs"><span data-node-id="445:6491" className="font-semibold tracking-[0.08em] text-lambo-primary">AUTOMOBILI LAMBORGHINI</span><span data-node-id="445:6492" className="text-lambo-hover">VIỆT NAM / VI &nbsp; • &nbsp; Dữ liệu minh họa</span></footer>
    </div>
    {selected && <RequestDialog request={selected} onClose={() => setSelected(null)} onAssign={() => { setRequests((items) => items.map((item) => item.id === selected.id ? { ...item, dealer: 'Trần Hoàng Nam', status: 'Chờ xác nhận' } : item)); setSelected(null) }} />}
  </main>
}
