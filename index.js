import openai from './open-ai.js';
import readlineSync from 'readline-sync';
import colors from 'colors';

const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

async function main() {
    console.log(colors.bold.green('Welcome to the Chatbot Program!'));
    console.log(colors.bold.green('Start chatting with the bot. Type "exit" to quit.'));

    const messages = []; // full conversation history sent on every turn

    while (true) {
        const userInput = readlineSync.question(colors.yellow('You: '));

        if (userInput.trim().toLowerCase() === 'exit') {
            console.log(colors.green('Bot: ') + 'Goodbye!');
            return;
        }

        messages.push({ role: 'user', content: userInput });

        try {
            const completion = await openai.chat.completions.create({
                model: MODEL,
                messages,
            });

            const reply = completion.choices[0].message.content;
            console.log(colors.green('Bot: ') + reply);
            messages.push({ role: 'assistant', content: reply });
        } catch (error) {
            messages.pop(); // drop the unanswered message so history stays consistent
            console.error(colors.red(`Error: ${error.message}`));
        }
    }
}

main();
