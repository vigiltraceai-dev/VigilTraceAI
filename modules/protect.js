import { analyzeWithArcLyght } from "../config/arclyght.js";

export const protectSession = async (data) => {
  console.log("🛡️ Running fraud prevention scan...");
  const result = await analyzeWithArcLyght({
    task: "fraud_protection",
    input: data,
  });
  return result;
};
