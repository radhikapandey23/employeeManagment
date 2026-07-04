// import React, { Component } from 'react'

// export default class App extends Component {
//   constructor() {
//     super();
//     this.state = {
//       Employee: [
//         { id: 1, name: "radhika", age: 21, city: "indore", salary: 20000 },
//         { id: 2, name: "Anamika", age: 89, city: "indore", salary: 20000 },
//         { id: 3, name: "vishu", age: 22, city: "indore", salary: 30000 },
//         { id: 4, name: "shivani", age: 23, city: "indore", salary: 30000 },

//       ]
//     }
//   }
//   add = () => {
//     var ob = {
//       id: this.idbox.value,
//       name: this.namebox.value,
//       age: this.agebox.value,
//       city: this.citybox.value,
//       salary: this.salarybox.value
//     }
//     this.setState({ Employee: [...this.state.Employee, ob] })
//   }
//   render() {
//     return (
//       <div>
//         <h1>Employee Management System</h1>
//         <input ref={c => this.idbox = c} placeholder='enter Id'></input>
//         <input ref={c => this.namebox = c} placeholder='enter name'></input>
//         <input ref={c => this.agebox = c} placeholder='enter age'></input>
//         <input ref={c => this.citybox = c} placeholder='enter city'></input>
//         <input ref={c => this.salarybox = c} placeholder='enter salary'></input>
//         <button onClick={this.add}>Submit</button>

//         <table>
//           <tr>
//             <th>Serial No</th>
//             <th>ID</th>
//             <th>NAME</th>
//             <th>AGE</th>
//             <th>CITY</th>
//             <th>SALARY</th>
//           </tr>
//           {this.state.Employee.map((item, index) => {
//             return (
//               <tr>
//                 <td>{index + 1}</td>
//                 <td>{item.id}</td>
//                 <td>{item.name}</td>
//                 <td>{item.age}</td>
//                 <td>{item.city}</td>
//                 <td>{item.salary}</td>

//               </tr>
//             )
//           })}

//         </table>
//       </div>
//     )
//   }
// }



// using function component

import React, { useRef, useState } from 'react'
import './App.css'

export default function App() {
  const [employee, setEmployee] = useState([
    { id: 1, name: "radhika", age: 21, city: "indore", salary: 90000 },
    { id: 2, name: "anamika", age: 20, city: "bhopal", salary: 23000 },
    { id: 3, name: "vaishali", age: 23, city: "harda", salary: 56000 },
    { id: 4, name: "shivani", age: 34, city: "khategaon", salary: 89000 },
    { id: 5, name: "harshita", age: 31, city: "dewas", salary: 15000 },
    { id: 6, name: "geetanjali", age: 19, city: "indore", salary: 45000 }
  ])
  const [editIndex, setEditIndex] = useState(-1)

  const id = useRef()
  const name = useRef()
  const age = useRef()
  const city = useRef()
  const salary = useRef()

  const add = () => {
    let obj = {
      id: id.current.value,
      name: name.current.value,
      age: age.current.value,
      city: city.current.value,
      salary: salary.current.value

    }
    if (editIndex === -1) {
      setEmployee([...employee, obj])
    } else {
      let copy = [...employee]
      copy[editIndex] = obj
      setEmployee(copy)
      setEditIndex(-1)
    }
  }

  const delet = (current) => {
    const em = employee.filter(item => item.id !== current)
    setEmployee(em)

  }
  const edit = (index) => {
    const em = employee[index]
    id.current.value = em.id
    name.current.value = em.name
    age.current.value = em.age
    city.current.value = em.city
    salary.current.value = em.salary

    setEditIndex(index)
  }
  return (
    <div className='container'>
      <h1>Employee Management system</h1>
      <div className='input-container'>
        <h2 style={{ color: "black", textAlign: 'center' }}>Add New Employee</h2>
        <input ref={id} placeholder='enter id'></input>
        <input ref={name} placeholder='enter name'></input>
        <input ref={age} placeholder='enter age'></input>
        <input ref={city} placeholder='enter city'></input>
        <input ref={salary} placeholder='enter salary'></input>
        <button onClick={add}>Submit</button>
      </div>

      <table>
        <tr>
          <th>Serial No</th>
          <th>ID</th>
          <th>NAME</th>
          <th>AGE</th>
          <th>CITY</th>
          <th>SALARY</th>
          <th>OPERATION</th>
        </tr>
        {employee.map((item, index) => {
          return (
            <tr>
              <td>{index + 1}</td>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.city}</td>
              <td>{item.salary}</td>
              <td>
                <button className='btn-edit' onClick={() => edit(index)}>Edit</button>
                <button onClick={() => delet(item.id)}>DELETE</button>
              </td>

            </tr>
          )
        })}

      </table>
    </div>
  )
}