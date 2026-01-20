const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 1. เปิดใช้ CORS และ JSON
app.use(cors());
app.use(express.json());

// 2. สร้างโฟลเดอร์ logs (สำหรับเก็บไฟล์ log)
const logDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

// 3. API Demo Endpoint
app.get('/api/demo', (req, res) => {
    // เขียน log ลงไฟล์ access.log
    const logMessage = `${new Date().toISOString()} - GET /api/demo\n`;
    fs.appendFileSync(path.join(logDir, 'access.log'), logMessage);

    // Return JSON
    res.json({
        message: 'Hello from Backend',
        info: 'Docker/Git Exam Demo'
    });
});

// 4. Error Handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});