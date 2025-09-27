
const URL_EXPIRATION_SECONDS = 300
import { readFile } from "node:fs/promises";
import {
  PutObjectCommand,
  S3Client,
  S3ServiceException,
} from '@aws-sdk/client-s3'

const getUploadURL = async function(filePath) {
    let bucketName, key;
    const client = new S3Client({});
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: await readFile(filePath),
    });
  
    try {
      const response = await client.send(command);
      console.log(response);
    } catch (caught) {
      if (
        caught instanceof S3ServiceException &&
        caught.name === "EntityTooLarge"
      ) {
        console.error(
          `Error from S3 while uploading object to ${bucketName}. \
  The object was too large. To upload objects larger than 5GB, use the S3 console (160GB max) \
  or the multipart upload API (5TB max).`,
        );
      } else if (caught instanceof S3ServiceException) {
        console.error(
          `Error from S3 while uploading object to ${bucketName}.  ${caught.name}: ${caught.message}`,
        );
      } else {
        throw caught;
      }
    }
}

export const uploadImageTos3 = (req, res) => {
  console.log("Imga upload to s3")
    if(!req){  
      console.log("Imga upload to28237823")
      return res.status(400).send({ error: "No request object provided" });
    }
    else {
      // Assuming you have some logic here to handle the image upload to S3
      // For example:
      // const image = req.file; // Assuming you're using multer or similar middleware
      // const result = await s3.upload({ Bucket: 'your-bucket-name', Key: image.originalname, Body: image.buffer }).promise();
      
      // Simulating a successful upload respons
      if (!req.files) {
          return res.status(400).send({ error: "No file uploaded" });
      }
      getUploadURL(req.files[0].originalname)
      return res.status(200).send({ message: "Image uploaded successfully" });
    }
}