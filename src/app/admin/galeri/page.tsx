'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  Upload, Trash2, GripVertical, ChevronUp, ChevronDown,
  Save, Camera, Film, Loader2, Check, X, Edit3, ImageIcon
} from 'lucide-react';

interface GalleryImage {
  id: string;
  src: string;
  categoryKey: string;
  alt: string;
  order: number;
}

interface GalleryVideo {
  id: string;
  src: string;
  poster: string;
  order: number;
}

interface GalleryData {
  images: GalleryImage[];
  videos: GalleryVideo[];
  updatedAt: string;
}

const CATEGORY_OPTIONS = [
  { key: 'takeoff', label: '🛫 Kalkış' },
  { key: 'air', label: '🪂 Havada' },
  { key: 'mediterranean', label: '🌊 Akdeniz' },
  { key: 'landing', label: '🏖️ İniş' },
  { key: 'sunset', label: '🌅 Gün Batımı' },
];

export default function AdminGalleryPage() {
  const [gallery, setGallery] = useState<GalleryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadType, setUploadType] = useState<'image' | 'video'>('image');
  const [uploadCategory, setUploadCategory] = useState('air');
  const [uploadAlt, setUploadAlt] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'images' | 'videos'>('images');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const adminPassword = typeof window !== 'undefined' 
    ? document.cookie.split('; ').find(c => c.startsWith('admin_auth='))?.split('=')[1] || ''
    : '';

  // Fetch gallery data
  useEffect(() => {
    fetchGallery();
  }, []);

  async function fetchGallery() {
    try {
      const res = await fetch('/api/gallery');
      const data = await res.json();
      setGallery(data);
    } catch (error) {
      showMessage('error', 'Galeri verisi yüklenemedi');
    } finally {
      setLoading(false);
    }
  }

  function showMessage(type: 'success' | 'error', text: string) {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  }

  // Upload file
  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', uploadType);
      formData.append('categoryKey', uploadCategory);
      formData.append('alt', uploadAlt || file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '));

      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'x-admin-password': adminPassword },
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Yükleme başarısız');
      }

      const data = await res.json();
      setGallery(data.gallery);
      setUploadAlt('');
      showMessage('success', `${uploadType === 'video' ? 'Video' : 'Fotoğraf'} başarıyla yüklendi!`);
    } catch (error: any) {
      showMessage('error', error.message || 'Yükleme başarısız oldu');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  // Delete item
  async function handleDelete(id: string, type: 'image' | 'video') {
    if (!confirm('Bu öğeyi silmek istediğinize emin misiniz?')) return;

    try {
      const res = await fetch('/api/gallery', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword,
        },
        body: JSON.stringify({ id, type }),
      });

      if (!res.ok) throw new Error('Silme başarısız');

      const data = await res.json();
      setGallery(data.gallery);
      showMessage('success', 'Öğe başarıyla silindi');
    } catch (error) {
      showMessage('error', 'Silme işlemi başarısız oldu');
    }
  }

  // Move item up/down
  function moveItem(type: 'image' | 'video', id: string, direction: 'up' | 'down') {
    if (!gallery) return;

    const items = type === 'video' ? [...gallery.videos] : [...gallery.images];
    const idx = items.findIndex(i => i.id === id);
    if (idx < 0) return;

    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= items.length) return;

    [items[idx], items[swapIdx]] = [items[swapIdx], items[idx]];
    items.forEach((item, i) => { item.order = i + 1; });

    setGallery({
      ...gallery,
      [type === 'video' ? 'videos' : 'images']: items,
    });
  }

  // Save order changes
  async function handleSaveOrder(type: 'image' | 'video') {
    if (!gallery) return;

    setSaving(true);
    try {
      const items = type === 'video' ? gallery.videos : gallery.images;
      const orderedIds = items.map(i => i.id);

      const res = await fetch('/api/gallery', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword,
        },
        body: JSON.stringify({ action: 'reorder', type, orderedIds }),
      });

      if (!res.ok) throw new Error('Kaydetme başarısız');

      showMessage('success', 'Sıralama kaydedildi!');
    } catch (error) {
      showMessage('error', 'Sıralama kaydedilemedi');
    } finally {
      setSaving(false);
    }
  }

  // Update item (category/alt)
  async function handleUpdateItem(id: string, updates: { categoryKey?: string; alt?: string }) {
    try {
      const res = await fetch('/api/gallery', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword,
        },
        body: JSON.stringify({ action: 'update-item', id, ...updates }),
      });

      if (!res.ok) throw new Error('Güncelleme başarısız');

      const data = await res.json();
      setGallery(data.gallery);
      setEditingId(null);
      showMessage('success', 'Güncellendi!');
    } catch (error) {
      showMessage('error', 'Güncelleme başarısız oldu');
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-[#4A9FD9]" />
        <span className="ml-3 text-gray-600">Galeri yükleniyor...</span>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1D3A]">📸 Galeri Yönetimi</h1>
          <p className="text-gray-500 text-sm mt-1">
            Fotoğraf ve videoları yükleyin, silin, sıralayın. Toplam: {gallery?.images.length || 0} fotoğraf, {gallery?.videos.length || 0} video
          </p>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div className={`mb-6 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 ${
          message.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {message.type === 'success' ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
          {message.text}
        </div>
      )}

      {/* Upload Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-8">
        <h2 className="text-lg font-bold text-[#0B1D3A] mb-4 flex items-center gap-2">
          <Upload className="w-5 h-5 text-[#4A9FD9]" />
          Yeni Medya Yükle
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tür</label>
            <select
              value={uploadType}
              onChange={(e) => setUploadType(e.target.value as 'image' | 'video')}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#4A9FD9] focus:border-transparent"
            >
              <option value="image">📷 Fotoğraf</option>
              <option value="video">🎬 Video</option>
            </select>
          </div>

          {/* Category (images only) */}
          {uploadType === 'image' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#4A9FD9] focus:border-transparent"
              >
                {CATEGORY_OPTIONS.map(cat => (
                  <option key={cat.key} value={cat.key}>{cat.label}</option>
                ))}
              </select>
            </div>
          )}

          {/* Alt text */}
          {uploadType === 'image' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alt Metin (SEO)</label>
              <input
                type="text"
                value={uploadAlt}
                onChange={(e) => setUploadAlt(e.target.value)}
                placeholder="Fotoğraf açıklaması"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#4A9FD9] focus:border-transparent"
              />
            </div>
          )}

          {/* File Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Dosya Seç</label>
            <div className="relative">
              <input
                type="file"
                ref={fileInputRef}
                accept={uploadType === 'video' ? 'video/*' : 'image/*'}
                onChange={handleUpload}
                disabled={uploading}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:bg-[#4A9FD9] file:text-white file:text-xs file:font-bold file:cursor-pointer hover:file:bg-[#3b8bc4] disabled:opacity-50"
              />
              {uploading && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-xl">
                  <Loader2 className="w-5 h-5 animate-spin text-[#4A9FD9]" />
                  <span className="ml-2 text-sm text-gray-600">Yükleniyor...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('images')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'images'
              ? 'bg-[#0B1D3A] text-white shadow-md'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <Camera className="w-4 h-4" />
          Fotoğraflar ({gallery?.images.length || 0})
        </button>
        <button
          onClick={() => setActiveTab('videos')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === 'videos'
              ? 'bg-[#0B1D3A] text-white shadow-md'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <Film className="w-4 h-4" />
          Videolar ({gallery?.videos.length || 0})
        </button>

        {/* Save Order Button */}
        <button
          onClick={() => handleSaveOrder(activeTab === 'videos' ? 'video' : 'image')}
          disabled={saving}
          className="ml-auto flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold transition-all disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Sıralamayı Kaydet
        </button>
      </div>

      {/* Images List */}
      {activeTab === 'images' && (
        <div className="space-y-3">
          {gallery?.images
            .sort((a, b) => a.order - b.order)
            .map((img, idx) => (
              <div
                key={img.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                {/* Order & Grip */}
                <div className="flex flex-col items-center gap-1 text-gray-400">
                  <GripVertical className="w-5 h-5" />
                  <span className="text-xs font-bold text-gray-500">#{idx + 1}</span>
                </div>

                {/* Thumbnail */}
                <div className="relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    unoptimized={img.src.startsWith('http')}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  {editingId === img.id ? (
                    <EditForm
                      image={img}
                      onSave={(updates) => handleUpdateItem(img.id, updates)}
                      onCancel={() => setEditingId(null)}
                    />
                  ) : (
                    <>
                      <p className="text-sm font-medium text-gray-800 truncate">{img.alt}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md font-medium">
                          {CATEGORY_OPTIONS.find(c => c.key === img.categoryKey)?.label || img.categoryKey}
                        </span>
                        <span className="text-xs text-gray-400 truncate">{img.src.split('/').pop()}</span>
                      </div>
                    </>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => moveItem('image', img.id, 'up')}
                    disabled={idx === 0}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
                    title="Yukarı Taşı"
                  >
                    <ChevronUp className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => moveItem('image', img.id, 'down')}
                    disabled={idx === (gallery?.images.length || 0) - 1}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
                    title="Aşağı Taşı"
                  >
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => setEditingId(editingId === img.id ? null : img.id)}
                    className="p-2 rounded-lg hover:bg-blue-50 transition-colors"
                    title="Düzenle"
                  >
                    <Edit3 className="w-4 h-4 text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(img.id, 'image')}
                    className="p-2 rounded-lg hover:bg-red-50 transition-colors"
                    title="Sil"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ))}

          {(!gallery?.images || gallery.images.length === 0) && (
            <div className="text-center py-16 text-gray-400">
              <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Henüz fotoğraf yok. Yukarıdan yeni fotoğraf yükleyin.</p>
            </div>
          )}
        </div>
      )}

      {/* Videos List */}
      {activeTab === 'videos' && (
        <div className="space-y-3">
          {gallery?.videos
            .sort((a, b) => a.order - b.order)
            .map((vid, idx) => (
              <div
                key={vid.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col items-center gap-1 text-gray-400">
                  <GripVertical className="w-5 h-5" />
                  <span className="text-xs font-bold text-gray-500">#{idx + 1}</span>
                </div>

                {/* Video Poster */}
                <div className="relative w-28 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-black">
                  {vid.poster ? (
                    <Image
                      src={vid.poster}
                      alt="Video poster"
                      fill
                      className="object-cover"
                      unoptimized={vid.poster.startsWith('http')}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-white">
                      <Film className="w-6 h-6" />
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-l-[8px] border-l-[#0B1D3A] border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent ml-1" />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{vid.src.split('/').pop()}</p>
                  <span className="text-xs text-gray-400">Video #{vid.order}</span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => moveItem('video', vid.id, 'up')}
                    disabled={idx === 0}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
                  >
                    <ChevronUp className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => moveItem('video', vid.id, 'down')}
                    disabled={idx === (gallery?.videos.length || 0) - 1}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
                  >
                    <ChevronDown className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(vid.id, 'video')}
                    className="p-2 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ))}

          {(!gallery?.videos || gallery.videos.length === 0) && (
            <div className="text-center py-16 text-gray-400">
              <Film className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Henüz video yok. Yukarıdan yeni video yükleyin.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// =====================
// Inline Edit Form component
// =====================
function EditForm({
  image,
  onSave,
  onCancel,
}: {
  image: GalleryImage;
  onSave: (updates: { categoryKey?: string; alt?: string }) => void;
  onCancel: () => void;
}) {
  const [categoryKey, setCategoryKey] = useState(image.categoryKey);
  const [alt, setAlt] = useState(image.alt);

  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        value={alt}
        onChange={(e) => setAlt(e.target.value)}
        className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#4A9FD9] focus:border-transparent"
        placeholder="Alt metin (SEO açıklaması)"
      />
      <select
        value={categoryKey}
        onChange={(e) => setCategoryKey(e.target.value)}
        className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#4A9FD9] focus:border-transparent"
      >
        {CATEGORY_OPTIONS.map(cat => (
          <option key={cat.key} value={cat.key}>{cat.label}</option>
        ))}
      </select>
      <button
        onClick={() => onSave({ categoryKey, alt })}
        className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors"
      >
        <Check className="w-4 h-4" />
      </button>
      <button
        onClick={onCancel}
        className="p-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
