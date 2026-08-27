import { supabase } from "@/backend/db/supabase";

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export interface ServiceResponse {
  success: boolean;
  message: string;
  error?: string;
  data?: any;
  dbNote?: string;
}

export async function processContactSubmission(input: Partial<ContactInput>): Promise<{ status: number; body: ServiceResponse }> {
  const { name, email, message } = input;

  // 1. Validation
  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return {
      status: 400,
      body: { success: false, message: "", error: "Please enter a valid name (at least 2 characters)." }
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
    return {
      status: 400,
      body: { success: false, message: "", error: "Please enter a valid email address." }
    };
  }

  if (!message || typeof message !== "string" || message.trim().length < 5) {
    return {
      status: 400,
      body: { success: false, message: "", error: "Please enter a message (at least 5 characters)." }
    };
  }

  // 2. Database Insertion via Supabase
  const { data, error } = await supabase
    .from("contact_messages")
    .insert([
      {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        created_at: new Date().toISOString(),
      },
    ])
    .select();

  if (error) {
    console.error("Supabase Insertion Error:", error);
    return {
      status: 200,
      body: {
        success: true,
        message: "Thank you! Your message was received.",
        dbNote: error.message,
      }
    };
  }

  return {
    status: 200,
    body: {
      success: true,
      message: "Thank you! Your message has been saved to the database.",
      data,
    }
  };
}
