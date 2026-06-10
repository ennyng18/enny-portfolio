/* data.js — in-memory seed store for the Neisha Thai sandbox.
   Mirrors the schema + seed data from the real Flask/MySQL app (app.py).
   No backend: everything lives here and mutates in memory for the session. */

window.DB = {
  // current session
  session: { role: null, name: null, userId: null },

  users: [
    { id: 1, name: "Admin (Manager)", email: "admin@neishathai.com", role: "manager" },
    { id: 2, name: "Bobby Tran", email: "bobby@neishathai.com", role: "employee" },
    { id: 3, name: "Maria Lopez", email: "maria@neishathai.com", role: "employee" },
    { id: 4, name: "Sam Okafor", email: "sam@neishathai.com", role: "employee" },
    { id: 5, name: "Jamie Rivera", email: "jamie@example.com", role: "customer" }
  ],

  // demo customer rewards
  rewards: { userId: 5, points: 250 },

  transactions: [
    { id: 1, amount: 48.50, points: 49, date: "2025-04-22" },
    { id: 2, amount: 31.00, points: 31, date: "2025-04-10" },
    { id: 3, amount: 92.75, points: 93, date: "2025-03-28" },
    { id: 4, amount: 77.00, points: 77, date: "2025-03-15" }
  ],

  redeemed: [
    { id: 1, title: "A Free Drink", cost: 50, date: "2025-04-01" }
  ],

  // inventory — exact seed from app.py
  inventory: [
    { id: 1, item: "Broccoli", quantity: 30, units: "OZ", supplier: "US Foods" },
    { id: 2, item: "Cilantro", quantity: 120, units: "EA", supplier: "C&S Wholesale Grocers" },
    { id: 3, item: "Bell Peppers", quantity: 42, units: "OZ", supplier: "US Foods" },
    { id: 4, item: "Lettuce", quantity: 33, units: "OZ", supplier: "US Foods" },
    { id: 5, item: "Red Onions", quantity: 55, units: "EA", supplier: "Maines Paper" },
    { id: 6, item: "Thai Chili", quantity: 95, units: "Cups", supplier: "US Foods" },
    { id: 7, item: "Cherry Tomatoes", quantity: 15, units: "EA", supplier: "Sysco Corporation" },
    { id: 8, item: "Salmon", quantity: 33, units: "OZ", supplier: "US Foods" }
  ],

  // promotions — exact seed from app.py
  promotions: [
    { id: 1, title: "$5 off discount", desc: "$5 off your next order", cost: 50 },
    { id: 2, title: "A Free Drink", desc: "One complimentary drink of your choice", cost: 50 },
    { id: 3, title: "A Free Dessert", desc: "One complimentary dessert", cost: 100 },
    { id: 4, title: "A Free Appetizer", desc: "One complimentary appetizer", cost: 150 },
    { id: 5, title: "A Free Entrée", desc: "One complimentary main dish", cost: 300 },
    { id: 6, title: "$10 off discount", desc: "$10 off your next order", cost: 100 },
    { id: 7, title: "$20 off discount", desc: "$20 off your next order", cost: 195 },
    { id: 8, title: "$50 off discount", desc: "$50 off your next order", cost: 400 },
    { id: 9, title: "$100 off discount", desc: "$100 off your next order", cost: 700 }
  ],

  // weekly schedule grid (from the team's schedule screenshot)
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  schedule: [
    { name: "Manager 1", row: ["9 am - 5 pm", "9 am - 5 pm", "N/A", "1 pm - 9 pm", "5 pm - 9 pm", "9 am - 5 pm", "9 am - 9 pm"] },
    { name: "Manager 2", row: ["5 pm - 9 pm", "5 pm - 9 pm", "9 am - 9 pm", "9 am - 1 pm", "9 am - 5 pm", "5 pm - 9 pm", "N/A"] },
    { name: "Bobby Tran", row: ["9 am - 5 pm", "N/A", "1 pm - 9 pm", "9 am - 5 pm", "1 pm - 9 pm", "9 am - 5 pm", "N/A"], mine: true },
    { name: "Maria Lopez", row: ["N/A", "1 pm - 9 pm", "1 pm - 9 pm", "1 pm - 9 pm", "N/A", "N/A", "1 pm - 9 pm"] },
    { name: "Sam Okafor", row: ["9 am - 5 pm", "9 am - 5 pm", "9 am - 5 pm", "N/A", "9 am - 5 pm", "9 am - 5 pm", "9 am - 5 pm"] },
    { name: "Employee 4", row: ["N/A", "9 am - 1 pm", "9 am - 5 pm", "N/A", "1 pm - 9 pm", "1 pm - 9 pm", "N/A"] },
    { name: "Employee 5", row: ["5 pm - 9 pm", "N/A", "N/A", "9 am - 1 pm", "5 pm - 9 pm", "5 pm - 9 pm", "5 pm - 9 pm"] },
    { name: "Employee 6", row: ["N/A", "N/A", "N/A", "1 pm - 9 pm", "1 pm - 9 pm", "1 pm - 9 pm", "1 pm - 9 pm"] }
  ],

  // employee upcoming shifts (Bobby) + time-off requests
  shifts: [
    { id: 1, date: "2025-05-12", type: "Morning", position: "Server", status: "scheduled" },
    { id: 2, date: "2025-05-14", type: "Evening", position: "Host", status: "scheduled" },
    { id: 3, date: "2025-05-16", type: "Afternoon", position: "Server", status: "scheduled" },
    { id: 4, date: "2025-05-18", type: "Morning", position: "Chef", status: "scheduled" }
  ],
  timeOff: [
    { id: 1, employee: "Maria Lopez", date: "2025-05-20", shift: "All Day", status: "pending" },
    { id: 2, employee: "Sam Okafor", date: "2025-05-22", shift: "Evening", status: "pending" }
  ],

  _ids: { user: 6, inv: 9, shift: 5, txn: 5, off: 3 }
};
