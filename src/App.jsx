import React from 'react'
 import './App.css'
const instructors = [
{ id:1,name:'Fation ', surname:'Krasniqi',age:'26',bio:'Expert in React and Front end Development',city:'Prishtina'},
{ id:2,name:'Kebir ', surname:'Qesko',age:'26',bio:'Expert in React and Front end Development',city:'Prishtina'},
{ id:3,name:'Floranda ', surname:'Qenaj',age:'26',bio:'Expert in React and Front end Development',city:'Prishtina'},
{ id:4,name:'Edin ', surname:'Grazhda',age:'26',bio:'Expert in React and Front end Development',city:'Prishtina'},
{ id:5,name:'Arianit ', surname:'Tershnjaku',age:'26',bio:'Expert in React and Front end Development',city:'Prishtina'},
{ id:6,name:'Valart ', surname:'Krasniqi',age:'26',bio:'Expert in React and Front end Development',city:'Prishtina'},

]    




const App = () => {
  return (
    <div>
    <center>
    <h1>Meet our instructors</h1>
    <div>
    {instructors.map((instructor) => (
      <div key={instructor.id}>
      <h3>{instructor.name}{instructor.surname}</h3>
      <p><strong>Age:</strong>{instructor.age}</p>
      <p><strong>Bio:</strong>{instructor.bio}</p>
      <p>{instructor.city}</p>
      </div>
    ))}
    </div>
    </center>
    </div>
  )
}

export default App