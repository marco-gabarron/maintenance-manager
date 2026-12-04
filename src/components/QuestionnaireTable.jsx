const QuestionnaireTable = ({ questionnaire = [] }) => {
  return (
    <table className="w-full table-fixed">
      <colgroup>
        <col style={{ width: '85%' }} />
        <col style={{ width: '15%' }} />
      </colgroup>
      <thead className="text-md bg-opacity-5 text-brand-dark-blue">
        <tr className="border-b border-gray-300 text-center">
          <th className="p-2 text-left">Question</th>
          <th className="p-2">Answer</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200 text-sm text-brand-dark-blue">
        {questionnaire === 0 ? (
          <tr>
            <td className="p-2 text-center" colSpan={2}>
              No questions found.
            </td>
          </tr>
        ) : (
          questionnaire.map((question) => (
            <tr className="h-12 text-center hover:bg-gray-50" key={question.id}>
              <td className="p-2 text-left">{question.text}</td>
              <td
                className={
                  question.value
                    ? 'p-2 font-bold text-green-500'
                    : 'p-2 font-bold text-red-500'
                }
              >
                {question.value ? 'Yes' : 'No'}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}

export default QuestionnaireTable
