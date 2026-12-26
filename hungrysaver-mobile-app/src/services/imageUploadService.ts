const IMGBB_API_KEY = '2790626512f8556a4df151f5c0a4acc0';
const IMGBB_API_URL = 'https://api.imgbb.com/1/upload';

export interface ImgBBResult {
  url: string;
  display_url: string;
  delete_url?: string;
}

/**
 * Upload an image URI (from Expo Image Picker) or base64 to ImgBB
 */
export const uploadImageToImgBB = async (imageUri: string): Promise<string> => {
  try {
    const formData = new FormData();
    
    // Extract filename from URI
    const filename = imageUri.split('/').pop() || 'upload.jpg';
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : 'image/jpeg';
    
    // React Native FormData format for local files
    // @ts-expect-error React Native FormData allows uri object
    formData.append('image', {
      uri: imageUri,
      name: filename,
      type: type,
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000); // 20s timeout

    const response = await fetch(`${IMGBB_API_URL}?key=${IMGBB_API_KEY}`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      console.warn('ImgBB upload error response:', errorText);
      throw new Error(`Upload failed with status ${response.status}`);
    }

    const data = await response.json();
    if (data.success && data.data?.url) {
      return data.data.url;
    }

    throw new Error(data.error?.message || 'Failed to upload image.');
  } catch (error: any) {
    console.error('Image upload failed:', error);
    if (error.name === 'AbortError') {
      throw new Error('Image upload timed out. Please check your internet connection.');
    }
    throw error;
  }
};
