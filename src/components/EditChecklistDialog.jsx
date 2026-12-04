import './AddTaskDialog.css'

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useForm } from 'react-hook-form'
import { CSSTransition } from 'react-transition-group'
import { toast } from 'sonner'

import { useUpdateChecklist } from '@/hooks/data/use-update-checklist'

import { LoaderIcon } from '../assets/icons'
import Button from './Button'
import CorrectiveActionsTextArea from './CorrectiveActionsTextArea'
import OpenClosedSelect from './OpenClosedSelect'

const EditChecklistDialog = ({
  isOpen,
  handleClose,
  model,
  open,
  corrective_action,
  checklistId,
}) => {
  const { mutate: updateChecklist } = useUpdateChecklist(checklistId)

  const {
    register,
    formState: { errors, isSubmitting: isLoading },
    handleSubmit,
    reset,
  } = useForm()

  const nodeRef = useRef()

  useEffect(() => {
    if (!isOpen) return

    reset({
      open,
      corrective_action: corrective_action ?? '',
    })
  }, [isOpen, open, corrective_action, reset])

  const handleSaveClick = async (data) => {
    updateChecklist(data, {
      onSuccess: () => {
        handleClose()
        toast.success('Checklist updated successfully!')
      },
      onError: () => {
        toast.error(
          'Something went wrong while editing checklist. Please try again!'
        )
      },
    })
  }

  const handleCancelClick = () => {
    handleClose()
  }

  return (
    <CSSTransition
      nodeRef={nodeRef}
      in={isOpen}
      timeout={500}
      classNames="add-task-dialog"
      unmountOnExit
    >
      <div>
        {createPortal(
          <div
            ref={nodeRef}
            className="fixed bottom-0 left-0 top-0 flex h-screen w-screen items-center justify-center backdrop-blur"
          >
            <div className="w-4/12 rounded-xl bg-white p-5 text-center shadow">
              <h2 className="text-xl font-semibold text-brand-dark-blue">
                Edit Checklist for {model}
              </h2>
              <form onSubmit={handleSubmit(handleSaveClick)}>
                <div className="space-3 grid grid-cols-1 flex-col gap-3 pt-5">
                  <OpenClosedSelect
                    disabled={isLoading}
                    {...register('open', { required: true })}
                  />

                  <CorrectiveActionsTextArea
                    id="corrective_action"
                    label="Corrective Actions Taken:"
                    placeholder="Corrective Actions"
                    errorMessage={errors?.corrective_action?.message}
                    // ref={descriptionRef}
                    disabled={isLoading}
                    {...register('corrective_action', {
                      required: 'Corrective Action is required',
                      validate: (value) => {
                        if (!value.trim()) {
                          return 'Corrective Action cannot be empty'
                        }
                        return true
                      },
                    })}
                  />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <Button
                    size="large"
                    className="w-full"
                    color="secondary"
                    onClick={handleCancelClick}
                    type="button"
                  >
                    Cancel
                  </Button>

                  <Button
                    size="large"
                    className="w-full"
                    disabled={isLoading}
                    type="submit"
                  >
                    {isLoading && <LoaderIcon className="animate-spin" />}
                    Save
                  </Button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
      </div>
    </CSSTransition>
  )
}

export default EditChecklistDialog
