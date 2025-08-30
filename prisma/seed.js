const { PrismaClient } = require("@prisma/client")
const prisma = new PrismaClient();

async function main(){
    await prisma.quote.createMany({
         data: [
        { text: "The best way to get started is to quit talking and begin doing.", lang: "en" },
        { text: "Dream big and dare to fail.", lang: "en" },
        { text: "जो बीत गया सो बीत गया, आने वाला सुनहरा समय है।", lang: "hi" },
        { text: "कड़ी मेहनत सफलता की चाबी है।", lang: "hi" },
        { text: "Le succès n'est pas la clé du bonheur. Le bonheur est la clé du succès.", lang: "fr" },
        { text: "La vida es un viaje, disfrútalo.", lang: "es" },
        { text: "The best way to predict the future is to invent it.", lang: "en" },
        { text: "Don't watch the clock; do what it does. Keep going.", lang: "en" },
        { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", lang: "en" },
        { text: "Happiness is not something ready made. It comes from your own actions.", lang: "en" },
        { text: "सपने वो नहीं जो हम सोते वक्त देखते हैं, सपने वो हैं जो हमें सोने नहीं देते।", lang: "hi" },
        { text: "संघर्ष जितना कठिन होगा, जीत उतनी ही शानदार होगी।", lang: "hi" },
        { text: "अगर मेहनत आदत बन जाए तो सफलता मजबूरी बन जाती है।", lang: "hi" },
        { text: "हर दिन एक नई शुरुआत है।", lang: "hi" },
        { text: "Rien n'est impossible, le mot lui-même dit 'je suis possible'.", lang: "fr" },
        { text: "Fais de ta vie un rêve, et d'un rêve, une réalité.", lang: "fr" },
        { text: "La persévérance est la clé du succès.", lang: "fr" },
        { text: "Chaque jour est une nouvelle chance de briller.", lang: "fr" },
        { text: "El éxito es la suma de pequeños esfuerzos repetidos día tras día.", lang: "es" },
        { text: "La única forma de hacer un gran trabajo es amar lo que haces.", lang: "es" },
        { text: "Nunca es tarde para ser lo que podrías haber sido.", lang: "es" },
        { text: "El fracaso es simplemente la oportunidad de comenzar de nuevo.", lang: "es" },

        ]
    });
}

main().finally(async () => await prisma.$disconnect());