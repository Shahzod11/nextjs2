import React from 'react'
import Link from 'next/link'

const Nav = () => {
  return (
    <>
        <nav>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contacts">Contacts</Link>
            <Link href="/store">Store</Link>
            <Link href="/login">Login</Link>
        </nav>
    </>
  )
}

export default Nav