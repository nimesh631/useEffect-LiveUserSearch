// When adding event listeners, you must clean up to avoid memory leaks.
import React, { useEffect, useState } from 'react'

function CleanEffect() {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(()=> {
        const handleResize = () => setWidth(window.innerWidth);

        window.addEventListener("resize", handleResize);
        console.log("Event listener added");

        //cleanup before component unmount

        return () => {
            window.removeEventListener("resize",handleResize);
            console.log("Event listener removed");
        }
    },[]) // only on mount/unmount

 return <h1>Window width: {width}px</h1>;
}

export default CleanEffect