import { Request, Response } from "express";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const chatWithAi = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are a personal assistant that manages schedules, tasks, and lifestyle advice.",
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const reply =
      completion.choices && completion.choices[0]?.message?.content
        ? completion.choices[0].message.content
        : "Sorry, I couldn't generate a reply.";

    res.status(200).json({ reply, success: true });
  } catch (error: any) {
    console.error("Error fetching tasks:", error);

    // Handle quota/rate-limit errors specifically
    if (error.type === "insufficient_quota") {
      res.status(429).json({
        message: "Quota exceeded. Please check your OpenAI plan.",
        success: false,
      });
    } else if (error.status === 429) {
      res.status(429).json({
        message: "Too many requests. Please wait a moment and try again.",
        success: false,
      });
    } else {
      res.status(500).json({
        message: "Internal server error. Please try again later.",
        success: false,
      });
    }
  }
};
