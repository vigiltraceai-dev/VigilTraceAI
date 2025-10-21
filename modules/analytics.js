import { analyzeWithArcLyght } from "../config/arclyght.js";

export const generateRiskReport = async (dataset) => {
  console.log("📊 Generating VigilTrace AI analytics report...");
  const result = await analyzeWithArcLyght({
    task: "risk_analysis",
    input: dataset,
  });
  return result;
};
