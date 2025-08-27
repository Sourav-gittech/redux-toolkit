import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useForm } from 'react-hook-form';
import { addEmployee, fetchSpecificEmployee } from '../../redux/slice/employeeSlice';
import { useNavigate } from 'react-router-dom';
import generateAlert from '../../util/sweetAlert';

const EmployeeForm = (props) => {

  const form = useForm(),
    { register, handleSubmit, formState, reset } = form,
    { errors } = formState,
    [specificDetails, setSpecificDetails] = useState({}),
    navigate = useNavigate();

  const { type, empId } = props;

  const dispatch = useDispatch(),
    { isLoading, getData, error } = useSelector((state) => state.storeEmployee);

  // console.log(Array.isArray(getData));
  // console.log('Data ',getData);

  const getSpecificEmployee = () => {
    dispatch(fetchSpecificEmployee(empId))
      .then(res => {
        // console.log('Response ',res);
        
        const defaultDetails = {
          fname: res.payload.fname,
          lname: res.payload.lname,
          email: res.payload.email,
          phNo: res.payload.contactNo,
          age: res.payload.age,
          address: res.payload.address,
          role: res.payload.role
        }
        // console.log('Default data ',defaultDetails);
        
        setSpecificDetails({ ...defaultDetails });
        reset({ ...defaultDetails });
      }).catch(err => console.log('Error occured ', err));
  }

  const submitData = (data) => {
    const employeeObj = {
      fname: data.fname,
      lname: data.lname,
      email: data.email,
      contactNo: data.phNo,
      age: data.age,
      address: data.address,
      role: data.role
    }
    dispatch(addEmployee(employeeObj))
      .then(res => {
        navigate('/');
        generateAlert('Success', 'Employee added successfully', 'success')
      }).catch(err => console.log('Error occured ', err));
  }

  useEffect(() => {
    type === 'add' ? null : getSpecificEmployee();
  }, []);

  return (
    <Container>
      <h4 className="text-center my-3">{type === 'add' ? 'Add' : 'Update'} Employee Details</h4>
      <Form className='border-2 p-4 w-2xl mx-auto rounded-lg' onSubmit={handleSubmit(submitData)}>

        <Row className="mb-2">
          <Form.Group as={Col} controlId="formGridFname">
            <Form.Label>First Name</Form.Label>
            <Form.Control type="text" {...register('fname', {
              required: {
                value: true,
                message: 'Required*'
              }
            })} placeholder="Enter first name" />
            <p className="text-red-700 text-xs mt-1">{errors.fname?.message}</p>
          </Form.Group>

          <Form.Group as={Col} controlId="formGridLname">
            <Form.Label>Last Name</Form.Label>
            <Form.Control type="text" {...register('lname', {
              required: {
                value: true,
                message: 'Required*'
              }
            })} placeholder="Enter last name" />
            <p className="text-red-700 text-xs mt-1">{errors.lname?.message}</p>
          </Form.Group>
        </Row>

        <Row className="mb-2">
          <Form.Group as={Col} controlId="formGridEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control type="email" {...register('email', {
              required: {
                value: true,
                message: 'Required*'
              },
              pattern: {
                value: /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-zA-Z.]{2,}$/,
                message: 'Invalid email'
              }
            })} placeholder="Enter email ID" />
            <p className="text-red-700 text-xs mt-1">{errors.email?.message}</p>
          </Form.Group>

          <Form.Group as={Col} controlId="formGridContact">
            <Form.Label>Contact Number</Form.Label>
            <Form.Control type="number" {...register('phNo', {
              required: {
                value: true,
                message: 'Required*'
              },
              pattern: {
                value: /^[6-9][0-9]{9}$/,
                message: 'Invalid number'
              }
            })} placeholder="Enter age" />
            <p className="text-red-700 text-xs mt-1">{errors.phNo?.message}</p>
          </Form.Group>
        </Row>

        <Row className="mb-2">
          <Form.Group as={Col} controlId="formGridAge">
            <Form.Label>Age</Form.Label>
            <Form.Control type="number" {...register('age', {
              required: {
                value: true,
                message: 'Required*'
              },
              minLength: {
                value: 2,
                message: 'Invalid age'
              },
              maxLength: {
                value: 3,
                message: 'Invalid age'
              }
            })} placeholder="Enter age" />
            <p className="text-red-700 text-xs mt-1">{errors.age?.message}</p>
          </Form.Group>

          <Form.Group as={Col} controlId="formGridRole">
            <Form.Label>Job Role</Form.Label>
            <Form.Control type="text" {...register('role', {
              required: {
                value: true,
                message: 'Required*'
              }
            })} placeholder="Enter role" />
            <p className="text-red-700 text-xs mt-1">{errors.role?.message}</p>
          </Form.Group>
        </Row>

        <Form.Group className="mb-3" controlId="formBasicCity">
          <Form.Label>Address</Form.Label>
          <Form.Control type="text" {...register('address', {
            required: {
              value: true,
              message: 'Required*'
            }
          })} placeholder="Enter address" />
          <p className="text-red-700 text-xs mt-1">{errors.address?.message}</p>
        </Form.Group>

        <div className="text-center">
          <Button variant={type === 'add' ? 'success' : 'primary'} type="submit">{type === 'add' ? 'Add' : 'Update'} Employee</Button>
        </div>
      </Form>
    </Container>
  )
}

export default EmployeeForm