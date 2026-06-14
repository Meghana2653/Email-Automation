require('dotenv').config({ path: '.env.local' });
console.log("OPENAI_API_KEY length:", process.env.OPENAI_API_KEY ? process.env.OPENAI_API_KEY.length : "undefined");
console.log("ANTHROPIC_API_KEY length:", process.env.ANTHROPIC_API_KEY ? process.env.ANTHROPIC_API_KEY.length : "undefined");
