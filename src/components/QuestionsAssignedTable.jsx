import { useState } from 'react'

const QuestionsAssignedTable = ({ questions = [], onQuestionsChange }) => {
  const [selectedById, setSelectedById] = useState({})
  const sortedQuestions = questions
    .map((question) => ({
      ...question,
      selected: selectedById[question.id] ?? question.selected,
    }))
    .sort((a, b) => {
      if (a.selected !== b.selected) {
        return a.selected ? -1 : 1
      }

      return Number(a.id) - Number(b.id)
    })

  const handleCheckboxChange = (questionId, isChecked) => {
    setSelectedById((current) => ({
      ...current,
      [questionId]: isChecked,
    }))

    const updatedQuestions = sortedQuestions
      .map((question) =>
        question.id === questionId
          ? { ...question, selected: isChecked }
          : question
      )
      .sort((a, b) => {
        if (a.selected !== b.selected) {
          return a.selected ? -1 : 1
        }

        return Number(a.id) - Number(b.id)
      })

    onQuestionsChange(updatedQuestions)
  }

  return (
    <table className="w-full table-fixed">
      <colgroup>
        <col style={{ width: '15%' }} />
        <col style={{ width: '5%' }} />
        <col style={{ width: '80%' }} />
      </colgroup>
      <thead className="text-md bg-opacity-5 text-brand-dark-blue">
        <tr className="border-b border-gray-300 text-center">
          <th className="p-2">Included</th>
          <th className="p-2">ID</th>
          <th className="p-2">Question</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200 text-sm text-brand-dark-blue">
        {questions.length === 0 ? (
          <tr>
            <td className="p-2 text-center" colSpan={2}>
              No questions found.
            </td>
          </tr>
        ) : (
          sortedQuestions.map((question) => (
            <tr className="h-12 text-center hover:bg-gray-50" key={question.id}>
              <td className="p-2">
                <input
                  type="checkbox"
                  aria-label={`Include question: ${question.text}`}
                  className="h-5 w-5 accent-brand-primary"
                  checked={question.selected}
                  onChange={(event) =>
                    handleCheckboxChange(question.id, event.target.checked)
                  }
                />
              </td>
              <td className="p-2 text-left">{question.id}</td>
              <td className="p-2 text-left">{question.text}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}

export default QuestionsAssignedTable
