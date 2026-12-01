import type { AdminModel } from '../data'
import { StatusBadge } from './StatusBadge'

const GRID = 'grid grid-cols-[236px_156px_116px_156px_1fr] gap-6 px-4'

function TableHeader() {
  const cols = ['Mẫu xe / Dòng xe', 'Động cơ', 'Phiên bản', 'Trạng thái', 'Thao tác']
  return (
    <div className={`${GRID} h-12 items-center bg-lambo-tertiary font-barlow-text text-xs font-semibold uppercase tracking-wider text-lambo-primary`}>
      {cols.map((c) => (
        <span key={c}>{c}</span>
      ))}
    </div>
  )
}

interface RowProps {
  model: AdminModel
  striped: boolean
  onDetail: (model: AdminModel) => void
  onDelete: (model: AdminModel) => void
}

function ModelRow({ model, striped, onDetail, onDelete }: RowProps) {
  return (
    <div
      className={`${GRID} h-20 items-center border-t border-lambo-primary/60 font-barlow-text ${
        striped ? 'bg-lambo-tertiary' : 'bg-lambo-bold-black'
      }`}
    >
      <div>
        <p className="text-lg font-semibold uppercase text-lambo-secondary">{model.name}</p>
        <p className="mt-1 text-xs text-lambo-primary">{model.code}</p>
      </div>
      <span className="text-base text-lambo-secondary">{model.engine}</span>
      <span className="text-sm text-lambo-secondary">{model.version}</span>
      <div>
        <StatusBadge status={model.status} />
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => onDetail(model)}
          className="h-10 w-[132px] bg-lambo-secondary text-sm font-bold uppercase tracking-wider text-lambo-bold-black transition-colors hover:bg-lambo-hover active:bg-lambo-pressed"
        >
          Chi tiết
        </button>
        <button
          onClick={() => onDelete(model)}
          className="h-10 w-[88px] bg-lambo-secondary text-sm font-bold uppercase tracking-wider text-lambo-bold-black transition-colors hover:bg-lambo-hover active:bg-lambo-pressed"
        >
          Xóa
        </button>
      </div>
    </div>
  )
}

interface Props {
  models: AdminModel[]
  onDetail: (model: AdminModel) => void
  onDelete: (model: AdminModel) => void
}

export function ModelTable({ models, onDetail, onDelete }: Props) {
  return (
    <div className="overflow-x-auto border border-lambo-primary">
      <div className="min-w-[1024px]">
        <TableHeader />
        {models.length === 0 ? (
          <div className="border-t border-lambo-primary/60 py-12 text-center font-barlow-text text-lambo-primary/70">
            Không tìm thấy mẫu xe phù hợp.
          </div>
        ) : (
          models.map((m, i) => (
            <ModelRow key={m.id} model={m} striped={i % 2 === 1} onDetail={onDetail} onDelete={onDelete} />
          ))
        )}
      </div>
    </div>
  )
}
