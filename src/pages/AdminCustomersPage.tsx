import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CUSTOMERS, PAGE_SIZE, type Customer } from '../features/admin-customers/data'
import { CustomerPageHeader } from '../features/admin-customers/components/CustomerPageHeader'
import { CustomerToolbar } from '../features/admin-customers/components/CustomerToolbar'
import { CustomerTabs, type CustomerTabKey } from '../features/admin-customers/components/CustomerTabs'
import { CustomerTable } from '../features/admin-customers/components/CustomerTable'
import { CustomerPagination } from '../features/admin-customers/components/CustomerPagination'

export default function AdminCustomersPage() {
  const navigate = useNavigate()
  const [customers, setCustomers] = useState<Customer[]>(CUSTOMERS)
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<CustomerTabKey>('customer')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return customers
    return customers.filter((c) =>
      [c.name, c.email, c.code].some((v) => v.toLowerCase().includes(q)),
    )
  }, [customers, query])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const start = (currentPage - 1) * PAGE_SIZE
  const pageItems = filtered.slice(start, start + PAGE_SIZE)

  const handleDelete = (customer: Customer) => {
    if (window.confirm(`Xóa tài khoản ${customer.name}?`)) {
      setCustomers((prev) => prev.filter((c) => c.id !== customer.id))
    }
  }

  return (
    <div className="min-h-screen bg-lambo-bold-black px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-[1024px] flex-col gap-12">
        <CustomerPageHeader />
        <CustomerToolbar
          query={query}
          onQueryChange={(v) => {
            setQuery(v)
            setPage(1)
          }}
          onFilter={() => undefined}
        />
        <CustomerTabs
          active={tab}
          onChange={setTab}
          counts={{ customer: customers.length, dealer: 12 }}
        />
        <CustomerTable customers={pageItems} onDetail={(customer) => navigate(`/admin/customers/${customer.code}`)} onDelete={handleDelete} />
        <CustomerPagination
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
