import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function handler(req, res) {
    const {lang = "en"} = req.query;

    const quotes = await prisma.quote.findMany({
        where : {lang}
    });

    if (quotes.length === 0){
        return res.status(404).json({error: "No quotes found"});
    }

    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    res.status(200).json(randomQuote);
}