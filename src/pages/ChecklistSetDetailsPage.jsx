import { useContext, useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'

import { AddIcon, ArrowLeftIcon, ChevronRightIcon } from '@/assets/icons'
import AddQuestionDialog from '@/components/AddQuestionDialog'
import Button from '@/components/Button'
import QuestionsAssignedTable from '@/components/QuestionsAssignedTable'
import Sidebar from '@/components/Sidebar'
import { AuthContext } from '@/contexts/AuthContext'
import { useAddChecklistSetQuestions } from '@/hooks/data/use-add-checklistset-questions'

import { useGetChecklistSetDetails } from '../hooks/data/use-get-checklistsetdetail'

const ChecklistSetDetailsPage = () => {
  const { isInitializing, user } = useContext(AuthContext)

  const { checklistSetId } = useParams()

  let search = window.location.search
  let params = new URLSearchParams(search)
  const name = params.get('name')

  const [addQuestionDialogIsOpen, setAddQuestionDialogIsOpen] = useState(false)

  const {
    data: questions,
    isError,
    isPending,
    error,
  } = useGetChecklistSetDetails(checklistSetId)

  const { mutate: addQuestions } = useAddChecklistSetQuestions()

  const [questionsList, setQuestionsList] = useState([])

  useEffect(() => {
    if (questions) {
      setQuestionsList(questions)
    }
  }, [questions])

  const navigate = useNavigate()

  const handleBackClick = () => {
    navigate(-1)
  }

  const handleSaveClick = (questions) => {
    const formData = {
      checklist_set_id: checklistSetId,
      checklist_set_questions: questions,
    }
    addQuestions(formData, {
      onSuccess: () =>
        toast.success('Checklist Questions updated successfully'),
      onError: () =>
        toast.error(
          'Something went wrong while updating checklist questions, Please try again!'
        ),
    })
  }

  if (isInitializing) return null // or a loading spinner
  if (!user) {
    return <Navigate to="/" /> // or a message saying that the user is not authenticated, but in this case we will just show the login form, so we can return null here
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
            <span className="font-semibold text-brand-primary">{name}</span>
          </div>
          <div className="flex w-5/12 justify-between">
            <h1 className="mt-2 text-xl font-semibold">{name}</h1>
            <Button onClick={() => setAddQuestionDialogIsOpen(true)}>
              <AddIcon />
              Add Question
            </Button>
          </div>
        </div>

        {isPending ? (
          <p>Loading checklist...</p>
        ) : isError ? (
          <p role="alert">Unable to load checklist: {error.message}</p>
        ) : (
          <>
            {/* Second Part of Details - History */}
            <div className="mt-0 grid w-5/12 grid-cols-1 gap-1 py-2">
              <div className="col-span-3 rounded-[10px] border border-solid border-black">
                <div className="rounded-[10px] bg-white px-6 py-4">
                  <QuestionsAssignedTable
                    key={questions?.id}
                    questions={questionsList}
                    onQuestionsChange={setQuestionsList}
                  />
                </div>
              </div>
            </div>
          </>
        )}
        <div className="mt-2 flex w-5/12 justify-start gap-2">
          <Button
            size="large"
            color="primary"
            onClick={() => handleSaveClick(questionsList)}
            //disabled={updateTaskIsLoading || deleteTaskIsLoading}
            type="submit"
          >
            Save
          </Button>
        </div>
      </div>
      <AddQuestionDialog
        isOpen={addQuestionDialogIsOpen}
        handleClose={() => setAddQuestionDialogIsOpen(false)}
        onQuestionAdded={(question) =>
          setQuestionsList((current) => [
            ...current,
            { ...question, selected: false },
          ])
        }
      />
    </div>
  )
}

export default ChecklistSetDetailsPage
