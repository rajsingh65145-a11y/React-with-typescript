import { useState } from "react"





export function Counter(){
    const [count, setcount] = useState<number>(0)
    return (
        <div>
            <p>Cups Ordered:{count}</p>
            <button onClick={() => setcount(count + 1)}>Order one more</button>
        </div>
    )
}