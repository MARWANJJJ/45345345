// backend.js - Vercel Serverless Function
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

// إنشاء الجدول
async function initDb() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS videos (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                video_id VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
    } catch (e) {
        console.error(e);
    }
}

initDb();

// Handler
module.exports = async (req, res) => {
    // CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        // GET /api/videos
        if (req.method === 'GET') {
            const result = await pool.query(
                'SELECT id, title, video_id, created_at FROM videos ORDER BY created_at DESC'
            );
            return res.status(200).json(result.rows);
        }

        // POST /api/videos
        if (req.method === 'POST') {
            const { title, videoId } = req.body;
            if (!title || !videoId) {
                return res.status(400).json({ error: 'Required' });
            }
            
            const result = await pool.query(
                'INSERT INTO videos (title, video_id) VALUES ($1, $2) RETURNING *',
                [title, videoId]
            );
            return res.status(201).json(result.rows[0]);
        }

        // DELETE /api/videos/:id
        if (req.method === 'DELETE') {
            const id = req.query.id;
            if (!id) {
                return res.status(400).json({ error: 'ID required' });
            }
            
            const result = await pool.query(
                'DELETE FROM videos WHERE id = $1 RETURNING *',
                [id]
            );
            
            if (result.rowCount === 0) {
                return res.status(404).json({ error: 'Not found' });
            }
            
            return res.status(200).json({ message: 'Deleted' });
        }

        return res.status(405).json({ error: 'Method not allowed' });

    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({ error: error.message });
    }
};