import { InstagramPost } from "@aduptive/instagram-scraper"
import Database from "./Client.js"

export default {
    async AddUser(ig_username: string) {
        if (!ig_username) return null

        await Database.set(`${ig_username}`, {})

        return true
    },
    async RemoveUser(ig_username: string) {
        if (!ig_username) return null

        await Database.delete(`${ig_username}`)

        return true
    },
    async GetUserLatestPost(ig_username: string) {
        if (!ig_username) return null

        const data: InstagramPost | null = await Database.get(`${ig_username}.latestPost`)

        return data
    },
    async SetUserLatestPost(ig_username: string, post: InstagramPost) {
        if (!ig_username || !post) return null

        await Database.set(`${ig_username}.latestPost`, post)

        return true
    },
    async DeleteUserLatestPost(ig_username: string) {
        if (!ig_username) return null

        await Database.set(`${ig_username}.latestPost`, {})

        return true
    }
}