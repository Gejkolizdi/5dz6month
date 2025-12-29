import { create } from "zustand"


export const useStore = create((set) => ({
    users: [],

    fetchUsers: async () => {
        const res = await fetch("https://fakestoreapi.com/users")
        const data = await res.json()
        set({users: data})
    },
}))