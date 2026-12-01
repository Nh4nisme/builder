import { useState } from 'react'
import { CheckCircle2, ChevronDown, Mail, Trash2 } from 'lucide-react'
import type { Customer } from '../data'

const fieldClass = 'mt-2 h-12 w-full border border-lambo-pressed bg-lambo-tertiary px-4 text-base font-normal text-lambo-secondary outline-none focus:border-lambo-hover'
const labelClass = 'block text-sm font-medium leading-5 tracking-[0.01em] text-lambo-secondary'
const buttonClass = 'h-10 w-full px-5 text-sm font-semibold tracking-[0.04em] text-lambo-bold-black transition-colors hover:bg-lambo-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lambo-primary sm:w-[264px]'

export function CustomerDetailForm({ customer }: { customer: Customer }) {
  const [notice, setNotice] = useState('')
  const isExample = customer.code === 'CU-001'

  return (
    <section aria-labelledby="customer-detail-heading">
      <div className="flex flex-wrap items-center justify-between gap-4 sm:pr-[53px]">
        <h2 id="customer-detail-heading" data-node-id="471:5910" className="text-[22px] font-semibold uppercase leading-7 text-lambo-secondary">{customer.code} / {customer.name}</h2>
        <span data-node-id="471:5911" className="inline-flex h-6 items-center gap-2 border border-lambo-hover bg-lambo-tertiary px-2 text-xs font-medium text-lambo-secondary"><CheckCircle2 size={14} className="text-lambo-primary" aria-hidden="true" />Đang hoạt động</span>
      </div>
      <form className="mt-14" onSubmit={(event) => { event.preventDefault(); setNotice('Đây là dữ liệu minh họa; thay đổi chưa được lưu.') }} onChange={() => setNotice('')}>
        <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2">
          <label data-node-id="471:5912" className={labelClass}>Họ và tên *<input required defaultValue={customer.name} className={fieldClass} /></label>
          <label data-node-id="471:5913" className={labelClass}>Email *<span className="relative block"><input required type="email" defaultValue={customer.email} className={`${fieldClass} pr-12`} /><Mail size={18} className="pointer-events-none absolute right-4 top-[23px] text-lambo-primary" aria-hidden="true" /></span></label>
          <label data-node-id="471:5914" className={labelClass}>Số điện thoại *<input required type="tel" defaultValue={isExample ? '+84 912 345 678' : ''} className={fieldClass} /></label>
          <label data-node-id="471:5915" className={labelClass}>Dealer phụ trách<span className="relative block"><select defaultValue={customer.dealer} className={`${fieldClass} appearance-none pr-12`}><option value="Trần Hoàng Nam">Trần Hoàng Nam · DL-001</option><option value="Nguyễn Hải Long">Nguyễn Hải Long</option></select><ChevronDown size={19} className="pointer-events-none absolute right-4 top-[22px] text-lambo-primary" aria-hidden="true" /></span></label>
          <label data-node-id="471:5916" className={`${labelClass} sm:col-span-2`}>Địa chỉ<input defaultValue={isExample ? 'Quận 1, Hồ Chí Minh, Việt Nam' : ''} className={fieldClass} /></label>
        </div>
        <div className="mt-11 flex flex-wrap gap-6">
          <button data-node-id="471:5917" type="submit" className={`${buttonClass} bg-lambo-primary`}>LƯU CẬP NHẬT</button>
          <button data-node-id="471:5918" type="button" onClick={() => { if (window.confirm(`Xóa tài khoản ${customer.name}?`)) setNotice('Đây là dữ liệu minh họa; tài khoản chưa bị xóa.') }} className={`${buttonClass} inline-flex items-center justify-center gap-3 bg-lambo-secondary`}><Trash2 size={15} aria-hidden="true" />XÓA TÀI KHOẢN</button>
        </div>
        {notice && <p role="status" className="mt-4 text-sm text-lambo-hover">{notice}</p>}
      </form>
    </section>
  )
}
