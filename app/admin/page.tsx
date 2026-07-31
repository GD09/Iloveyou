'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'counter' | 'gallery' | 'promises' | 'letter'>('counter');
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    passcode: '2602',
    startDate: '2024-02-14',
    showGallery: true,
    galleryPhotos: [] as Array<{ id: number; url: string; caption: string; date: string; location: string }>,
    finalLetter: '',
    promises: [] as Array<{ id: number; title: string; promise: string }>,
  });

  useEffect(() => {
    setIsMounted(true);
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setFormData((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {});
  }, []);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-[#FFF8FC] flex items-center justify-center">
        <div className="text-[#6A1B9A] font-serif italic text-lg">Loading Admin Panel...</div>
      </div>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus(null);
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (result.success) {
        setSaveStatus('✅ Content updated successfully!');
      } else {
        setSaveStatus('❌ Error saving content.');
      }
    } catch {
      setSaveStatus('❌ Failed to connect to API.');
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveStatus(null), 4000);
    }
  };

  const addPhoto = () => {
    const newId = formData.galleryPhotos.length ? Math.max(...formData.galleryPhotos.map((p) => p.id)) + 1 : 1;
    setFormData({
      ...formData,
      galleryPhotos: [
        ...formData.galleryPhotos,
        {
          id: newId,
          url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80',
          caption: 'New Memory ❤️',
          date: 'Today',
          location: 'Our Favorite Spot',
        },
      ],
    });
  };

  const deletePhoto = (id: number) => {
    setFormData({
      ...formData,
      galleryPhotos: formData.galleryPhotos.filter((p) => p.id !== id),
    });
  };

  return (
    <div className="min-h-screen bg-[#FFF8FC] text-[#222222] p-6 md:p-12" suppressHydrationWarning>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-pink-200">
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#6A1B9A]">
              Love Story CMS Admin
            </h1>
            <p className="text-sm text-[#222222]/70 mt-1">
              Customize website settings, photos, lock passcode, and gallery visibility.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="px-4 py-2 rounded-full glass-panel text-xs font-semibold text-[#FF4D8D] hover:bg-pink-100/50 transition-colors"
            >
              View Live Website ↗
            </Link>

            <button
              onClick={handleSave}
              disabled={isSaving}
              suppressHydrationWarning
              className="px-6 py-2.5 rounded-full bg-[#FF4D8D] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:bg-[#FF7EB3] active:scale-95 transition-all cursor-pointer"
            >
              {isSaving ? 'Saving...' : 'Save Changes 💾'}
            </button>
          </div>
        </div>

        {saveStatus && (
          <div className="mb-6 p-4 rounded-xl bg-pink-100 text-[#6A1B9A] font-semibold text-sm text-center border border-pink-300">
            {saveStatus}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(['counter', 'gallery', 'promises', 'letter'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              suppressHydrationWarning
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#6A1B9A] text-white shadow-md'
                  : 'glass-panel text-[#222222]/70 hover:bg-pink-100/40'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab 1: Lock & Counter Settings */}
        {activeTab === 'counter' && (
          <div className="glass-panel rounded-3xl p-8 border border-white/80 space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#6A1B9A]">
              Lock Screen & Counter Settings
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-gray-600 mb-2">
                  Secret Lock Screen Passcode (4 Digits)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={formData.passcode}
                  onChange={(e) => setFormData({ ...formData, passcode: e.target.value })}
                  suppressHydrationWarning
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-pink-200 text-sm font-mono text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF4D8D]"
                  placeholder="2602"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-gray-600 mb-2">
                  Relationship Start Date (YYYY-MM-DD)
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  suppressHydrationWarning
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-pink-200 text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF4D8D]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Gallery Settings & Image Management */}
        {activeTab === 'gallery' && (
          <div className="glass-panel rounded-3xl p-8 border border-white/80 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-pink-200">
              <div>
                <h2 className="text-xl font-serif font-bold text-[#6A1B9A]">
                  Photo Gallery Settings
                </h2>
                <p className="text-xs text-[#222222]/70">
                  Toggle gallery visibility on the homepage and add custom polaroid photos.
                </p>
              </div>

              {/* Gallery Toggle */}
              <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-pink-200 shadow-sm">
                <span className="text-xs font-bold text-[#6A1B9A]">Show Gallery Section</span>
                <button
                  onClick={() => setFormData({ ...formData, showGallery: !formData.showGallery })}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    formData.showGallery ? 'bg-[#FF4D8D]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      formData.showGallery ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#222222]">
                Gallery Photos ({formData.galleryPhotos.length})
              </h3>
              <button
                onClick={addPhoto}
                suppressHydrationWarning
                className="px-4 py-2 rounded-full bg-[#FF4D8D] text-white text-xs font-bold hover:bg-[#FF7EB3] transition-colors"
              >
                + Add Image
              </button>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {formData.galleryPhotos.map((photo, index) => (
                <div key={photo.id} className="p-4 rounded-2xl bg-white/90 border border-pink-100 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between text-xs font-mono text-gray-500">
                    <span>Image #{index + 1}</span>
                    <button
                      onClick={() => deletePhoto(photo.id)}
                      suppressHydrationWarning
                      className="text-red-500 hover:underline font-bold"
                    >
                      Delete
                    </button>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-semibold uppercase text-gray-500 mb-1">
                      Image URL (Direct Link)
                    </label>
                    <input
                      type="text"
                      value={photo.url}
                      onChange={(e) => {
                        const updated = [...formData.galleryPhotos];
                        updated[index].url = e.target.value;
                        setFormData({ ...formData, galleryPhotos: updated });
                      }}
                      suppressHydrationWarning
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-mono"
                      placeholder="https://..."
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono font-semibold uppercase text-gray-500 mb-1">
                        Caption
                      </label>
                      <input
                        type="text"
                        value={photo.caption}
                        onChange={(e) => {
                          const updated = [...formData.galleryPhotos];
                          updated[index].caption = e.target.value;
                          setFormData({ ...formData, galleryPhotos: updated });
                        }}
                        suppressHydrationWarning
                        className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-semibold uppercase text-gray-500 mb-1">
                        Date
                      </label>
                      <input
                        type="text"
                        value={photo.date}
                        onChange={(e) => {
                          const updated = [...formData.galleryPhotos];
                          updated[index].date = e.target.value;
                          setFormData({ ...formData, galleryPhotos: updated });
                        }}
                        suppressHydrationWarning
                        className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-semibold uppercase text-gray-500 mb-1">
                        Location
                      </label>
                      <input
                        type="text"
                        value={photo.location}
                        onChange={(e) => {
                          const updated = [...formData.galleryPhotos];
                          updated[index].location = e.target.value;
                          setFormData({ ...formData, galleryPhotos: updated });
                        }}
                        suppressHydrationWarning
                        className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Promises */}
        {activeTab === 'promises' && (
          <div className="glass-panel rounded-3xl p-8 border border-white/80 space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#6A1B9A]">
              Notebook Promises
            </h2>
            <div className="space-y-4">
              {formData.promises.map((p, index) => (
                <div key={p.id} className="p-4 rounded-2xl bg-white/90 border border-pink-100 space-y-3">
                  <input
                    type="text"
                    value={p.title}
                    onChange={(e) => {
                      const updated = [...formData.promises];
                      updated[index].title = e.target.value;
                      setFormData({ ...formData, promises: updated });
                    }}
                    suppressHydrationWarning
                    className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-bold"
                  />
                  <textarea
                    value={p.promise}
                    onChange={(e) => {
                      const updated = [...formData.promises];
                      updated[index].promise = e.target.value;
                      setFormData({ ...formData, promises: updated });
                    }}
                    suppressHydrationWarning
                    className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm"
                    rows={2}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Final Handwritten Letter */}
        {activeTab === 'letter' && (
          <div className="glass-panel rounded-3xl p-8 border border-white/80 space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#6A1B9A]">
              Final Handwritten Love Letter
            </h2>
            <textarea
              value={formData.finalLetter}
              onChange={(e) => setFormData({ ...formData, finalLetter: e.target.value })}
              suppressHydrationWarning
              className="w-full p-4 rounded-2xl bg-[#FFFBF7] border border-pink-200 font-serif text-base leading-relaxed text-[#222222]"
              rows={12}
            />
          </div>
        )}
      </div>
    </div>
  );
}
