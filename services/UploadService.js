import cloudinary from '../config/cloudinary.js';
import fs from 'fs';

export const uploadToCloudinary = async (filePath, folder = 'app') => {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder
        });

        // Optional: delete local file after upload
        fs.unlinkSync(filePath);

        return result; // contains url, public_id, etc.
    } catch (err) {
        throw new Error(`Cloudinary upload failed: ${err.message}`);
    }
};
