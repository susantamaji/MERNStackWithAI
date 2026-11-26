import axios from "axios"
import type { User } from "../types/user"

const API_URL="https://jsonplaceholder.typicode.com/users"

// const []

export const getUser=async():Promise<User[]> =>{
    const responce=await axios.get<User[]>(API_URL)
    return responce.data
}
