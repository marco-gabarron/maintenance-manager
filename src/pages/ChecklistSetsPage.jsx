import { useContext, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { AddIcon, ArrowLeftIcon, ChevronRightIcon } from '@/assets/icons'
import AddChecklistSetDialog from '@/components/AddChecklistSetDialog'
import ChecklistSetsTable from '@/components/ChecklistSetsTable'
import Sidebar from '@/components/Sidebar'
import { AuthContext } from '@/contexts/AuthContext'

import Button from '../components/Button'
import { useGetChecklistSets } from '../hooks/data/use-get-checklistsets'

const ChecklistSetsPage = () => {
  const { isInitializing, user } = useContext(AuthContext)

  const {
    data: checklistsets,
    isError,
    isPending,
    error,
  } = useGetChecklistSets()

  const [addChecklistSetDialogIsOpen, setAddChecklistSetDialogIsOpen] =
    useState(false)

  const navigate = useNavigate()

  const handleBackClick = () => {
    navigate(-1)
  }

  if (isInitializing) return null // or a loading spinner
  if (!user) {
    return <Navigate to="/" /> // or a message saying that the user is not authenticated, but in this case we will just show the login form, so we can return null here
  }

  return (
    <>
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
                C & F Sets
              </span>
            </div>
            <div className="flex w-full justify-between">
              <h1 className="mt-2 text-xl font-semibold">C & F Sets</h1>
              <Button onClick={() => setAddChecklistSetDialogIsOpen(true)}>
                <AddIcon />
                Add new C & F Set
              </Button>
            </div>
          </div>

          {/* Second Part of Details - History */}
          <div className="w-full py-2">
            <div className="grid grid-cols-1 gap-6 rounded-[10px] border border-solid border-black">
              <div className="rounded-[10px] bg-white px-6 py-4">
                {isPending ? (
                  <p>Loading checklist sets...</p>
                ) : isError ? (
                  <p role="alert">
                    Unable to load checklist sets: {error.message}
                  </p>
                ) : (
                  <ChecklistSetsTable checklistsets={checklistsets ?? []} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <AddChecklistSetDialog
        isOpen={addChecklistSetDialogIsOpen}
        handleClose={() => setAddChecklistSetDialogIsOpen(false)}
      />
    </>
  )
}

export default ChecklistSetsPage
