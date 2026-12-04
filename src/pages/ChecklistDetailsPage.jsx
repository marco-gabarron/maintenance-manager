import { format } from 'date-fns'
import { useContext } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'

import { ArrowLeftIcon, ChevronRightIcon } from '@/assets/icons'
import QuestionnaireTable from '@/components/QuestionnaireTable'
import Sidebar from '@/components/Sidebar'
import { AuthContext } from '@/contexts/AuthContext'

import { useGetChecklist } from '../hooks/data/use-get-checklists'

const ChecklistDetailsPage = () => {
  const { isInitializing, user } = useContext(AuthContext)

  const { checklistId } = useParams()

  let search = window.location.search
  let params = new URLSearchParams(search)
  const model = params.get('model')

  const {
    data: checklist,
    isError,
    isPending,
    error,
  } = useGetChecklist(checklistId)

  const navigate = useNavigate()

  const handleBackClick = () => {
    navigate(-1)
  }

  if (isInitializing) return null // or a loading spinner
  if (!user) {
    return <Navigate to="/" /> // or a message saying that the user is not authenticated, but in this case we will just show the login form, so we can return null here
  }

  const handleDateFormat = (dateString) => {
    const dateFormatted = format(new Date(dateString), 'dd/MM/yyyy')
    return dateFormatted
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="w-full px-8 py-16">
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
              C&F Details
            </span>
          </div>
          <div className="flex w-full justify-between">
            <h1 className="mt-2 text-xl font-semibold">C&F Details</h1>
          </div>
        </div>

        {isPending ? (
          <p>Loading checklist...</p>
        ) : isError ? (
          <p role="alert">Unable to load checklist: {error.message}</p>
        ) : (
          <>
            {/* Second Part of Details - History */}
            <div className="w-8/12 py-2">
              <div className="grid grid-cols-1 gap-6 rounded-[10px] border border-solid border-black">
                <div className="rounded-[10px] bg-white px-6 py-4 text-lg">
                  <p>
                    Machine Details: <span className="font-bold">{model}</span>
                  </p>
                  <p>
                    Date:{' '}
                    <span className="font-bold">
                      {handleDateFormat(checklist?.date)}
                    </span>
                  </p>
                  <p>
                    Completed By:{' '}
                    <span className="font-bold">{checklist?.completed_by}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-0 grid w-8/12 grid-cols-5 gap-1 py-2">
              <div className="col-span-3 rounded-[10px] border border-solid border-black">
                <div className="rounded-[10px] bg-white px-6 py-4">
                  <QuestionnaireTable
                    key={checklist?.id}
                    questionnaire={checklist?.questionnaire ?? []}
                  />
                </div>
              </div>
              <div className="col-span-2 grid grid-cols-1 grid-rows-10 gap-1">
                <div className="row-span-1 rounded-[10px] border border-solid border-black bg-white px-6 py-4">
                  <p>
                    Defective:{' '}
                    <span
                      className={
                        checklist?.defective
                          ? 'font-bold text-green-500'
                          : 'font-bold text-red-500'
                      }
                    >
                      {checklist?.defective ? 'Yes' : 'No'}
                    </span>
                  </p>
                </div>

                <div className="row-span-4 rounded-[10px] border border-solid border-black bg-white px-6 py-4">
                  <p>Comments: {checklist?.comments}</p>
                </div>
                <div className="row-span-1 rounded-[10px] border border-solid border-black bg-white px-6 py-4">
                  <p>
                    Closed:{' '}
                    <span
                      className={
                        checklist?.closed
                          ? 'font-bold text-green-500'
                          : 'font-bold text-red-500'
                      }
                    >
                      {checklist?.closed ? 'Yes' : 'No'}
                    </span>
                  </p>
                </div>
                <div className="row-span-4 rounded-[10px] border border-solid border-black bg-white px-6 py-4">
                  <p>Corrective Actions: {checklist?.corrective_action}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default ChecklistDetailsPage
