import React, { useEffect, useState } from 'react'
import { User } from '../types/user'
import { getUser } from '../services/userService'

function UserList() {
    const [users,setUsers]=useState<User[]>([])
    const [loading,setloading]=useState<boolean>(true)
    const [error,setError]=useState<String>("")

    useEffect(()=>{
        const fetchusers=async()=>{
            try {
                const data=await getUser()
                console.log(data);
                setUsers(data)
            } catch (error) {
                setError("Faild To ferch users")
            }finally{
                setloading(false)
            }
        }

        fetchusers()
    },[])
    if(error){
        return <h2>{error}</h2>
    }
    if(loading){
        return <h2>Loding Usrs...</h2>
    }

    //  json(array and object ) => when fecth now object => arrayObject=>array object 
  return (
    <div>
        <h1>User List...</h1>
        {
            users.map((items)=>{
                return(
                    <div>
                        <h3>{items.name}</h3>
                        <h3>{items.email}</h3>
                        <h3>{items.phone}</h3>
                        <h3>{items.website}</h3>
                    </div>
                )
            })
        }
    </div>
  )
}

export default UserList