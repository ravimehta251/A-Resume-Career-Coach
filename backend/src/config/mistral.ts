import { Mistral } from '@mistralai/mistralai';
import { env } from './env.js';

const mistralClient = env.mistralApiKey ? new Mistral({ apiKey: env.mistralApiKey }) : null;

export const getMistralClient = () => {
  if (!mistralClient) {
    throw new Error('Mistral API key is missing');
  }
  return mistralClient;
};

export const getMistralModel = () => env.mistralModel;
