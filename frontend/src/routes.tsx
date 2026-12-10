import { createBrowserRouter, Navigate } from 'react-router'
import AppLayout from './layouts/AppLayout'
import AccountLayout from './layouts/AccountLayout'
import PublicLayout from './layouts/PublicLayout'
import About from './pages/About'
import Home from './pages/Home'
import Invest from './pages/Invest'
import NotFound from './pages/NotFound'
import PropertyDetail from './pages/PropertyDetail'
import Distributions from './pages/account/Distributions'
import Kyc from './pages/account/Kyc'
import Portfolio from './pages/account/Portfolio'
import Profile from './pages/account/Profile'
import SecondaryMarket from './pages/account/SecondaryMarket'
import Subscriptions from './pages/account/Subscriptions'
import Wallet from './pages/account/Wallet'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import SpvLayout from './layouts/SpvLayout'
import SpvDashboard from './pages/spv/Dashboard'
import SpvProperties from './pages/spv/Properties'
import SpvRoomsTenants from './pages/spv/RoomsTenants'
import SpvTransactions from './pages/spv/Transactions'
import SpvFinancialReports from './pages/spv/FinancialReports'
import SpvDistribution from './pages/spv/Distribution'
import SpvProfile from './pages/spv/Profile'

export const router = createBrowserRouter(
  [
    {
      Component: AppLayout,
      children: [
    {
      path: '/',
      Component: PublicLayout,
      children: [
        { index: true, Component: Home },
        { path: 'invest', Component: Invest },
        { path: 'invest/:series', Component: PropertyDetail },
        { path: 'about', Component: About },
        { path: '*', Component: NotFound },
      ],
    },
    { path: '/login', Component: Login },
    { path: '/register', Component: Register },
    {
      path: '/spv',
      Component: SpvLayout,
      children: [
        { index: true, Component: SpvDashboard },
        { path: 'properties', Component: SpvProperties },
        { path: 'rooms-tenants', Component: SpvRoomsTenants },
        { path: 'transactions', Component: SpvTransactions },
        { path: 'financial-reports', Component: SpvFinancialReports },
        { path: 'distribution', Component: SpvDistribution },
        { path: 'profile', Component: SpvProfile },
      ],
    },
    {
      path: '/akun',
      Component: AccountLayout,
      children: [
        { index: true, element: <Navigate to="portfolio" replace /> },
        { path: 'kyc', Component: Kyc },
        { path: 'profil', Component: Profile },
        { path: 'portfolio', Component: Portfolio },
        { path: 'subscriptions', Component: Subscriptions },
        { path: 'distribusi', Component: Distributions },
        { path: 'wallet', Component: Wallet },
        { path: 'secondary-market', Component: SecondaryMarket },
      ],
    },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
)
