import React from 'react'
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Error404 = () => {
    return (
        <div className='text-center'>
            <h2 className="mt-4">Oops...</h2>
            <h6 className="my-3">Page not found</h6>
            <Button type='button' variant='success' as={Link} to='/'>Go to Home</Button>
        </div>
    )
}

export default Error404