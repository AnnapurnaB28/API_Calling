import React, { useState, useEffect } from 'react';

const Api = () => {

    const [data, setData] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((result) => result.json())
            .then((data) => {
                console.log(data);
                setData(data.products);
            });
    }, []);

    return (
        <>
            <table >
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Price</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        data.map((val) => (
                            <tr key={val.id}>
                                <td>{val.id}</td>
                                <td>{val.title}</td>
                                <td>{val.description}</td>
                                <td>{val.category}</td>
                                <td>{val.price}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    );
};

export default Api;