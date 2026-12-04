import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim()

export const http = axios.create({
  baseURL: configuredApiUrl || 'http://localhost:3000',
})