import './App.css'
import Form from './components/form/form'
import Main from './components/main/main'
import { useState } from 'react'

function App() {
  const [items, itemsChange] = useState([
    {
      id:1,
      name: "Барт",
      age:10,
      url:"https://uprostim.com/wp-content/uploads/2021/03/image037-54.jpg"
    },
    {
      id:2,
      name: "Барт",
      age:2,
      url:"https://uprostim.com/wp-content/uploads/2021/03/image037-54.jpg"
    },
    {
      id:3,
      name: "Барт",
      age:4,
      url:"https://uprostim.com/wp-content/uploads/2021/03/image037-54.jpg"
    },
    {
      id:4,
      name: "Барт",
      age:8,
      url:"https://uprostim.com/wp-content/uploads/2021/03/image037-54.jpg"
    },
    {
      id:5,
      name: "Барт",
      age:1,
      url:"https://uprostim.com/wp-content/uploads/2021/03/image037-54.jpg"
    },
    {
      id:6,
      name: "Барт",
      age:10,
      url:"https://uprostim.com/wp-content/uploads/2021/03/image037-54.jpg"
    }
  ])

  const addItem = (name, age, url) => {
    itemsChange(prev => {
			let id  
			if(prev.length) id = prev[prev.length-1].id + 1
			else id = 1 
			return [...prev, { id, name, age, url}]
		})
  }

  const sortByAge = () => {
    itemsChange([...items].sort((a,b)=> b.age - a.age))
  }

  const sortByName = () => {
    itemsChange([...items].sort((a,b)=> a.name.localeCompare(b.name)))
  }

  const deleteLowerThenAgeN = (n) => {
    itemsChange([...items].filter(el=> el.age >= n))
  }

  const deleteUpperThenAgeN = (n) => {
    itemsChange([...items].filter(el=> el.age <= n))
  }

  const random = () => {
    itemsChange([...items].sort(()=> Math.floor(Math.random()*3) - Math.floor(Math.random()*3)))
  }

  return (
    <>
      <div className="container">
        <Form 
          addItem={addItem}
        />
        <Main 
          sortByAge={sortByAge}
          sortByName={sortByName}
          deleteLowerThenAgeN={deleteLowerThenAgeN}
          deleteUpperThenAgeN={deleteUpperThenAgeN}
          random={random}
          items={items}
        />
      </div>
    </>
  )
}

export default App
