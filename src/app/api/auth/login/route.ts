import { NextResponse } from "next/server";
import type { LoginCredentials, LoginResponse } from "@/features/auth/type";

const MOCK_USER = {
  email: "patient@example.com",
  password: "password123",
};

export async function POST(request: Request) {
  try {
    const body: LoginCredentials = await request.json();

    const { email, password } = body;

    if (!email || !password) {
      const response: LoginResponse = {
        success: false,
        message: "Email and password are required",
      };

      return NextResponse.json(response, { status: 400 });
    }

    if (email !== MOCK_USER.email || password !== MOCK_USER.password) {
      const response: LoginResponse = {
        success: false,
        message: "Invalid email or password",
      };

      return NextResponse.json(response, { status: 401 });
    }

    const response: LoginResponse = {
      success: true,
      message: "Login successful",
    };

    return NextResponse.json(response, { status: 200 });
  } catch {
    const response: LoginResponse = {
      success: false,
      message: "Something went wrong",
    };

    return NextResponse.json(response, { status: 500 });
  }
}
