"use client";
import React, { useEffect } from 'react'

const Error = (
    {error,reset}:
{
    error: Error & {digest? : string}
    reset:() => void
}
) => {

    useEffect(() => {
        console.error(error);
    }, [error]);


    return (
        <div>
            <h2>Something went Wrong</h2>
            <button onClick={
                () => reset()
            }>
                try Again
            </button>


        </div>
    )
}
export default Error
