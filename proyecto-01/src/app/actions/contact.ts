"use server";
import { connectDB } from "@/lib/db";
import { Message } from "@/models/Message";

export async function sendContactMessage(prevState: any, formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  try {
    // 1. Conectar a la base de datos
    await connectDB();

    // 2. Crear el nuevo mensaje en MongoDB
    await Message.create({ name, email, message });

    return { 
      success: true, 
      message: `¡Gracias ${name}! Tu mensaje fue guardado en MongoDB.` 
    };
  } catch (error: any) {
    // ESTO te dirá exactamente qué está fallando en la terminal
   
    
    return { 
      success: false, 
      message: `Error: ${error.message}` // Esto hará que el cartel sea rojo/error
    };
  }
}