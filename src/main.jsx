import './index.css'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'

import { AuthContextProvider } from './contexts/auth'
import ChecklistDetailsPage from './pages/ChecklistDetailsPage'
import ChecklistHistoryPage from './pages/ChecklistHistoryPage'
import ChecklistSetDetailsPage from './pages/ChecklistSetDetailsPage'
import ChecklistSetsPage from './pages/ChecklistSetsPage'
import DefectsHistoryPage from './pages/DefectsHistoryPage'
import HistoryDetailsPage from './pages/HistoryDetailsPage.jsx'
import HomePage from './pages/home'
import MachineDetailsPage from './pages/MachineDetailsPage.jsx'
import MachinesFilteredPage from './pages/MachinesFilteredPage.jsx'
import Maintenance from './pages/Maintenance.jsx'
import Maintenance2Page from './pages/Maintenance2Page.jsx'

const queryClient = new QueryClient()

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/maintenance/areas',
    element: <Maintenance />,
  },
  {
    path: '/maintenance/machines/:areaId',
    element: <Maintenance2Page />,
  },
  {
    path: '/maintenance/machine/:machineId',
    element: <MachineDetailsPage />,
  },
  {
    path: '/maintenance/history/:historyId',
    element: <HistoryDetailsPage />,
  },
  {
    path: '/machines/:filterKey',
    element: <MachinesFilteredPage />,
  },
  {
    path: '/maintenance/checklists',
    element: <ChecklistHistoryPage />,
  },
  {
    path: '/maintenance/defects',
    element: <DefectsHistoryPage />,
  },
  {
    path: '/maintenance/checklist/:checklistId',
    element: <ChecklistDetailsPage />,
  },
  {
    path: '/maintenance/checklist-sets',
    element: <ChecklistSetsPage />,
  },
  {
    path: '/maintenance/checklist-set/:checklistSetId',
    element: <ChecklistSetDetailsPage />,
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <Toaster
          toastOptions={{
            style: {
              color: '#00ADB5',
            },
          }}
        />
        <RouterProvider router={router} />
      </AuthContextProvider>
    </QueryClientProvider>
  </React.StrictMode>
)
