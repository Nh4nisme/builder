import { useNavigate } from 'react-router-dom'
import { DealerTransferForm, RequestDetailFooter, RequestDetailHeader, RequestSummary } from '../components/RequestDetail'

export default function AdminRequestDetailPage() {
  const navigate = useNavigate()

  return <main data-node-id="464:5937" className="min-h-screen bg-lambo-bold-black px-4 pb-8 pt-8 font-barlow-text sm:px-8 lg:pl-[25.55%] lg:pr-12">
    <div className="mx-auto max-w-[1024px]">
      <RequestDetailHeader />
      <div className="mt-[42px]"><RequestSummary /></div>
      <div className="mt-[52px]"><DealerTransferForm onCancel={() => navigate('/admin/requests')} /></div>
      <RequestDetailFooter />
    </div>
  </main>
}
