import React, { useEffect, useState } from 'react'
import { Button, Container, Modal, Table } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { deleteEmployee, fetchAllEmployee, fetchSpecificEmployee } from '../redux/slice/employeeSlice'
import generateAlert from '../util/sweetAlert'

const Home = () => {
    const [show, setShow] = useState(false),
        [employeeDetails, setEmployeeDetails] = useState({}),
        handleClose = () => setShow(false);

    const { isLoading, getData, error } = useSelector((state) => state.storeEmployee);

    const dispatch = useDispatch();

    const handleShow = (id) => {
        dispatch(fetchSpecificEmployee(id))
            .then(res => setEmployeeDetails({ ...res.payload }))
            .catch(err => console.log('Error occured ', err));
        setShow(true);
    }

    const handleDelete = (id) => {
        let res = confirm('Are you sure to delete ?');
        if (res) {
            dispatch(deleteEmployee(id))
                .then(res => {
                    generateAlert('Success', 'Employee details deleted successfully', 'success')
                    dispatch(fetchAllEmployee())
                })
                .catch(err => console.log(err));
        }
    }

    useEffect(() => {
        dispatch(fetchAllEmployee())
            .then(res => console.log('Data Found'))
            .catch(err => console.log(err));
    }, [dispatch]);

    console.log(getData, Array.isArray(getData));


    return (
        <div>
            <Container className='text-center'>
                <h3 className="my-3">Office Management System</h3>

                {isLoading && <h4>Loading...</h4>}

                {error && <h5>{error}</h5>}

                <Button variant='success' as={Link} to='/addEmployee'>Add Employee</Button>

                <Table striped bordered hover className='align-middle my-3'>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email ID</th>
                            <th>Address</th>
                            <th>Role</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {getData && getData?.map((data, index) => (
                            <tr key={data.id}>
                                <td>{index + 1}.</td>
                                <td>{data.fname}</td>
                                <td>{data.lname}</td>
                                <td>{data.email}</td>
                                <td>{data.address}</td>
                                <td>{data.role}</td>
                                <td>
                                    <Button className='w-18' variant='primary' as={Link} to={`/editEmployee/${data.id}`}>Edit</Button>
                                    <Button className='w-18 m-2' variant='info' onClick={() => handleShow(data.id)}>View</Button>
                                    <Button className='w-18' variant='danger' onClick={() => handleDelete(data.id)}>Delete</Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Container>

            {/* view modal  */}
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Employee Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p className='text-small'>{employeeDetails.fname}</p>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Close</Button>
                </Modal.Footer>
            </Modal>
        </div>
    )
}

export default Home