import './form.css'
import Input from '../input/input'
import Button from '../button/button'
import Header from '../header/header'
import { useState } from 'react'

function Form({addItem}) {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [url, setURL] = useState("")
  return (
    <>
      <div className="form">
        <Header 
            text={"Добавить персонажа"}
        />
        <Input 
            placeholder={"имя..."}
            type={"text"}
            inputText={name}
            setInputText={setName}
        />
        <Input 
            placeholder={"возраст..."}
            type={"number"}
            inputText={age}
            setInputText={setAge}
        />
        <Input 
            placeholder={"ссылка..."}
            type={"text"}
            inputText={url}
            setInputText={setURL}
        />
        
        <Button 
            name={"Добавить"}
            color={"yellow"}
            onClick={()=>{addItem(name, age, url)}}
        />
      </div>
    </>
  )
}

export default Form
