import React from 'react'
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
import NavigationSection from '../layout/NavigationSection'
import Home from '../components/Home'
import AddEmployee from '../components/CRUD/AddEmployee'
import Error404 from '../components/Error404'
import EditEmployee from '../components/CRUD/EditEmployee'

const Routing = () => {
    return (
        <Router>
            <NavigationSection />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/addEmployee' element={<AddEmployee />} />
                <Route path='/editEmployee/:empID' element={<EditEmployee />} />

                <Route path='*' element={<Error404 />} />
            </Routes>
        </Router>
    )
}

export default Routing