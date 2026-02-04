import dotenv from "dotenv";

const { parsed, error } = dotenv.config();
if (error) {
  console.log("env file no ", error);
  process.exit(1);
}
export const env = parsed;
