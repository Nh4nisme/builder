import { useMemo, useState } from 'react'
import { INITIAL_MODELS, PAGE_SIZE, type AdminModel } from '../features/admin-models/data'
import { PageHeader } from '../features/admin-models/components/PageHeader'
import { Toolbar } from '../features/admin-models/components/Toolbar'
import { StatusTabs, type TabKey } from '../features/admin-models/components/StatusTabs'
import { ModelTable } from '../features/admin-models/components/ModelTable'
import { TableFooter } from '../features/admin-models/components/TableFooter'

export default function AdminModelsPage() {
  const [models, setModels] = useState<AdminModel[]>(INITIAL_MODELS)
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<TabKey>('all')
  const [page, setPage] = useState(1)

  const counts = useMemo<Record<TabKey, number>>(
    () => ({
      all: models.length,
      visible: models.filter((m) => m.status === 'visible').length,
      draft: models.filter((m) => m.status === 'draft').length,
    }),
    [models],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return models.filter(
      (m) =>
        (tab === 'all' || m.status === tab) &&
        (!q || [m.name, m.code, m.engine].some((v) => v.toLowerCase().includes(q))),
    )
  }, [models, query, tab])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const start = (currentPage - 1) * PAGE_SIZE
  const pageItems = filtered.slice(start, start + PAGE_SIZE)

  const handleDelete = (model: AdminModel) => {
    if (window.confirm(`Xóa mẫu xe ${model.name}?`)) {
      setModels((prev) => prev.filter((m) => m.id !== model.id))
    }
  }

  return (
    <div className="min-h-screen bg-lambo-bold-black px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-[1024px] flex-col gap-12">
        <PageHeader />
        <Toolbar
          query={query}
          onQueryChange={(v) => {
            setQuery(v)
            setPage(1)
          }}
          onConfigure={() => undefined}
          onAdd={() => undefined}
        />
        <StatusTabs
          active={tab}
          counts={counts}
          onChange={(t) => {
            setTab(t)
            setPage(1)
          }}
        />
        <ModelTable models={pageItems} onDetail={() => undefined} onDelete={handleDelete} />
        <TableFooter
          page={currentPage}
          pageCount={pageCount}
          from={filtered.length ? start + 1 : 0}
          to={start + pageItems.length}
          total={filtered.length}
          onPageChange={setPage}
        />
      </div>
    </div>
  )
}
