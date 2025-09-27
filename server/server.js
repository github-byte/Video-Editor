import express from 'express';
import bodyParser from 'body-parser';
import ImgUpload from './img-upload/index.js';

const app = express();
const PORT = process.env.PORT || 3000;
const router = express.Router();

// Middleware
app.use(express.json(false));
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({extended: false}));

app.use('/video-upload', ImgUpload)

// Routes
app.get('/', (req, res) => {
    res.send('Welcome to the Video Edit Server!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});