Project setup instructions for twilio-sms-app

Overview
- Frontend: React app in client/
- Backend: Node.js + Express API in server/
- The app sends SMS via Twilio and stores messages in MongoDB.

Frontend setup
1. Open terminal in client/
2. Run:
   npm install
   npm start
3. Visit http://localhost:3000

Backend setup
1. Open terminal in server/
2. Run:
   npm install
3. Create a .env file with:
   PORT=8000
   MONGO_URI=<your-mongodb-connection-string>
   TWILIO_ACCOUNT_SID=<your-twilio-account-sid>
   TWILIO_AUTH_TOKEN=<your-twilio-auth-token>
   TWILIO_PHONE_NUMBER=<your-twilio-phone-number>
   
4. Start the server:
   npm run dev

Notes
- Backend API base path: /api/v1
- Default backend port: 8000
- Frontend uses React, Redux, Axios, Material UI, Formik, and Yup
- Backend uses Express, Mongoose, Twilio, helmet, cors, and nodemon for development
