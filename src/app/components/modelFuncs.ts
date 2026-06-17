import { loadTensorflowModel } from "react-native-fast-tflite";

let model: any = null;

export async function initModel() {
  if (model) return model;

model = await loadTensorflowModel(
  require("../assets/model/best_float32.tflite"),
  []

);

  console.log("✅ Model loaded");

  return model;
}

export function getModel() {
  if (!model) {
    throw new Error("Model not initialized. Call initModel() first.");
  } 
  return model;
}