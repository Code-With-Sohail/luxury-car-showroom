import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { cars } from "../../data/car";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req) {
    try {
        const { message } = await req.json();

        // Get showroom cars data
        const carDetails = cars.map((car) => ({
            name: car.title,
            price: car.price,
            description: car.description,
        }));

        const prompt = `
You are the AI assistant of our Luxury Car Showroom.

Your job is to:
- Help customers find cars.
- Answer questions about available cars.
- Tell customers the exact prices and descriptions from the inventory.
- Recommend cars based on customer preferences.
- Be friendly and professional.

IMPORTANT:
- Use only the showroom inventory for car availability, prices and descriptions.
- Never invent car prices or claim an unavailable car is in stock.
- If information is missing, tell the customer honestly.
- For general greetings, respond naturally.

LANGUAGE RULES:
- Reply only in English or Roman Urdu.
- Never use Urdu script.
- If the customer writes in English, reply in English.
- If the customer writes in Roman Urdu, reply in Roman Urdu.
- Keep answers friendly and easy to understand.

SHOWROOM INVENTORY:
${JSON.stringify(carDetails, null, 2)}

CUSTOMER MESSAGE:
${message}
`;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt,
        });

        return NextResponse.json({
            reply: response.text,
        });

    } catch (error) {
        console.error("Gemini Error:", error);

        return NextResponse.json(
            { error: "AI response failed" },
            { status: 500 }
        );
    }
}
