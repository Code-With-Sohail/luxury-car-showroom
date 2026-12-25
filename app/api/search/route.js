
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { cars } from "../../data/car";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req) {
    try {
        const { query } = await req.json();

        if (!query || !query.trim()) {
            return NextResponse.json(
                { error: "Please enter a search query" },
                { status: 400 }
            );
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `
You are an AI car search assistant.

Available cars:
${JSON.stringify(
                cars.map(car => ({
                    id: car.id,
                    title: car.title,
                    price: car.price,
                    description: car.description
                }))
            )}

Customer search:
${query}

Rules:
- Only return cars from the provided inventory.
- Match car names, brands, prices, features and descriptions.
- Return matching car IDs only.
- If no cars match, return an empty array.
- Return ONLY valid JSON:
{"ids":[1,2,3]}
            `,
        });

        // Gemini response
        const text = response.text.trim();

        // Remove Markdown code fences
        const cleanText = text
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        // Convert response into JSON
        const result = JSON.parse(cleanText);

        // Validate IDs against available cars
        const validIds = Array.isArray(result.ids)
            ? result.ids
                .map(Number)
                .filter(id => cars.some(car => car.id === id))
            : [];

        return NextResponse.json({
            ids: validIds,
        });

    } catch (error) {
        console.error("AI Search Error:", error);

        return NextResponse.json(
            {
                error: error.message || "AI Search Failed",
            },
            { status: 500 }
        );
    }
}
