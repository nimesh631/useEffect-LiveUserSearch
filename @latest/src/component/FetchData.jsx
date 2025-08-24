import React, { useEffect, useState } from 'react'

function FetchData() {
    const [users,setUsers] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
         fetch("https://jsonplaceholder.typicode.com/users")
         .then((res) => res.json())
         .then((data) => {
            setUsers(data);
            setLoading(false);
         })
         .catch((err) => console.error(err));
    },[]) //runs omce when mounted

    if(loading) return <p>Loading...</p>;
  return (
    <div>
        <h1>User List</h1>
        <ul>
            {users.map((user) => (
                <li key={user.id}>{user.name} - {user.email}</li>
            ))}
        </ul>
    </div>

  )
}

export default FetchData