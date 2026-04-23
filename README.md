 ## Getting Started

### Client Setup
```bash
cd client
npm install
npm run dev
```

### Server Setup
1. **Navigate to server and install dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env` file in the `server` directory and add the following:
   ```env
   DB_HOST=your_host
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=your_database_name
   ENV=development
   ```

3. **Database & Launch:**
   * Create your database manually in your SQL client.
   * Run the server (migrations and seeders will run automatically):
   ```bash
   npm run dev
