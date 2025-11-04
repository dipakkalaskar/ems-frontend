import React, {useEffect, useState} from 'react'
import { listEmployees } from '../services/EmployeeService'

const ListEmployee = () => {
    // const dummyData = [
    //     {
    //         "id":1,
    //         "firstName":"Dipak",
    //         "lastName":"Kalaskar",
    //         "email":"dipak@gmail.com"
    //     },
    //     {
    //         "id":2,
    //         "firstName":"Machchu",
    //         "lastName":"Kalaskar",
    //         "email":"machchu@gmail.com"
    //     }
    // ]

    const [employees, setEmployees] = useState([]);

    useEffect(() => {
      listEmployees()
        .then((response) => {
          setEmployees(response.data);
        })
        .catch((error) => {
          console.error(error);
        });
    }, []);
    



  return (
    <div className='container'>
      <h2 className='text-center'>List Of Employees</h2>
      <table className='table'>
        <thead>
        <tr>
            <th>Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
        </tr>
        </thead>
        <tbody>
            {
                employees.map(employee =>
                    <tr key={employee.id}>
                        <td>{employee.id}</td>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.email}</td>
                    </tr>
                )
            }
        </tbody>
      </table>
    </div>
  )
}

export default ListEmployee
