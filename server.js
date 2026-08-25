import express from 'express';
import { dirname } from "path";
import { fileURLToPath } from "url";
import axios from 'axios';

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

const NEWS_API_KEY = process.env.NEWS_API_KEY;

if (!NEWS_API_KEY) {
    console.error("Missing NEWS_API_KEY. Copy .env.example to .env and add your key.");
    process.exit(1);
}


app.get('/', (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get('/news', async (req, res) => {
    try {
        const response = await axios.get('https://newsapi.org/v2/everything', {
            params: {
                q: req.query.q || 'bitcoin',
                page: req.query.page || 1,
                apiKey: NEWS_API_KEY,
            },
        });
        res.json(response.data);
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: error.response?.data?.message || error.message,
        });
    }
});


app.get('/applenews', async (req, res) => {
    try {
        const response = await axios.get('https://newsapi.org/v2/everything', {
            params: {
                q: req.query.q || 'apple',
                apiKey: NEWS_API_KEY,
            }
        });
        res.json(response.data);
    }
    catch (error) {
        console.error(error.response?.data || error.message);
        res.status(error.response?.status || 500).json({
            error: error.response?.data?.message || error.message,
        });
    }
        });

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
