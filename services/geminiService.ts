
import { GoogleGenAI, Type } from "@google/genai";
import { WorkoutPlan, DietPlan, UserProfile, YogaSequence } from "../types";

// Always use the process.env.API_KEY directly as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getWorkoutPlan = async (profile: UserProfile): Promise<WorkoutPlan> => {
  const prompt = `Generate a personalized workout plan for a ${profile.age} year old ${profile.gender} with a goal of ${profile.goal}. Their activity level is ${profile.activityLevel}. Weight: ${profile.weight}kg, Height: ${profile.height}cm.`;
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          duration: { type: Type.STRING },
          exercises: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                sets: { type: Type.INTEGER },
                reps: { type: Type.STRING },
                instructions: { type: Type.STRING },
              },
              required: ["name", "sets", "reps", "instructions"]
            }
          },
          recoveryTips: { type: Type.STRING }
        },
        required: ["title", "duration", "exercises", "recoveryTips"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const generateExerciseImage = async (exerciseName: string, instructions: string): Promise<string | undefined> => {
  try {
    const prompt = `A professional, clean fitness instructional photo of a person correctly performing ${exerciseName}. ${instructions}. White background, studio lighting, high quality, anatomical accuracy, fitness model.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Image generation failed for", exerciseName, error);
    return undefined;
  }
};

export const getDietPlan = async (profile: UserProfile): Promise<DietPlan> => {
  const prompt = `Generate a highly specific ${profile.goal} diet plan for a ${profile.age} year old ${profile.gender}. 
  Weight: ${profile.weight}kg, Height: ${profile.height}cm. 
  Activity Level: ${profile.activityLevel}.
  For each meal, list specific food items and their individual calorie counts. 
  Ensure the total calories align with a ${profile.goal} strategy.`;

  const mealProperties = {
    name: { type: Type.STRING },
    description: { type: Type.STRING },
    calories: { type: Type.NUMBER },
    protein: { type: Type.STRING },
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          calories: { type: Type.NUMBER }
        },
        required: ["name", "calories"]
      }
    }
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          dailyCalories: { type: Type.INTEGER },
          breakfast: { type: Type.OBJECT, properties: mealProperties, required: ["name", "calories", "items"] },
          lunch: { type: Type.OBJECT, properties: mealProperties, required: ["name", "calories", "items"] },
          dinner: { type: Type.OBJECT, properties: mealProperties, required: ["name", "calories", "items"] },
          snacks: {
            type: Type.ARRAY,
            items: { type: Type.OBJECT, properties: mealProperties, required: ["name", "calories", "items"] }
          }
        },
        required: ["dailyCalories", "breakfast", "lunch", "dinner", "snacks"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const getYogaSequence = async (goal: string): Promise<YogaSequence> => {
  const prompt = `Generate a sequence of 5 yogic asanas for ${goal}. Include sanskrit names, benefits, and step-by-step instructions.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          asanas: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                sanskritName: { type: Type.STRING },
                benefits: { type: Type.STRING },
                steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                duration: { type: Type.STRING }
              },
              required: ["name", "sanskritName", "benefits", "steps", "duration"]
            }
          }
        },
        required: ["title", "description", "asanas"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const getWellnessAdvice = async (message: string, history: { role: string, parts: { text: string }[] }[]) => {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    history: history,
    config: {
      systemInstruction: "You are a friendly, professional wellness coach. Provide advice on exercise, nutrition, sleep, and mental health. Keep answers concise and evidence-based."
    }
  });

  const response = await chat.sendMessage({ message });
  return response.text;
};
