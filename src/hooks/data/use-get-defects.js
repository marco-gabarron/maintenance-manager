import { useQuery } from '@tanstack/react-query'

import { defectsQueryKeys } from '../../keys/queries'
import { api } from '../../lib/axios'

export const useGetDefects = () => {
  return useQuery({
    queryKey: defectsQueryKeys.getDefects(),
    queryFn: async () => {
      const { data: defects } = await api.get(`/maintenance/defects`)
      return defects
    },
  })
}
