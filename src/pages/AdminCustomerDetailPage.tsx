import { Link, useParams } from 'react-router-dom'
import { CUSTOMERS } from '../features/admin-customers/data'
import { CustomerDetailHeader, CustomerDetailFooter } from '../features/admin-customers/components/CustomerDetailHeader'
import { CustomerDetailForm } from '../features/admin-customers/components/CustomerDetailForm'
import { CustomerActivity } from '../features/admin-customers/components/CustomerActivity'

export default function AdminCustomerDetailPage() {
  const { code } = useParams()
  const customer = CUSTOMERS.find((item) => item.code === code)

  return (
    <main data-node-id="471:5903" className="min-h-screen bg-lambo-bold-black px-4 pb-8 pt-8 font-barlow-text sm:px-8 lg:pl-[25.55%] lg:pr-12">
      <div className="mx-auto max-w-[1024px]">
        <CustomerDetailHeader />
        {customer ? <>
          <div className="mt-[46px]"><CustomerDetailForm key={customer.code} customer={customer} /></div>
          <div className="mt-16"><CustomerActivity isExample={customer.code === 'CU-001'} /></div>
        </> : <div className="mt-12 text-lambo-secondary">Không tìm thấy khách hàng. <Link to="/admin/customers" className="text-lambo-primary underline">Quay lại danh sách</Link></div>}
        <CustomerDetailFooter />
      </div>
    </main>
  )
}
