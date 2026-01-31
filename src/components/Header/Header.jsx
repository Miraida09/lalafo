import React from "react"
import { Link } from "react-router-dom"

function header() {
    return (
        <div>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/service">Service</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/list">List</Link>
            <Link to="/homework">Homework</Link>





            Header
        </div>
    )
}

export default header
