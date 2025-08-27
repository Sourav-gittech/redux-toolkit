import React from 'react'
import EmployeeForm from './EmployeeForm'
import { useParams } from 'react-router-dom'

const EditEmployee = () => {
    const { empID } = useParams();

    return (
        <div>
            <EmployeeForm type='Edit' empId={empID} />
        </div>
    )
}

export default EditEmployee