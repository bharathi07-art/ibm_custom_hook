import { useState, useEffect } from "react";

const UseFetch = (url) => {
    const[data, setData]=useState();
    useEffect(() => {
        fetch(url).then((res)=>res.json()) // Converts the response from the server to JSON
        .then((data) =>setData(data)) 
    }, [])
    return [data]
}

export default UseFetch
