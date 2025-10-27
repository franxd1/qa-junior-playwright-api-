import dotenv from 'dotenv'

dotenv.config();

export const BASE_URL = process.env.API_BASE_URL!;
export const TOKEN = process.env.API_TOKEN!;