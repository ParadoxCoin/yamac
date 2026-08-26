import { put, del, list, head } from '@vercel/blob';

// =====================
// Types
// =====================
export interface GalleryImage {
  id: string;
  src: string;
  categoryKey: string;
  alt: string;
  order: number;
}

export interface GalleryVideo {
  id: string;
  src: string;
  poster: string;
  order: number;
}

export interface GalleryData {
  images: GalleryImage[];
  videos: GalleryVideo[];
  updatedAt: string;
}

// =====================
// Default gallery data (fallback when Blob is not configured)
// =====================
const DEFAULT_GALLERY: GalleryData = {
  images: [
    { id: 'img-1',  src: '/images/gallery/antalya-falezler-varyant-tandem.jpg',      categoryKey: 'air',           alt: 'Antalya Varyant Falezler üzerinde tandem paraşütü', order: 1 },
    { id: 'img-2',  src: '/images/gallery/antalya-tandem-ucus-1.jpg',                categoryKey: 'air',           alt: 'Antalya tandem yamaç paraşütü uçuşu', order: 2 },
    { id: 'img-3',  src: '/images/gallery/antalya-tandem-ucus-2.jpg',                categoryKey: 'air',           alt: 'Antalya tandem yamaç paraşütü deneyimi', order: 3 },
    { id: 'img-4',  src: '/images/gallery/antalya-tandem-ucus-3.jpg',                categoryKey: 'mediterranean', alt: 'Antalya Akdeniz üzerinde paraşüt uçuşu', order: 4 },
    { id: 'img-5',  src: '/images/gallery/antalya-tandem-ucus-4.jpg',                categoryKey: 'air',           alt: 'Antalya gökyüzünde tandem uçuş', order: 5 },
    { id: 'img-6',  src: '/images/gallery/antalya-tandem-ucus-5.jpg',                categoryKey: 'air',           alt: 'Antalya Falezler üzerinde hava fotoğrafı', order: 6 },
    { id: 'img-7',  src: '/images/gallery/antalya-tandem-ucus-6.jpg',                categoryKey: 'mediterranean', alt: 'Akdeniz manzaralı tandem paraşüt', order: 7 },
    { id: 'img-8',  src: '/images/gallery/antalya-tandem-ucus-7.jpg',                categoryKey: 'air',           alt: 'Antalya Varyant kalkış ve uçuş anı', order: 8 },
    { id: 'img-9',  src: '/images/gallery/antalya-varyant-kalkis-2.jpg',             categoryKey: 'takeoff',       alt: 'Konyaaltı Varyant kalkış pistinde hazırlık', order: 9 },
    { id: 'img-10', src: '/images/gallery/antalya-varyant-manzara.jpg',              categoryKey: 'takeoff',       alt: 'Antalya Varyant panoramik seyir terası manzarası', order: 10 },
    { id: 'img-11', src: '/images/gallery/varyant-kalkis-terasi.jpg',                categoryKey: 'takeoff',       alt: 'Antalya Varyant ahşap seyir terası kalkış alanı', order: 11 },
    { id: 'img-12', src: '/images/gallery/falezler-turkuaz-ucus.jpg',                categoryKey: 'mediterranean', alt: 'Falezler ve turkuaz Akdeniz üzerinde uçuş', order: 12 },
    { id: 'img-13', src: '/images/gallery/antalya-tandem-deneyim.jpg',               categoryKey: 'air',           alt: 'Antalya deniz manzaralı tandem paraşüt deneyimi', order: 13 },
    { id: 'img-14', src: '/images/gallery/antalya-yamac-parasutu-kalkis.jpg',        categoryKey: 'takeoff',       alt: 'Antalya yamaç paraşütü kalkış', order: 14 },
    { id: 'img-15', src: '/images/gallery/antalya-falezler-yamac-parasutu-hava.jpg', categoryKey: 'air',           alt: 'Antalya Falezler ve Konyaaltı sahil kuş bakışı', order: 15 },
    { id: 'img-16', src: '/images/gallery/antalya-yamac-parasutu-gunbatimi.jpg',     categoryKey: 'sunset',        alt: 'Antalya gün batımı yamaç paraşütü uçuşu', order: 16 },
  ],
  videos: [
    { id: 'vid-1', src: '/images/gallery/antalya-yamac-parasutu-video-1.mp4', poster: '/images/gallery/antalya-falezler-varyant-tandem.jpg', order: 1 },
    { id: 'vid-2', src: '/images/gallery/antalya-yamac-parasutu-video-2.mp4', poster: '/images/gallery/antalya-tandem-ucus-2.jpg', order: 2 },
    { id: 'vid-3', src: '/images/gallery/antalya-yamac-parasutu-video-3.mp4', poster: '/images/gallery/antalya-tandem-ucus-4.jpg', order: 3 },
  ],
  updatedAt: new Date().toISOString(),
};

