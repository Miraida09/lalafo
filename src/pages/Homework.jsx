import React, { useState, useEffect } from 'react'

const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/advertisement"

function Homework() {
    const [list, setList] = useState([])

    async function getProducts() {
        try {
            const res = await fetch(API)
            const data = await res.json()
            console.log(data);
            setList(data)


        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        getProducts()
    }, [])

    return (
        <div>
            Homework

            {
                list.map((item) => (
                    <div key={item.id}>
                        <h3>{item.title}</h3>
                        <h3>{item.price}</h3>
                        <h3>{item.category}</h3>
                        <h3>{item.discription}</h3>
                        <img className='miraida-1' src={item.imageUrl} alt="" />
                    </div>
                ))
            }
        </div>
    )
}

export default Homework