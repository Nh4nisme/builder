import { useState } from 'react'
import { AlertTriangle, ChevronDown } from 'lucide-react'

const fieldClass = 'h-12 w-full border border-lambo-pressed bg-lambo-tertiary px-4 text-base text-lambo-secondary outline-none focus:border-lambo-hover'

export function RequestDetailHeader() {
  return <header>
    <p data-node-id="464:5939" className="text-xs font-semibold leading-4 tracking-[0.08em] text-lambo-primary">ADMIN / PRIVATE AREA</p>
    <h1 data-node-id="464:5940" className="mt-[14px] font-barlow text-[40px] font-bold leading-[1.08] text-lambo-secondary sm:text-5xl sm:leading-[52px]">CHI TIẾT YÊU CẦU</h1>
    <p data-node-id="464:5941" className="mt-3 text-base leading-6 text-lambo-hover">Lamborghini · Không gian quản lý dành riêng cho ADMIN.</p>
  </header>
}

export function RequestSummary() {
  return <section aria-label="Thông tin yêu cầu">
    <div className="flex flex-wrap items-center gap-x-[87px] gap-y-4">
      <span data-node-id="464:5944" className="inline-flex h-6 items-center gap-2 border border-lambo-primary bg-lambo-tertiary px-2 text-xs font-medium text-lambo-secondary"><AlertTriangle size={14} className="text-lambo-primary" aria-hidden="true" />Chờ xác nhận</span>
      <p data-node-id="464:5945" className="text-xs font-semibold leading-4 tracking-[0.08em] text-lambo-primary">LH-1124 &nbsp;/&nbsp; TIẾP NHẬN 15.11.2026</p>
    </div>
    <div data-node-id="464:5946" className="mt-11 min-h-[236px] border border-lambo-pressed bg-lambo-tertiary p-6 sm:flex sm:justify-between sm:gap-6">
      <div>
        <h2 data-node-id="464:5947" className="font-barlow text-4xl font-semibold leading-10 text-lambo-secondary">NGUYỄN MINH ANH</h2>
        <p data-node-id="464:5948" className="mt-[22px] text-lg leading-7 text-lambo-secondary">Trải nghiệm Revuelto · 22/11/2026 · 14:00 – 15:00<br />Lamborghini Hồ Chí Minh<br />+84 912 345 678 · minhanh@email.com</p>
      </div>
      <p data-node-id="464:5949" className="mt-5 text-sm font-medium leading-5 tracking-[0.01em] text-lambo-primary sm:mt-2 sm:w-[220px] sm:shrink-0">CẤU HÌNH<br />RV-261115</p>
    </div>
  </section>
}

export function DealerTransferForm({ onCancel }: { onCancel: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  return <section aria-labelledby="transfer-heading">
    <h2 id="transfer-heading" data-node-id="464:5950" className="text-[22px] font-semibold leading-7 text-lambo-secondary">PHÂN / ĐIỀU CHUYỂN DEALER</h2>
    <form className="mt-7" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }} onChange={() => setSubmitted(false)}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label data-node-id="464:5951" className="block text-sm font-medium leading-5 tracking-[0.01em] text-lambo-secondary">Dealer hiện tại
          <input className={`${fieldClass} mt-2`} value="Trần Hoàng Nam · DL-001" readOnly />
        </label>
        <label data-node-id="464:5952" className="block text-sm font-medium leading-5 tracking-[0.01em] text-lambo-secondary">Dealer tiếp nhận *
          <span className="relative mt-2 block"><select required defaultValue="DL-003" className={`${fieldClass} appearance-none pr-12`}><option value="DL-003">Lê Mai Phương · DL-003</option><option value="DL-002">Nguyễn Quốc Huy · DL-002</option></select><ChevronDown size={19} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lambo-primary" aria-hidden="true" /></span>
        </label>
      </div>
      <label data-node-id="464:5953" className="mt-11 block text-sm font-medium leading-5 tracking-[0.01em] text-lambo-secondary">Lý do điều chuyển *
        <textarea required defaultValue="Cân đối lịch tư vấn tại showroom, đảm bảo trải nghiệm cho khách hàng." className="mt-2 block h-32 w-full resize-y border border-lambo-pressed bg-lambo-tertiary px-4 py-4 text-base font-normal leading-6 text-lambo-secondary outline-none focus:border-lambo-hover" />
      </label>
      <label data-node-id="464:5954" className="mt-7 flex items-start gap-3 text-sm font-medium leading-6 text-lambo-secondary"><input type="checkbox" defaultChecked className="h-6 w-6 shrink-0 accent-lambo-primary" />Thông báo tới Dealer hiện tại và Dealer tiếp nhận qua email.</label>
      <div className="mt-[60px] flex flex-wrap gap-6">
        <button data-node-id="464:5955" type="submit" className="h-10 w-full bg-lambo-primary px-5 text-sm font-semibold tracking-[0.04em] text-lambo-bold-black transition-colors hover:bg-lambo-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lambo-primary sm:w-[356px]">XÁC NHẬN ĐIỀU CHUYỂN</button>
        <button data-node-id="464:5956" type="button" onClick={onCancel} className="h-10 w-[132px] bg-lambo-secondary px-5 text-sm font-semibold tracking-[0.04em] text-lambo-bold-black transition-colors hover:bg-lambo-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lambo-primary">HỦY</button>
      </div>
      {submitted && <p role="status" className="mt-4 text-sm text-lambo-hover">Đây là dữ liệu minh họa; yêu cầu điều chuyển chưa được gửi.</p>}
    </form>
  </section>
}

export function RequestDetailFooter() {
  return <footer className="mt-3 flex flex-wrap justify-between gap-3 text-xs leading-4"><span data-node-id="464:5942" className="font-semibold tracking-[0.08em] text-lambo-primary">AUTOMOBILI LAMBORGHINI</span><span data-node-id="464:5943" className="text-lambo-hover sm:w-[352px]">VIỆT NAM / VI &nbsp; • &nbsp; Dữ liệu minh họa</span></footer>
}
