import React, { useEffect, useState } from 'react'

function LiveUserSearch() {
    const [users, setUsers] = useState([]);
    const [loading,setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(()=>{
        const fetchUser = async () => {
            try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
             setUsers(data);
             setLoading(false);
        }catch(err){
            console.error("Error in fetching");
            setLoading(false);   
        }
    };
        fetchUser();
        
    },[])

    const filteredUsers = users.filter((user) => 
        user.name.toLowerCase().includes(search.toLowerCase())
);

if(loading) return <p>Loading users...</p>;

  return (
    <div className='p-6 max-w-lg mx-auto'>
        <h1 className='text-2xl font-bold'>Live User Search</h1>

        <input type="text"
        placeholder='Search user by name...'
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className='border-2 border-gray-600  p-1 rounded m-2 w-full '
        />
        
        <ul className= 'pl-6 space-y-2'>
            {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                    <li key={user.id} className='text-lg'>
                        {user.name}- <span>{user.email}</span>
                    </li>
                ))
            ):(
                <p className='text-red-500'>no users found.</p>
            )}
        </ul>
    </div>
  )
}

export default LiveUserSearch