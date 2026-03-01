import mongoose, { Schema, model, models } from 'mongoose';

const MessageSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// Esto evita que Next.js intente recrear el modelo cada vez que refrescas
export const Message = models.Message || model('Message', MessageSchema);