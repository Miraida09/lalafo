import React, { useState, useEffect } from 'react'

const API = "https://jsonplaceholder.typicode.com/users"

function Service() {
    const [timer, setTimer] = useState(2)
    const [user, setUser] = useState([])
    async function getPosts() {
        try {
            const res = await fetch(API)
            const data = await res.json()

            console.log(data);
            setUser(data);
        } catch (error) {
            console.log(error);
        }

    }


    useEffect(() => {
        getPosts()
    }, [timer])

    return (
        <div>
            Service
            <h2>{timer}</h2>
            <button className='poi' onClick={() => setTimer(timer + 1)}>Click</button>
            <div>
                {
                    user.map((item) => (
                        <div>
                            <h3>{item.name}</h3>
                            <p>{item.address.city}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Service
