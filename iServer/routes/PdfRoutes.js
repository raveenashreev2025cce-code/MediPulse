

import express from 'express';
import upload from '../middlewares/uploadMiddleware.js';
import { PDFParse } from 'pdf-parse';
import chunkText from '../utils/textchunker.js';
import generateEmbeddings from '../utils/generateEmbeddings.js';

const router = express.Router();

router.post('/upload', upload.single('file'), async (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            message: 'Please upload a PDF file'
        });
    }

    let parser;

    try {

        parser = new PDFParse({
            data: req.file.buffer
        });

        const result = await parser.getText();

        const chunks = chunkText(result.text);

        if (chunks.length === 0) {
            return res.status(400).json({
                message: 'No text found in PDF'
            });
        }

        const embedding = await generateEmbeddings(chunks[0]);

        res.status(200).json({
            message: 'PDF text extracted and embeddings generated successfully',
            fileName: req.file.originalname,
            totalPages: result.total,
            totalChunks: chunks.length,
            embeddingDimensions: embedding.length
        });

    } catch (error) {

        console.error('PDF processing error:', error);

        res.status(500).json({
            message: 'PDF processing failed',
            error: error.message
        });

    } finally {

        if (parser) {
            await parser.destroy();
        }

    }

});

export default router;


/*import express from 'express';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.post('/upload', upload.single('file'), (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            message: 'Please upload a PDF file'
        });
    }

    res.status(200).json({
        message: 'PDF uploaded successfully',
        fileName: req.file.originalname,
        size: req.file.size
    });

});

export default router;*/
