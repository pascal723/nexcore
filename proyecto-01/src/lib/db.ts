import mongoose from 'mongoose';

export const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;

  // En lugar de tirar un error que rompe la pantalla, lo manejamos con calma
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error("⚠️ La variable MONGODB_URI no existe. Revisa tu archivo .env.local");
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log("🚀 Conectado a MongoDB");
  } catch (error) {
    console.error("❌ Error de conexión:", error);
  }
};