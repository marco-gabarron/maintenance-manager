import { useContext } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { ArrowLeftIcon, ChevronRightIcon } from '@/assets/icons'
import ChecklistHistoryTable from '@/components/ChecklistHistoryTable'
import Sidebar from '@/components/Sidebar'
import { AuthContext } from '@/contexts/AuthContext'

import Button from '../components/Button'
import { useGetChecklists } from '../hooks/data/use-get-checklists'

const ChecklistHistoryPage = () => {
  const { isInitializing, user } = useContext(AuthContext)

  const { data: checklists, isError, isPending, error } = useGetChecklists()

  const navigate = useNavigate()

  const handleBackClick = () => {
    navigate(-1)
  }

  if (isInitializing) return null // or a loading spinner
  if (!user) {
    return <Navigate to="/" /> // or a message saying that the user is not authenticated, but in this case we will just show the login form, so we can return null here
  }

  const handleDefectHistoryClick = () => {
    navigate('/maintenance/defects')
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="w-full space-y-6 px-8 py-16">
        <div>
          <button
            onClick={handleBackClick}
            className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary"
          >
            <ArrowLeftIcon />
          </button>

          {/* Left Side */}
          <div className="flex items-center gap-1 text-xs">
            <Link
              to="/maintenance"
              className="cursor-pointer text-brand-text-gray"
            >
              Maintenance
            </Link>
            <ChevronRightIcon className="text-brand-text-gray" />
            <span className="font-semibold text-brand-primary">
              C&F History
            </span>
          </div>
          <div className="flex w-full justify-between">
            <h1 className="mt-2 text-xl font-semibold">C&F History</h1>
            <Button onClick={() => handleDefectHistoryClick()}>
              Defects History
            </Button>
          </div>
        </div>

        {/* Second Part of Details - History */}
        <div className="w-full py-2">
          <div className="grid grid-cols-1 gap-6 rounded-[10px] border border-solid border-black">
            <div className="rounded-[10px] bg-white px-6 py-4">
              {isPending ? (
                <p>Loading checklists...</p>
              ) : isError ? (
                <p role="alert">Unable to load checklists: {error.message}</p>
              ) : (
                <ChecklistHistoryTable checklists={checklists ?? []} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChecklistHistoryPage
