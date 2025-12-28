import axios from "axios";
import type { User } from "../models/User";
import { BASE_URL } from "../config/api";
import type { AuthResponse } from "../models/Auth";

const postLogin = async (email: string, password: string) => {
  try {
    const response = await axios.post<AuthResponse>(`${BASE_URL}/auth/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.error("Login failed: oh my", error);
    return;
  }
};

const postRegister = async (name: string, email: string, password: string) => {
  try {
    const response = await axios.post<AuthResponse>(
      `${BASE_URL}/auth/register`,
      { name, email, password },
    );
    return response.data;
  } catch (error) {
    console.error("Registration failed: oh my", error);
  }
};

export { postLogin, postRegister };
