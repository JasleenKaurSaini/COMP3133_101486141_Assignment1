const cloudinary = require('cloudinary').v2;
require('dotenv').config();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadImage = async (base64Image) => {
    try {
        if (!base64Image.startsWith('data:image')) {
            return base64Image;
        }

        const result = await cloudinary.uploader.upload(base64Image, {
            folder: 'comp3133_assignment1_employees',
        });
        return result.secure_url;
    } catch (error) {
        console.error('Error uploading image to Cloudinary:', error);
        throw new Error('Image upload failed');
    }
};

module.exports = {
    uploadImage,
};
