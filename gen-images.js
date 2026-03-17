import { GoogleGenAI } from "@google/genai";
import fs from 'fs';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateAndEdit(basePrompt, editPrompt, name) {
  console.log(`Generating base for ${name}...`);
  try {
    const res1 = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: basePrompt,
      config: { imageConfig: { aspectRatio: "16:9" } }
    });
    
    let base64Data = null;
    let mimeType = 'image/jpeg';
    for (const part of res1.candidates[0].content.parts) {
      if (part.inlineData) {
        base64Data = part.inlineData.data;
        mimeType = part.inlineData.mimeType;
        fs.writeFileSync(`public/${name}-before.jpg`, Buffer.from(base64Data, 'base64'));
      }
    }

    if (!base64Data) {
      console.log(`Failed to generate base for ${name}`);
      return;
    }

    console.log(`Editing for ${name}...`);
    const res2 = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: [
        { inlineData: { data: base64Data, mimeType } },
        { text: editPrompt }
      ],
    });

    for (const part of res2.candidates[0].content.parts) {
      if (part.inlineData) {
        fs.writeFileSync(`public/${name}-after.jpg`, Buffer.from(part.inlineData.data, 'base64'));
      }
    }
    console.log(`Successfully generated ${name} before/after.`);
  } catch (e) {
    console.error(`Error generating ${name}:`, e);
  }
}

async function main() {
  await generateAndEdit(
    "A photo of a house with a very old, damaged, leaky roof with broken terracotta tiles",
    "Change the roof to be brand new, clean, and perfectly repaired with new terracotta tiles",
    "home-roof"
  );
  await generateAndEdit(
    "A photo of a dark, dusty attic with old, degraded, missing fiberglass insulation",
    "Change the insulation to be brand new, thick, clean, modern insulation",
    "aides-insulation"
  );
  await generateAndEdit(
    "A photo of an old house exterior with poor energy efficiency and an old roof",
    "Change the roof to have modern solar panels and look energy efficient",
    "aides-solar"
  );
  await generateAndEdit(
    "A photo of a house with a completely ruined, sagging roof",
    "Change the roof to be fully renovated, straight, and beautiful",
    "aides-global"
  );
}
main();
