import Compressor from 'compressorjs';

export const dataURLtoBlob = async (dataURL: string): Promise<Blob | null> => {
  try {
    const arr = dataURL.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    
    return new Blob([u8arr], { type: mime });
  } catch (error) {
    console.error('Error converting dataURL to Blob:', error);
    return null;
  }
};

export const compressImage = (file: Blob): Promise<Blob | null> => {
  return new Promise((resolve) => {
    new Compressor(file, {
      quality: 0.6,
      maxWidth: 768,
      maxHeight: 768,
      convertSize: 4000000, // 4MB max
      success(result) {
        if (result.size > 4000000) {
          resolve(null); // Image still too large after compression
        } else {
          resolve(result);
        }
      },
      error(err) {
        console.error('Error compressing image:', err);
        resolve(null);
      },
    });
  });
};