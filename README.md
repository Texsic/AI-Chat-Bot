# AI Chat Bot

A command-line chatbot Mohammad built in 2024. It keeps the full conversation history and sends it to the OpenAI Chat Completions API on every turn, so the bot remembers context. Type `exit` to quit.

**Stack:** Node.js, OpenAI SDK, readline-sync, colors

## Run
Requires Node.js 18 or newer.
```bash
npm install
export OPENAI_API_KEY=your-key   # read from the environment only; never put it in a file
npm start
```
Optional: set `OPENAI_MODEL` to choose a different model (default `gpt-4o-mini`).
