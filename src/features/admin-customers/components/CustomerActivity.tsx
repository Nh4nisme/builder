const activities = [
  { id: '471:5920', dateId: '471:5921', textId: '471:5922', date: '15/11/2026', text: 'Lưu cấu hình RV-261115 · Revuelto' },
  { id: '471:5923', dateId: '471:5924', textId: '471:5925', date: '15/11/2026', text: 'Đặt lịch LH-1124 · 22/11/2026 · Chờ xác nhận' },
  { id: '471:5926', dateId: '471:5927', textId: '471:5928', date: '12/11/2026', text: 'Tạo tài khoản Customer' },
]

export function CustomerActivity({ isExample }: { isExample: boolean }) {
  return (
    <section aria-labelledby="customer-activity-heading">
      <h2 id="customer-activity-heading" data-node-id="471:5919" className="text-[22px] font-semibold leading-7 text-lambo-secondary">HOẠT ĐỘNG GẦN ĐÂY</h2>
      {isExample ? <ul className="mt-7 space-y-2">
        {activities.map((activity, index) => <li key={activity.id} data-node-id={activity.id} className={`flex min-h-[60px] flex-col gap-1 border border-lambo-pressed px-5 py-[17px] sm:flex-row sm:gap-5 ${index % 2 ? 'bg-lambo-tertiary' : 'bg-lambo-bold-black'}`}>
          <span data-node-id={activity.dateId} className="shrink-0 text-sm leading-5 text-lambo-primary sm:w-[180px]">{activity.date}</span>
          <span data-node-id={activity.textId} className="text-base leading-6 text-lambo-secondary">{activity.text}</span>
        </li>)}
      </ul> : <p className="mt-7 text-sm text-lambo-secondary">Chưa có hoạt động minh họa.</p>}
    </section>
  )
}
