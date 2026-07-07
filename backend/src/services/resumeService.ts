import pdfParse from 'pdf-parse';
import streamifier from 'streamifier';
import { cloudinary } from '../config/cloudinary.js';
import { ApiError } from '../utils/apiError.js';

export const extractTextFromPdf = async (buffer: Buffer): Promise<string> => {
  const data = await pdfParse(buffer);
  return data.text;
};

export const uploadBufferToCloudinary = async (buffer: Buffer, fileName: string): Promise<string> => {
  if (!cloudinary.config().cloud_name) {
    throw new ApiError(500, 'Cloudinary is not configured');
  }

  return await new Promise<string>((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'ai-resume-career-coach',
        resource_type: 'raw',
        public_id: `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9]/g, '-')}`
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error('Cloudinary upload failed'));
          return;
        }

        resolve(result.secure_url);
      }
    );

    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
};
