import {  getEvents } from "../services/service.js";
// import { loginAdmin } from "../services/requireAdminAuth.service.js";

export async function getEventsController(req, res) {
  const complaint = await getEvents();
  res.json(complaint);
}

// export async function createComplaintController(req, res) {
//   try {
//     const { category, message } = req.body;
//     if (!category || !message) return res.status(400).json({ error: "Text is required" });

//     const complaint = await createComplaint(category, message);

//     res.status(201).json({ message: "The complaint was successfully received", complaint: complaint });
//   } catch (err) {
//     res.status(500).json({
//       error: "Internal Server Error"
//     });
//   }
// }

// export async function createtoken(req, res) {
//   try {
//     const { password } = req.body;
//     if (!password) return res.status(400).json({ error: "Password not sent" });

//     const token = await loginAdmin(password)
//     console.log(token);
    
//     if (!token) {
//       return res.status(400).json({ error: "The password is incorrect." });
//     }
//     res.status(201).json({ message: "You have successfully connected.",
//       token: token
    
//      });
//   } catch (err) {
//     res.status(500).json({
//       error: err.message
//     });
//   }
// }

