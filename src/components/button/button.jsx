import './button.css'

function Button({name, color, onClick}) {
  return (
    <>
      <button className="button" style={{backgroundColor:color}} onClick={onClick}>{name}</button>
    </>
  )
}

export default Button
