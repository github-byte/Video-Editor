import { uploadImageTos3 } from "./img.utils.js";
import {Router as expressRouter} from 'express';
import multer from 'multer';
const router = expressRouter();
const upload = multer();
router.post('/', upload.any(), (req, res) => {
    console.log("Image upload route initialized", req.body, req.files);
    uploadImageTos3(req, res)
});

export default router;

