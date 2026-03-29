import './list.css'
import ListItem from '../listItem/listItem'

function List({items}) {
  return (
    <>
    <div className='list'>
        {items.map(el=>(
            <ListItem 
                id={el.id}
                name={el.name}
                age={el.age}
                url={el.url}
            />
        ))}
    </div>
    </>
  )
}

export default List
