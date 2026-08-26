import { NextRequest, NextResponse } from 'next/server';
import {
  getGalleryData,
  saveGalleryData,
  uploadMedia,
  deleteMedia,
  generateId,
  isBlobConfigured,
  type GalleryImage,
  type GalleryVideo,
} from '@/lib/services/gallery';

// Simple auth check
function isAuthorized(request: NextRequest): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD || 'parasut2026';
  const authHeader = request.headers.get('x-admin-password');
  const cookieAuth = request.cookies.get('admin_auth')?.value;
  return authHeader === adminPassword || cookieAuth === adminPassword;
}

/**
 * GET /api/gallery — Returns gallery data (images + videos) and blob status
 */
export async function GET() {
  try {
    const data = await getGalleryData();
    const blobConfigured = isBlobConfigured();
    return NextResponse.json({ ...data, blobConfigured });
  } catch (error: any) {
    console.error('Gallery GET error:', error);
    return NextResponse.json({ error: error.message || 'Galeri verileri alınamadı' }, { status: 500 });
  }
}

/**
 * POST /api/gallery — Upload new media (multipart/form-data)
 *
 * Body (FormData):
 *   - file: File
 *   - type: 'image' | 'video'
 *   - categoryKey: string (for images)
 *   - alt: string (for images)
 *   - poster: string (optional, for videos — URL of poster image)
 */
export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const type = formData.get('type') as string;
    const categoryKey = formData.get('categoryKey') as string || 'air';
    const alt = formData.get('alt') as string || '';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Upload file to Vercel Blob
    const fileUrl = await uploadMedia(file);

    // Get current gallery data
    const gallery = await getGalleryData();

    if (type === 'video') {
      const poster = formData.get('poster') as string || '';
      const newVideo: GalleryVideo = {
        id: generateId('vid'),
        src: fileUrl,
        poster,
        order: gallery.videos.length + 1,
      };
      gallery.videos.push(newVideo);
    } else {
      const newImage: GalleryImage = {
        id: generateId('img'),
        src: fileUrl,
        categoryKey,
        alt: alt || file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
        order: gallery.images.length + 1,
      };
      gallery.images.push(newImage);
    }

    await saveGalleryData(gallery);

    return NextResponse.json({ success: true, gallery });
  } catch (error: any) {
    console.error('Gallery POST error:', error);
    return NextResponse.json({ error: error.message || 'Yükleme işlemi başarısız oldu' }, { status: 500 });
  }
}

/**
 * PUT /api/gallery — Update gallery data (reorder, edit alt/category)
 */
export async function PUT(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Yetkisiz erişim. Lütfen giriş yapın.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const gallery = await getGalleryData();

    switch (body.action) {
      case 'reorder': {
        const { type, orderedIds } = body;
        if (type === 'video') {
          gallery.videos = orderedIds.map((id: string, index: number) => {
            const vid = gallery.videos.find(v => v.id === id);
            return vid ? { ...vid, order: index + 1 } : null;
          }).filter(Boolean) as GalleryVideo[];
        } else {
          gallery.images = orderedIds.map((id: string, index: number) => {
            const img = gallery.images.find(i => i.id === id);
            return img ? { ...img, order: index + 1 } : null;
          }).filter(Boolean) as GalleryImage[];
        }
        break;
      }

      case 'update-item': {
        const { id, categoryKey, alt } = body;
        const img = gallery.images.find(i => i.id === id);
        if (img) {
          if (categoryKey !== undefined) img.categoryKey = categoryKey;
          if (alt !== undefined) img.alt = alt;
        }
        break;
      }

      case 'full-update': {
        if (body.images) gallery.images = body.images;
        if (body.videos) gallery.videos = body.videos;
        break;
      }

      default:
        return NextResponse.json({ error: 'Geçersiz işlem' }, { status: 400 });
    }

    await saveGalleryData(gallery);
    return NextResponse.json({ success: true, gallery });
  } catch (error: any) {
    console.error('Gallery PUT error:', error);
    return NextResponse.json({ error: error.message || 'Güncelleme işlemi başarısız oldu' }, { status: 500 });
  }
}

/**
 * DELETE /api/gallery — Delete a media item
 *
 * Body JSON: { id: string, type: 'image' | 'video' }
 */
export async function DELETE(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Yetkisiz erişim. Lütfen giriş yapın.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, type } = body;

    const gallery = await getGalleryData();

    if (type === 'video') {
      const video = gallery.videos.find(v => v.id === id);
      if (video) {
        await deleteMedia(video.src);
        gallery.videos = gallery.videos.filter(v => v.id !== id);
        // Re-order
        gallery.videos.forEach((v, idx) => { v.order = idx + 1; });
      }
    } else {
      const image = gallery.images.find(i => i.id === id);
      if (image) {
        await deleteMedia(image.src);
        gallery.images = gallery.images.filter(i => i.id !== id);
        // Re-order
        gallery.images.forEach((img, idx) => { img.order = idx + 1; });
      }
    }

    await saveGalleryData(gallery);
    return NextResponse.json({ success: true, gallery });
  } catch (error: any) {
    console.error('Gallery DELETE error:', error);
    return NextResponse.json({ error: error.message || 'Silme işlemi başarısız oldu' }, { status: 500 });
  }
}
