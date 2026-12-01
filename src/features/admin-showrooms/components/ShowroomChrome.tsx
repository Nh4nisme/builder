export function ShowroomPageHeader({ detail = false }: { detail?: boolean }) {
  return <header>
    <p data-node-id={detail ? '481:6023' : '481:5910'} className="text-xs font-semibold leading-4 tracking-[0.08em] text-lambo-primary">ADMIN / PRIVATE AREA</p>
    <h1 data-node-id={detail ? '481:6024' : '481:5911'} className="mt-[14px] font-barlow text-[40px] font-bold leading-[52px] text-lambo-secondary sm:text-5xl">{detail ? 'THÔNG TIN SHOWROOM' : 'HỆ THỐNG SHOWROOM'}</h1>
    <p data-node-id={detail ? '481:6025' : '481:5912'} className="mt-3 text-base leading-6 text-lambo-hover">Lamborghini · Không gian quản lý dành riêng cho ADMIN.</p>
  </header>
}

export function ShowroomPageFooter({ detail = false }: { detail?: boolean }) {
  return <footer className="mt-12 flex flex-wrap justify-between gap-3 text-xs">
    <span data-node-id={detail ? '481:6026' : '481:5913'} className="font-semibold tracking-[0.08em] text-lambo-primary">AUTOMOBILI LAMBORGHINI</span>
    <span data-node-id={detail ? '481:6027' : '481:5914'} className="text-lambo-hover">VIỆT NAM / VI &nbsp; • &nbsp; Dữ liệu minh họa</span>
  </footer>
}
