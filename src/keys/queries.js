export const taskQueryKeys = {
  getAll: () => ['tasks'],
  getOne: (taskId) => ['task', taskId],
}

export const pitQueryKeys = {
  getPit: () => ['maintenance'],
}

export const machineQueryKeys = {
  getAllMachines: () => ['machines'],
  getOneMachine: (machineId) => ['machine', machineId],
  getFilteredMachines: (filterKey) => ['machinesFiltered', filterKey],
}

export const historyQueryKeys = {
  getHistories: () => ['histories'],
  getHistory: (historyId) => ['history', historyId],
}

export const areaQueryKeys = {
  getAreas: () => ['areas'],
  getOneArea: (areaId) => ['area', areaId],
}

export const fileQueryKeys = {
  getFile: (fileName, originalSource) => ['file', fileName, originalSource],
}

export const checklistQueryKeys = {
  getChecklists: () => ['checklists'],
  getChecklist: (checklistId) => ['checklist', checklistId],
}

export const defectsQueryKeys = {
  getDefects: () => ['defects'],
}

export const checklistSetQueryKeys = {
  getAllChecklistSets: () => ['checklistSets'],
  getChecklistSetDetails: (checklistSetId) => ['checklistSet', checklistSetId],
}

export const checklistSetQuestionsQueryKeys = {
  getAllChecklistSetQuestions: (checklistSetId) => [
    'checklistSetQuestions',
    checklistSetId,
  ],
}
