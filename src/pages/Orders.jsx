import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import OrdersTable from '../components/OrdersTable.jsx'
import Page from '../components/Page.jsx'

export default function Orders() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" state={{ from: '/orders' }} replace />

  return (
    <Page title="My orders">
      <OrdersTable />
    </Page>
  )
}
