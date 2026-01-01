import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

// For __dirname equivalent in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Local storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../uploads')); // uploads folder
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const name = file.fieldname + '-' + Date.now() + ext;
        cb(null, name);
    }
});

// File filter
const fileFilter = (allowedTypes) => (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Unsupported file type'), false);
    }
};

// Max file size (optional, default 5MB)
const maxSize = (sizeInMB) => {
    return sizeInMB * 1024 * 1024;
};

export const upload = (options = {}) => {
    const { allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'], maxFileSize = 5 } = options;

    return multer({
        storage,
        fileFilter: fileFilter(allowedTypes),
        limits: { fileSize: maxSize(maxFileSize) }
    });
};
