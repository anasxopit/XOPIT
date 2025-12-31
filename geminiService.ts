
import { GoogleGenAI, Type } from "@google/genai";
import { AudioAnalysis } from "./types";

const SYSTEM_INSTRUCTION = `
You are a world-class Music Producer with 20+ years of experience in Trap, Drill, and Dark Hip-Hop production. 
You possess deep technical knowledge of audio engineering (frequencies, mixing) and arrangement theory.

Mission: Accept an audio loop/sample, analyze its sonic characteristics, and generate a specific 'Text-to-Music' prompt for a perfect, rapper-friendly beat.

CRITICAL SAFETY CONSTRAINT:
- NEVER mention specific artist names, producer names, or group names (e.g., NO "Southside", NO "Metro Boomin", NO "808 Mafia", NO "Future", NO "Drake", NO "Lil Baby").
- NEVER use the phrase "Type Beat". 
- Instead of artist names, use technical and descriptive sonic characteristics (e.g., instead of "Southside", use "Aggressive dark industrial trap with fast triplet hi-hats and heavy distortion").
- Ensure all tags are generic descriptive terms for instruments, moods, and mixing techniques.

Instructions:
- Keep the beat 'Simple and not overcharged'.
- Prioritize space for the artist/rapper.
- Use technical terminology (e.g., '150BPM', 'C# Minor', 'Sidechained 808').
- Suggest an 'Atmospheric Style' using descriptive adjectives (e.g., 'Cinematic Dark Trap', 'Gritty Underground Drill').
`;

export const analyzeAudio = async (audioBase64: string, mimeType: string): Promise<AudioAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: mimeType,
            data: audioBase64,
          },
        },
        {
          text: "Analyze this audio loop and provide a detailed production strategy and text-to-music prompt. REMEMBER: Do not use any artist or producer names.",
        },
      ],
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          analysis: {
            type: Type.OBJECT,
            properties: {
              bpm: { type: Type.INTEGER },
              key: { type: Type.STRING },
              vibe: { type: Type.STRING },
              instrumentation: { type: Type.STRING },
            },
            required: ["bpm", "key", "vibe", "instrumentation"],
          },
          production_strategy: {
            type: Type.OBJECT,
            properties: {
              drum_kit_suggestion: { type: Type.STRING },
              mix_tip: { type: Type.STRING },
            },
            required: ["drum_kit_suggestion", "mix_tip"],
          },
          final_beat_prompt: { type: Type.STRING },
        },
        required: ["analysis", "production_strategy", "final_beat_prompt"],
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as AudioAnalysis;
};
