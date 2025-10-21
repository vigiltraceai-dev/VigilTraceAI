import axios from "axios";
import { config } from "./config.js";

export const arclyght = axios.create({
  baseURL: config.arclyght.endpoint,
  headers: {
    Authorization: `Bearer ${config.arclyght.apiKey}`,
    "Content-Type": "application/json",
  },
});

export const analyzeWithArcLyght = async (payload) => {
  try {
    const response = await arclyght.post("/", {
      model: config.arclyght.model,
      ...payload,
    });
    return response.data;
  } catch (error) {
    console.error("❌ ArcLyght Analysis Error:", error.message);
    throw error;
  }
};

