import React from 'react'

const Profileinfo = ({user}: {user: {id: string, name: string, email: string}}) => {
  return (
    <div>
        <p>{user.name}</p>
        <p>{user.email}</p>
        <p>{user.id}</p>
    </div>
  )
}

export default Profileinfo