import './main.css'
import List from '../list/list'
import Action from '../doings/action'

function Main({items, sortByAge, sortByName, deleteLowerThenAgeN, deleteUpperThenAgeN, random}) {
  return (
    <>
      <div className="main">
        <List 
          items={items}
        />
        <Action 
          sortByAge={sortByAge}
          sortByName={sortByName}
          deleteLowerThenAgeN={deleteLowerThenAgeN}
          deleteUpperThenAgeN={deleteUpperThenAgeN}
          random={random}
        />
      </div>
    </>
  )
}

export default Main
