// Basic CORS Setup Example (As per your prompt)

import express from 'express';
import cors from 'cors'; // Import the "cors" package

const app = express();

// Use CORS as middleware using app.use(cors()) before defining routes
app.use(cors());

// Define routes after CORS middleware
app.get('/api/test', (req, res) => {
  res.json({ message: 'CORS is working!' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Export for reference
export default app;