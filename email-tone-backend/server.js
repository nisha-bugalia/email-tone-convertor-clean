const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const Groq = require("groq-sdk");
dotenv.config();


const app = express();
app.use(cors());
app.use(bodyParser.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
app.post("/convert-tone", async (req, res) => {
    try {
      const { text, tone } = req.body;
  
      if (!text || !tone) {
        return res.status(400).json({ error: "Text and tone are required" });
      }
  
      const prompt = `Rewrite the following email in a ${tone} tone, keeping the meaning intact:\n\n"${text}"`;
  
      const completion = await groq.chat.completions.create({
        model: "llama3-8b-8192", // free fast model
        messages: [
          { role: "system", content: "You are an expert email writer." },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 500
      });
  
      res.json({ rewritten: completion.choices[0].message.content });
  
    } catch (error) {
      console.error("Backend error:", error);
      res.status(500).json({ error: "Something went wrong", details: error.message });
    }
  });
  

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
