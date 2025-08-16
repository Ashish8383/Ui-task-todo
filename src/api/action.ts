
"use server"
import { config } from "../lib/config";

export async function loginUser(email: string, password: string) {
  try {
    const response = await fetch(`${config.server}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "reqres-free-v1"
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Login failed");
    }

    return { data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : "Login failed",
    };
  }
}

export async function fetchTodos() {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch tasks");
    }

    const data = await response.json();
    return { data, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : "Failed to fetch tasks",
    };
  }
}


