import './action.css'
import Header from '../header/header'
import Button from '../button/button'
import Input from '../input/input'
import { useState } from 'react'

function Action({sortByAge, sortByName, deleteLowerThenAgeN, deleteUpperThenAgeN, random}) {
  const [n,setN] = useState("")

  return (
    <>
    <div className='action'>
      <Header 
        text={"Действия"}
      />
      <Button 
          onClick={()=>{sortByAge()}}
          name={"сортировать по возрасту"}
          color={"blue"}
        />
      <Button 
        name={"сортировать по именам"}
        color={"blue"}
        onClick={()=>sortByName()}
      />
      <Button 
        name={"удалить всех старше n"}
        color={"blue"}
        onClick={()=>{deleteUpperThenAgeN(n)}}
      />
      <Button 
        name={"удалить всех младше n"}
        color={"blue"}
        onClick={()=>{deleteLowerThenAgeN(n)}}
      />
      <Button 
        name={"перемешать"}
        color={"blue"}
        onClick={()=>{random()}}
      />
      <Input 
        placeholder={"введите n..."}
        type={"text"}
        inputText={n}
        setInputText={setN}
      />
    </div>
    </>
  )
}

export default Action
