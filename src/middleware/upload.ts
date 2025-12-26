import multer from 'multer';
import path from 'path';
import crypto from 'node:crypto';

// Configura onde salvar e com qual nome
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Certifique-se de criar a pasta "uploads" na raiz
  },
  filename: (req, file, cb) => {
    // Cria um nome único: hash + timestamp + extensão
    const fileHash = crypto.randomBytes(10).toString('hex');
    const fileName = `${fileHash}-${Date.now()}${path.extname(file.originalname)}`;
    
    cb(null, fileName);
  }
});

export const upload = multer({ storage });