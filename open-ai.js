import OpenAI from 'openai';

if (!process.env.OPENAI_API_KEY) {
    console.error('Set the OPENAI_API_KEY environment variable before running the chatbot.');
    process.exit(1);
}

// The SDK reads OPENAI_API_KEY from the environment.
const openai = new OpenAI();

export default openai;
