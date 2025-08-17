import { PrismaClient } from "@/generated/prisma"; 
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET;

export const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw { status: 400, message: "All fields are required." };
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw { status: 400, message: "Email already in use." };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword },
  });

  return { message: "User registered successfully", userId: user.id };
};

export const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw { status: 400, message: "All fields are required." };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw { status: 401, message: "Invalid credentials." };
  }

  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
  return { message: "Login successful", token };
};
