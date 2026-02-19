import { readAllFile } from "../db/connect.js";

const path = './db/data.json'

export async function getEvents() {
    const complaint = await readAllFile(path)
    return complaint
}

// export async function createComplaint(category, message) {

//     const complaint = {
//         category: category,
//         message: message,
//         createdAt: new Date().toISOString()
//     }
//     const data = await readComplaintFile(path)
//     data.push(complaint)
//     writeComplaintFile(path,data)
//     return complaint
// }

