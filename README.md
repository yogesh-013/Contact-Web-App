<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Contact Web App - README</title>
  <style>
    body {
      font-family: Arial, Helvetica, sans-serif;
      background-color: #f8fafc;
      color: #1e293b;
      line-height: 1.6;
      padding: 30px;
    }
    .container {
      max-width: 900px;
      margin: auto;
      background: #ffffff;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.08);
    }
    h1, h2, h3 {
      color: #0f172a;
    }
    h1 {
      text-align: center;
    }
    ul {
      margin-left: 20px;
    }
    code, pre {
      background: #f1f5f9;
      padding: 10px;
      border-radius: 6px;
      display: block;
      overflow-x: auto;
    }
    .badge {
      display: inline-block;
      background: #6366f1;
      color: white;
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 12px;
      margin-right: 5px;
    }
    footer {
      text-align: center;
      margin-top: 40px;
      font-size: 14px;
      color: #64748b;
    }
  </style>
</head>
<body>

  <div class="container">
    <h1>📇 Contact Web App</h1>
    <p style="text-align:center;">
      <span class="badge">React.js</span>
      <span class="badge">Express.js</span>
      <span class="badge">Node.js</span>
    </p>

    <p>
      A full-stack <strong>Contact Management Web Application</strong> built using
      <strong>React.js</strong> for the frontend and <strong>Node.js + Express.js</strong>
      for the backend. The application allows users to add, view, sort, and delete contacts.
    </p>

    <hr />

    <h2>🚀 Features</h2>
    <ul>
      <li>Add new contacts (Name, Email, Phone, Message)</li>
      <li>View all saved contacts</li>
      <li>Sort contacts by Name or Date Added</li>
      <li>Delete contacts</li>
      <li>Frontend and backend validation</li>
      <li>Responsive and clean UI</li>
    </ul>

    <h2>🛠️ Tech Stack</h2>

    <h3>Frontend</h3>
    <ul>
      <li>React.js</li>
      <li>TypeScript</li>
      <li>Vite</li>
      <li>Tailwind CSS</li>
    </ul>

    <h3>Backend</h3>
    <ul>
      <li>Node.js</li>
      <li>Express.js</li>
    </ul>

    <h2>📂 Project Structure</h2>
    <pre>
contact-app/
│
├── backend/
│   └── server.js
│
├── frontend/
│   ├── components/
│   ├── services/
│   └── ...
│
├── package.json
├── vite.config.ts
├── README.html
    </pre>

    <h2>⚙️ Installation & Setup</h2>

    <h3>1️⃣ Clone the Repository</h3>
    <pre>
git clone https://github.com/yogesh-013/Contact-Web-App.git
cd Contact-Web-App
    </pre>

    <h3>2️⃣ Backend Setup</h3>
    <pre>
cd backend
npm install
npm start
    </pre>

    <h3>3️⃣ Frontend Setup</h3>
    <pre>
cd frontend
npm install
npm run dev
    </pre>

    <h2>🔐 Environment Variables</h2>
    <pre>
PORT=5000
    </pre>
    <p><strong>Note:</strong> The <code>.env</code> file is not committed to GitHub.</p>

    <h2>📌 Future Enhancements</h2>
    <ul>
      <li>Edit contact functionality</li>
      <li>User authentication</li>
      <li>Database integration (MongoDB)</li>
      <li>Deployment</li>
    </ul>

    <h2>👤 Author</h2>
    <p>
      <strong>Ritik</strong><br />
      GitHub: <a href="https://github.com/yogesh-013" target="_blank">
        github.com/yogesh-013
      </a>
    </p>

    <footer>
      ⭐ If you like this project, give it a star on GitHub!
    </footer>
  </div>

</body>
</html>
