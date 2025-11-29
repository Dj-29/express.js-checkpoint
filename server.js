const express = require("express");
const app = express();
const path = require("path");

// =============================================
// 1) Middleware: check if request is during working hours
// =============================================
const workingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // Sunday = 0, Monday = 1, ... Saturday = 6
  const hour = now.getHours(); // 0-23

  const isWorkingDay = day >= 1 && day <= 5; // Monday–Friday
  const isWorkingHours = hour >= 9 && hour < 17; // 9–17

  if (isWorkingDay && isWorkingHours) {
    next(); // allow access
  } else {
    res.send(
      "<h1>The website is only available Monday to Friday, from 9:00 to 17:00</h1>"
    );
  }
};

// Apply middleware globally
app.use(workingHours);

// =============================================
// 2) Serve static CSS files
// =============================================
app.use(express.static(path.join(__dirname, "public")));

// =============================================
// 3) Routes
// =============================================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// =============================================
// 4) Start server
// =============================================
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
