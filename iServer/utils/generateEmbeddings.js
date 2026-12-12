
import openai from '../configuration/openai.js';

const generateEmbeddings = async (text) => {

    const response = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: text
    });

    return response.data[0].embedding;
};

export default generateEmbeddings;
