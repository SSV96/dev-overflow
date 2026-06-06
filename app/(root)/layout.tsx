import React from 'react'

const Layout = ({children}:{children:React.ReactNode}) => {
    return (
        <div>
          <p>Nav bar from root</p>
            {children}

           <p>Footer from root</p>
        </div>

    )
}

export default Layout
