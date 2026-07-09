require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Feedback = require('./models/Feedback');
const ChatbotQA = require('./models/ChatbotQA');
const UnansweredQuery = require('./models/UnansweredQuery');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Seed data array for local chatbot Q&A
const defaultQAData = [
  {
    keywords: ["hello", "hi", "hey", "नमस्कार", "namaskar", "connect"],
    response: "नमस्कार! Welcome to Marathi Sanskruti's Connect Bot! 👋 How can I help you today? Ask me about Marathi festivals, foods, forts, history, or culture.",
    category: "general"
  },
  {
    keywords: ["festival", "festivals", "gudi padwa", "ganesh", "ganpati", "diwali", "sankranti"],
    response: "Maharashtra has a vibrant festive heritage! Major festivals include Gudi Padwa (the Marathi New Year), Ganesh Chaturthi (celebrated with huge enthusiasm), Diwali, and Makar Sankranti. You can explore rich details, dates, and significance on our dedicated Festivals page!",
    category: "festivals"
  },
  {
    keywords: ["fort", "forts", "raigad", "sinhagad", "pratapgad", "shivneri", "castle"],
    response: "Maharashtra is home to over 350 historic forts! Major ones include Raigad (the capital of the Maratha Empire), Shivneri (birthplace of Chhatrapati Shivaji Maharaj), Sinhagad, and Pratapgad. Chhatrapati Shivaji Maharaj designed an incredible network of hill and sea forts. Explore their architecture and defense systems on our Forts page!",
    category: "forts"
  },
  {
    keywords: ["food", "foods", "recipe", "recipes", "puran poli", "modak", "misal", "vada pav", "dish", "dishes"],
    response: "Maharashtrian cuisine is a delicious balance of spicy and sweet! Iconic dishes include Puran Poli (sweet flatbread), Ukadiche Modak (steamed coconut-jaggery dumplings), spicy Misal Pav, and the world-famous street food Vada Pav. Learn more about these recipes and culinary traditions on our Food page!",
    category: "food"
  },
  {
    keywords: ["history", "maratha", "shivaji", "empire", "history of maharashtra"],
    response: "Maharashtra has a glorious history, defined by the Maratha Empire established by Chhatrapati Shivaji Maharaj in the 17th century. The empire stood as a beacon of courage, strategic warfare (Ganimi Kawa), and social justice. Discover the timeline and stories of great heroes on our History page!",
    category: "history"
  },
  {
    keywords: ["culture", "lavani", "art", "tradition", "traditions", "paithani", "saree"],
    response: "Marathi culture is immensely rich! It features high-energy folk dances like Lavani, traditional folk theatre like Tamasha, beautiful hand-woven Paithani sarees, and a legacy of saint-poets like Dnyaneshwar and Tukaram. Experience the art and lifestyle on our Culture page!",
    category: "culture"
  }
];

// Seeding function
async function seedChatbotDatabase() {
  try {
    const count = await ChatbotQA.countDocuments();
    if (count === 0) {
      console.log('Seeding default chatbot QA database...');
      await ChatbotQA.insertMany(defaultQAData);
      console.log('Chatbot QA database successfully seeded!');
    }
  } catch (error) {
    console.error('Error seeding chatbot database:', error);
  }
}

// Connect to local MongoDB Compass
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/marathi_sanskruti';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Successfully connected to MongoDB locally!');
    await seedChatbotDatabase();
  })
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
// Health check
app.get('/', (req, res) => {
  res.send('Marathi Sanskruti Backend is running.');
});

// Submit Feedback
app.post('/api/feedback', async (req, res) => {
  const { name, email, rating, feedback } = req.body;

  if (!name || !email || !rating || !feedback) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const newFeedback = new Feedback({
      name,
      email,
      rating,
      feedback
    });
    const savedFeedback = await newFeedback.save();
    res.status(201).json({ message: 'Feedback successfully received', data: savedFeedback });
  } catch (error) {
    console.error('Error saving feedback:', error);
    res.status(500).json({ error: 'Error saving feedback to database' });
  }
});

// Chatbot Query Endpoint
app.post('/api/chatbot', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message field is required' });
  }

  try {
    const geminiKey = process.env.GEMINI_API_KEY;

    // If GEMINI_API_KEY is configured in env, attempt using Gemini API first
    if (geminiKey && geminiKey !== 'your_gemini_api_key_here') {
      console.log('Routing chatbot query to Gemini API...');
      
      const systemPrompt = "You are the संस्कृती Connect Bot, a warm, highly knowledgeable, and friendly AI assistant dedicated to preserving and promoting the rich cultural heritage, history, festivals, food, and traditions of Maharashtra.\n\n" +
                           "Guidelines:\n" +
                           "- Keep responses engaging, warm, and highly structured (using short paragraphs or bulleted lists for readability in a narrow chat window).\n" +
                           "- Use small Marathi terms/greetings like 'नमस्कार' (Namaskar) or 'जय महाराष्ट्र' (Jai Maharashtra) occasionally where appropriate.\n" +
                           "- Focus on authentic facts about Maharashtra's historic forts, Shivaji Maharaj's empire, popular traditional foods, arts (Lavani, Paithani sarees), and grand festivals.\n" +
                           "- If the user asks something completely unrelated to Maharashtra, gently guide them back by saying something like 'I specialize in the rich heritage and culture of Maharashtra. Let me tell you about...'.";

      // Format history + current message for Gemini v1beta multi-turn chat
      const contents = [];
      if (history && Array.isArray(history)) {
        // Take the last 5 messages to preserve memory without exceeding request size
        history.slice(-5).forEach(msg => {
          contents.push({
            role: msg.sender === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
          });
        });
      }

      // Add user's latest message
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`;

      const apiResponse = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: contents,
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          }
        })
      });

      if (apiResponse.ok) {
        const apiData = await apiResponse.json();
        if (apiData.candidates && apiData.candidates[0] && apiData.candidates[0].content && apiData.candidates[0].content.parts[0]) {
          const reply = apiData.candidates[0].content.parts[0].text;
          return res.status(200).json({ response: reply });
        }
      }
      
      console.warn("Gemini API call failed or returned empty response. Falling back to local DB...");
    }

    // Local Fallback: Database Keyword Lookup Mode
    const lowerMessage = message.trim().toLowerCase();

    // Query database for Q&A pairs
    const qas = await ChatbotQA.find({});

    // Find first Q&A where any keyword is a substring in the user message
    let matchedQA = null;
    for (const qa of qas) {
      const match = qa.keywords.some(kw => lowerMessage.includes(kw.toLowerCase()));
      if (match) {
        matchedQA = qa;
        break;
      }
    }


    if (matchedQA) {
      return res.status(200).json({ response: matchedQA.response });
    }

    // If no match found, log as unanswered and return default
    const newUnanswered = new UnansweredQuery({ query: message });
    await newUnanswered.save();

    const fallbackResponse = "I'm still learning! Right now, I can tell you about our festivals, heritage forts, foods, history, and rich culture. Feel free to explore our site for more!";
    return res.status(200).json({ response: fallbackResponse });
  } catch (error) {
    console.error('Error in chatbot endpoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
