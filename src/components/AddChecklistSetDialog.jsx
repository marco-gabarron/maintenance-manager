import './AddTaskDialog.css'

import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { useForm } from 'react-hook-form'
import { CSSTransition } from 'react-transition-group'
import { toast } from 'sonner'

import { useAddChecklistSet } from '@/hooks/data/use-add-checklistset'

import { LoaderIcon } from '../assets/icons'
import Button from './Button'
import Input from './Input'

const AddChecklistSetDialog = ({ isOpen, handleClose }) => {
  const { mutate: addChecklistSet } = useAddChecklistSet()

  const {
    register,
    formState: { errors, isSubmitting: isLoading },
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      name: '',
    },
  })

  const nodeRef = useRef()

  const handleSaveClick = async (data) => {
    addChecklistSet(data, {
      onSuccess: () => {
        handleClose()
        reset({
          name: '',
        })
        toast.success('Checklist set added successfully!')
      },
      onError: () => {
        toast.error(
          'Something went wrong while adding checklist set. Please try again!'
        )
      },
    })
  }

  const handleCancelClick = () => {
    reset({
      name: '',
    })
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
            <div className="w-2/12 rounded-xl bg-white p-5 text-center shadow shadow-black">
              <h2 className="text-xl font-semibold text-brand-dark-blue">
                Add New Checklist Set
              </h2>
              <form onSubmit={handleSubmit(handleSaveClick)}>
                <div className="space-3 grid grid-cols-1 flex-col gap-3 pt-5">
                  <Input
                    id="name"
                    label="Checklist Name"
                    placeholder="Checklist Name"
                    errorMessage={errors?.name?.message}
                    {...register('name', {
                      required: 'Checklist Name is required',
                      validate: (value) => {
                        if (!value.trim()) {
                          return 'Checklist Name cannot be empty'
                        }
                        return true
                      },
                    })}
                    disabled={isLoading}
                  />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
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

export default AddChecklistSetDialog
