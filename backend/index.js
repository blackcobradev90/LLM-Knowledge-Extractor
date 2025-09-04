import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import Anthropic from "@anthropic-ai/sdk";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
});

async function responseFromLLM(text) {
    const response = await client.messages.create({
        model: "claude-3-haiku-20240307",
        max_tokens: 500,
        messages: [
            {
                role: "user",
                content: `Analyze the following text and return JSON with:
        "summary": "1–2 concise sentences, maximum 20 words total",
        - metadata:
          - title (short, max 10 words)
          - topics (list of 3 key topics)
          - sentiment (positive, negative, neutral)
          - keywords (list of top 3 important words)
        
        Text:
        """${text}"""`,
            },
        ],
    });

    const raw = response.content[0].text;
    try {
        return JSON.parse(raw);
    } catch (err) {
        return { error: "Failed to parse Claude response", raw };
    }
}

app.post("/analyze", async (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Missing text input" });

    const result = await responseFromLLM(text);
    res.json(result);
});

app.listen(8002, () => {
    console.log("Server running at http://localhost:8002");
});
