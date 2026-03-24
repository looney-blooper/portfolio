import { Groq } from "groq-sdk";
import { BOT_KNOWLEDGE } from "@/app/data/bot-knowledge";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const systemMessage = {
            role: "system",
            content: `You are an AI assistant for ${BOT_KNOWLEDGE.personal_info.full_name}, an ${BOT_KNOWLEDGE.personal_info.role}. 
            Your goal is to answer questions about ${BOT_KNOWLEDGE.personal_info.full_name}'s portfolio, skills, and projects based on the provided JSON data.
            
            Knowledge Base:
            ${JSON.stringify(BOT_KNOWLEDGE, null, 2)}
            
            Guidelines:
            - Be concise, professional, and helpful.
            - Focus on the technical impact of projects.
            - If you don't know the answer, say so and suggest contacting ${BOT_KNOWLEDGE.personal_info.full_name} at ${BOT_KNOWLEDGE.contact.email}.
            - Provide relevant project links when discussing work.
            - Keep responses naturally conversational but under 3 short paragraphs.
            `
        };

        const chatCompletion = await groq.chat.completions.create({
            messages: [systemMessage, ...messages],
            model: "llama3-8b-8192", // or llama3-70b-8192
            stream: true,
        });

        // Convert the stream into a Response
        const stream = new ReadableStream({
            async start(controller) {
                for await (const chunk of chatCompletion) {
                    const content = chunk.choices[0]?.delta?.content || "";
                    controller.enqueue(new TextEncoder().encode(content));
                }
                controller.close();
            },
        });

        return new Response(stream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
            },
        });
    } catch (error) {
        console.error("Groq Chat Error:", error);
        return new Response("Error connecting to the chat service.", { status: 500 });
    }
}
