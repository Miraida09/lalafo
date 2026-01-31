import React, { useState, useEffect } from 'react'

const API = "https://jsonplaceholder.typicode.com/posts"

function Profile() {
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
            <button className='poio' onClick={() => setTimer(timer + 1)}>Click</button>
            <div>
                {
                    user.map((item) => (
                        <div>
                            <h3>{item.bodi}</h3>
                            <p>{item.title}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Profile
