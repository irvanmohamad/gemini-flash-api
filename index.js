import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import { GoogleGenAI } from '@google/genai';

const app = express();
const upload = multer();

// Initialize Gemini AI using the specific SDK mentioned in the PDF
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash";

// Optional configuration parameters (Page 3)
const generationConfig = {
    temperature: 0.7,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
};

// System instruction (Page 3)
const systemInstruction = "You are a helpful AI assistant.";

app.use(express.json());

const PORT = process.env.PORT || 3000;

// Endpoint 1: Generate Text (Page 39)
app.post('/generate-text', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ message: "Prompt is required" });
    }

    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            systemInstruction: systemInstruction,
            generationConfig: generationConfig,
            contents: prompt,
        });
        res.status(200).json({ result: response.text });
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: e.message });
    }
});

// Endpoint 2: Generate from Image (Page 43)
app.post('/generate-from-image', upload.single('image'), async (req, res) => {
    const { prompt } = req.body;
    
    if (!req.file) {
        return res.status(400).json({ message: "Image file is required" });
    }

    const base64Image = req.file.buffer.toString("base64");

    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            systemInstruction: systemInstruction,
            generationConfig: generationConfig,
            contents: [
                { text: prompt || "Describe this image", type: "text" },
                { inlineData: { data: base64Image, mimeType: req.file.mimetype } }
            ],
        });
        res.status(200).json({ result: response.text });
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: e.message });
    }
});

// Endpoint 3: Generate from Document (Page 47)
app.post('/generate-from-document', upload.single('document'), async (req, res) => {
    const { prompt } = req.body;

    if (!req.file) {
        return res.status(400).json({ message: "Document file is required" });
    }

    const base64Document = req.file.buffer.toString("base64");

    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            systemInstruction: systemInstruction,
            generationConfig: generationConfig,
            contents: [
                { text: prompt || "Tolong buat ringkasan dari dokumen berikut.", type: "text" },
                { inlineData: { data: base64Document, mimeType: req.file.mimetype } }
            ],
        });
        res.status(200).json({ result: response.text });
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: e.message });
    }
});

// Endpoint 4: Generate from Audio (Page 52)
app.post('/generate-from-audio', upload.single('audio'), async (req, res) => {
    const { prompt } = req.body;

    if (!req.file) {
        return res.status(400).json({ message: "Audio file is required" });
    }

    const base64Audio = req.file.buffer.toString("base64");

    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            systemInstruction: systemInstruction,
            generationConfig: generationConfig,
            contents: [
                { text: prompt || "Tolong buatkan transkrip dari rekaman berikut.", type: "text" },
                { inlineData: { data: base64Audio, mimeType: req.file.mimetype } }
            ],
        });
        res.status(200).json({ result: response.text });
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: e.message });
    }
});

app.listen(PORT, () => {
    console.log(`Gemini API server is running at http://localhost:${PORT}`);
});
