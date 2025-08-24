import React, { useEffect, useState } from 'react'

function UpdateDocument() {
    const [count,setCount] = useState(0);

    useEffect(()=>{
        document.title = `Count: ${count}`;
        console.log("Effect ran - document title updated");
    },[count]); // runs whenever count changes

  return (
    <div>
        <p>Count: {count}</p>
        <button onClick={()=>setCount(count + 1)}>
            increment
        </button>
    </div>
  )
}

export default UpdateDocument