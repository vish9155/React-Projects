import { useContext, useEffect, useState } from "react"
import { Colordata } from "./ColorContext"

export default function Colors() {

    let Colors = useContext(Colordata)
    let [time, settime] = useState(null)

    useEffect(() => {
        setInterval(() => {
            settime(new Date().toLocaleTimeString())
        }, 1000);
    })


    return (
        <>
            <div className="clock" style={{ background: Colors }}>
                   <h1>{time}</h1>
            </div>
        </>
    )

}