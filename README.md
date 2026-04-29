# Dynamic Portfolio with Admin Panel

## 📌 Static vs Dynamic

Static:
- Data fixed in HTML
- Cannot update without coding

Dynamic:
- Data from Firebase
- Updates instantly

## ⚙ Tech Stack
- HTML, CSS, JS
- Firebase Auth
- Firebase Realtime DB

## 🔥 Firebase Setup

1. Go to Firebase Console
2. Create project
3. Enable Authentication → Email/Password
4. Create user (admin)
5. Enable Realtime Database
6. Add rules:

{
  "rules": {
    ".read": true,
    ".write": "auth != null"
  }
}

## ▶ Run Project
- Open in VS Code
- Use Live Server

## 🔐 Admin Panel
- Login → edit data → saved to Firebase

## ⚡ Real-time Update
- Uses onValue()
- Updates instantly

## ❗ Common Errors
- Wrong config
- Auth not enabled
- Database rules incorrect