const CONFIG_BLOB_PATH = 'gallery/config.json';

// =====================
// Gallery Service Functions
// =====================

/**
 * Check if Vercel Blob is configured
 */
export function isBlobConfigured(): boolean {
  return !!process.env.BLOB_READ_WRITE_TOKEN;
}

/**
 * Get gallery data from Vercel Blob, or return defaults
 */
export async function getGalleryData(): Promise<GalleryData> {
  if (!isBlobConfigured()) {
    return DEFAULT_GALLERY;
  }

  try {
    const blobs = await list({ prefix: CONFIG_BLOB_PATH });
    const configBlob = blobs.blobs.find(b => b.pathname === CONFIG_BLOB_PATH);

    if (!configBlob) {
      // No config yet — save defaults and return them
      await saveGalleryData(DEFAULT_GALLERY);
      return DEFAULT_GALLERY;
    }

    const response = await fetch(configBlob.url);
    const data: GalleryData = await response.json();
    return data;
  } catch (error) {
    console.error('Error reading gallery config from Blob:', error);
    return DEFAULT_GALLERY;
  }
}

/**
 * Save gallery data (metadata) to Vercel Blob
 */
export async function saveGalleryData(data: GalleryData): Promise<void> {
  if (!isBlobConfigured()) {
    throw new Error('Bulut depolama bağlantısı bulunamadı.');
  }

  const updatedData = { ...data, updatedAt: new Date().toISOString() };

  // Delete old config if exists
  try {
    const blobs = await list({ prefix: CONFIG_BLOB_PATH });
    for (const blob of blobs.blobs) {
      if (blob.pathname === CONFIG_BLOB_PATH) {
        await del(blob.url);
      }
    }
  } catch {
    // ignore — may not exist
  }

  try {
    await put(CONFIG_BLOB_PATH, JSON.stringify(updatedData, null, 2), {
      access: 'public',
      contentType: 'application/json',
    });
  } catch (error: any) {
    if (error?.message?.toLowerCase().includes('private') || error?.message?.toLowerCase().includes('access')) {
      throw new Error("Depolama alanı 'Private (Özel)' olarak açılmış. Web sitesinde fotoğrafların görünmesi için Vercel panelinizden Blob oluştururken 'Public' seçmeniz gerekmektedir.");
    }
    throw error;
  }
}

/**
 * Upload a media file (photo/video) to Vercel Blob
 */
export async function uploadMedia(file: File, folder: string = 'gallery/media'): Promise<string> {
  if (!isBlobConfigured()) {
    throw new Error('Bulut depolama bağlantısı bulunamadı.');
  }

  const timestamp = Date.now();
  const safeName = file.name
    .toLowerCase()
    .replace(/[^a-z0-9.-]/g, '-')
    .replace(/-+/g, '-');
  const path = `${folder}/${timestamp}-${safeName}`;

  try {
    const blob = await put(path, file, {
      access: 'public',
      contentType: file.type,
    });
    return blob.url;
  } catch (error: any) {
    if (error?.message?.toLowerCase().includes('private') || error?.message?.toLowerCase().includes('access')) {
      throw new Error("Depolama alanı 'Private (Özel)' olarak açılmış. Web sitesinde fotoğrafların görünmesi için Vercel panelinizden Blob oluştururken 'Public' seçmeniz gerekmektedir.");
    }
    throw error;
  }
}

/**
 * Delete a media file from Vercel Blob
 */
export async function deleteMedia(url: string): Promise<void> {
  if (!isBlobConfigured()) {
    throw new Error('Bulut depolama bağlantısı bulunamadı.');
  }

  // Only delete blob URLs, not local /images/ paths
  if (url.startsWith('http') && url.includes('blob')) {
    try {
      await del(url);
    } catch (error: any) {
      console.warn('Media deletion note:', error?.message);
    }
  }
}

/**
 * Generate a unique ID
 */
export function generateId(prefix: string = 'item'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
}

export { DEFAULT_GALLERY };
