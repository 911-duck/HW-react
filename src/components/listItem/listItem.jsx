import './listItem.css'

function ListItem({name, age, url, id}) {
  return (
    <>
    <div className='listItem' id={id}>
        <div className="img" style={{backgroundImage: `url("${url}")`}}></div>
        <span>{name}, {age}</span>
    </div>
    </>
  )
}

export default ListItem
