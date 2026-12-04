import MaintenanceCFCard from '../components/MaintenanceCFCard'

const MaintenanceCFCards = () => {
  //   const { data: areas } = useGetAreas()
  return (
    <div>
      <h1 className="my-2 text-xl font-semibold">C & F</h1>
      <div className="grid grid-cols-5 gap-6">
        <MaintenanceCFCard
          key={'cf'}
          filterKey={'checklists'}
          mainText={'C&F'}
          statusText={'Checklist History'}
        />
        <MaintenanceCFCard
          key={'defects'}
          filterKey={'defects'}
          mainText={'Defects'}
          statusText={'Defects History'}
        />
      </div>
    </div>
  )
}

export default MaintenanceCFCards
