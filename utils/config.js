const dotenv = require("dotenv");

// Load environment variables from .env in development
dotenv.config();

const PORT = process.env.PORT || 3003;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/bloglist";
const SECRET = process.env.SECRET || "TEST_SECRET";

module.exports = {
  PORT,
  MONGODB_URI,
  SECRET,
};
