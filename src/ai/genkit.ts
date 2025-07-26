import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI({apiKey: "AIzaSyDpgzaL6N2lXnZoxCJfZWfsoELp6jB5XDU"})],
  model: 'googleai/gemini-2.0-flash',
});