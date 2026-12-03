import { useContext } from "react"
import { Context } from "../Pages/MembersPage/MembersContext"

function useMembers(){

const context = useContext(Context)

if (!context) {
    throw new Error('Error')
}

return context

}

export default useMembers