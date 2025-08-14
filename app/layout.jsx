import React from 'react'
import '@/styles/globals.css'
import Header from '@/components/ingredients/Header'

export const metadata = {
    metadataBase: new URL(process.env.SITE_URL)
}

const layout = ({children}) => {
  return (
        <React.Fragment>
           
            <html>
                <body>
                    {children}
                </body>
            </html>
        </React.Fragment>
  )
}

export default layout