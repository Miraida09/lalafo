import React, { useState, useEffect } from 'react'

const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/advertisement"

function List() {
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
            List
            <h2>{timer}</h2>
            <button className='poio' onClick={() => setTimer(timer + 1)}>Click</button>
            <div>
                {
                    user.map((item) => (
                        <div>
                            <h3>{item.bodi}</h3>
                            <p>{item.title}</p>
                            <img src={item} alt="" />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default List
