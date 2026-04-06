import ImageKit from '@imagekit/nodejs';
import fs from 'fs';
import path from 'path';

const hasImageKitKeys =
  Boolean(process.env.IMAGEKIT_PUBLIC_KEY) &&
  Boolean(process.env.IMAGEKIT_PRIVATE_KEY) &&
  Boolean(process.env.IMAGEKIT_URL_ENDPOINT);

let imageKitInstance;
if (hasImageKitKeys) {
  imageKitInstance = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
  });
}

const ensureVideosDir = () => {
  const videosDir = path.join(process.cwd(), 'videos');
  if (!fs.existsSync(videosDir)) {
    fs.mkdirSync(videosDir, { recursive: true });
  }
  return videosDir;
};

const uploadFile = async (file, fileName) => {
  if (hasImageKitKeys && imageKitInstance) {
    const result = await imageKitInstance.upload({
      file: file,
      fileName: fileName,
    });
    return result;
  }

  // Fallback: store locally under /videos and return a local path url
  const videosDir = ensureVideosDir();
  const filePath = path.join(videosDir, fileName);
  await fs.promises.writeFile(filePath, file);

  return {
    url: `/videos/${fileName}`,
    path: filePath,
  };
};

export default { uploadFile };
