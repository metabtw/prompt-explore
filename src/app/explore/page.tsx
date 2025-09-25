'use client'

import { useState, useMemo } from 'react'
import Header from '@/components/Header'
import PromptCard from '@/components/PromptCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Search, Filter, X } from 'lucide-react'

// Detaylı prompt verileri - prompt detail sayfasından alıyoruz
const samplePrompts = [
  {
    id: '1',
    title: 'Cyberpunk Cityscape',
    description: 'A futuristic cyberpunk cityscape with neon lights, towering skyscrapers, and flying vehicles.',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    category: 'Digital Art',
    tags: ['cyberpunk', 'cityscape', 'neon', 'futuristic', 'night'],
    likes: 124,
    downloads: 89,
    author: {
      name: 'Alex Chen',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Serene Mountain Lake',
    description: 'A peaceful mountain lake surrounded by snow-capped peaks and lush forests.',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    category: 'Nature',
    tags: ['mountain', 'lake', 'nature', 'peaceful', 'reflection'],
    likes: 89,
    downloads: 67,
    author: {
      name: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-14'
  },
  {
    id: '3',
    title: 'Portrait of Elegance',
    description: 'An elegant portrait showcasing sophisticated beauty with dramatic lighting.',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    category: 'Portrait',
    tags: ['portrait', 'elegant', 'fashion', 'dramatic', 'studio'],
    likes: 156,
    downloads: 123,
    author: {
      name: 'Maria Garcia',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-13'
  },
  {
    id: '4',
    title: 'Minimalist Architecture',
    description: 'Clean, modern architectural design with geometric forms and minimalist aesthetics.',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop',
    category: 'Architecture',
    tags: ['architecture', 'minimalist', 'modern', 'geometric', 'clean'],
    likes: 73,
    downloads: 45,
    author: {
      name: 'David Kim',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-12'
  },
  {
    id: '5',
    title: 'Golden Circle',
    description: 'Abstract golden circular forms with warm lighting and artistic composition.',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    category: 'Abstract',
    tags: ['abstract', 'golden', 'circular', 'warm', 'luxury'],
    likes: 92,
    downloads: 78,
    author: {
      name: 'Emma Wilson',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-11'
  },
  {
    id: '6',
    title: 'Fashion Portrait',
    description: 'High-fashion portrait with dramatic styling and professional photography techniques.',
    imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop',
    category: 'Fashion',
    tags: ['fashion', 'portrait', 'dramatic', 'styling', 'professional'],
    likes: 201,
    downloads: 156,
    author: {
      name: 'James Brown',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-10'
  },
  {
    id: '7',
    title: 'Urban Skyline',
    description: 'Modern city skyline with impressive skyscrapers and urban architecture.',
    imageUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop',
    category: 'Urban',
    tags: ['urban', 'skyline', 'city', 'skyscrapers', 'modern'],
    likes: 134,
    downloads: 98,
    author: {
      name: 'Lisa Zhang',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-09'
  },
  {
    id: '8',
    title: 'Modern Interior',
    description: 'Contemporary interior design with clean lines and sophisticated aesthetics.',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
    category: 'Interior',
    tags: ['interior', 'modern', 'clean', 'contemporary', 'design'],
    likes: 67,
    downloads: 43,
    author: {
      name: 'Michael Lee',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-08'
  },
  {
    id: '9',
    title: 'Wild Fox',
    description: 'Beautiful wildlife photography of a fox in its natural habitat.',
    imageUrl: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=400&h=400&fit=crop',
    category: 'Wildlife',
    tags: ['wildlife', 'fox', 'nature', 'animal', 'photography'],
    likes: 178,
    downloads: 134,
    author: {
      name: 'Anna Taylor',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-07'
  },
  {
    id: '10',
    title: 'Scientist Portrait',
    description: 'Professional portrait of a scientist in laboratory setting.',
    imageUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop',
    category: 'Professional',
    tags: ['scientist', 'laboratory', 'professional', 'portrait', 'documentary'],
    likes: 95,
    downloads: 67,
    author: {
      name: 'Robert Davis',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    },
    createdAt: '2024-01-06'
  }
]

// Kategoriler ve sıralama seçenekleri
const categories = ['All', 'Digital Art', 'Nature', 'Portrait', 'Architecture', 'Abstract', 'Fashion', 'Urban', 'Interior', 'Wildlife', 'Professional']
const sortOptions = [
  { value: 'newest', label: 'En Yeni' },
  { value: 'oldest', label: 'En Eski' },
  { value: 'most-liked', label: 'En Çok Beğenilen' },
  { value: 'most-downloaded', label: 'En Çok İndirilen' }
]

export default function ExplorePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)

  // Tüm etiketleri topla
  const allTags = useMemo(() => {
    const tags = new Set<string>()
    samplePrompts.forEach(prompt => {
      prompt.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  }, [])

  // Filtrelenmiş ve sıralanmış prompt'ları hesapla
  const filteredAndSortedPrompts = useMemo(() => {
    let filtered = samplePrompts.filter(prompt => {
      // Arama terimi kontrolü
      const matchesSearch = searchTerm === '' || 
        prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prompt.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))

      // Kategori kontrolü
      const matchesCategory = selectedCategory === 'All' || prompt.category === selectedCategory

      // Etiket kontrolü
      const matchesTags = selectedTags.length === 0 || 
        selectedTags.some(tag => prompt.tags.includes(tag))

      return matchesSearch && matchesCategory && matchesTags
    })

    // Sıralama
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case 'most-liked':
          return b.likes - a.likes
        case 'most-downloaded':
          return b.downloads - a.downloads
        default:
          return 0
      }
    })

    return filtered
  }, [searchTerm, selectedCategory, selectedTags, sortBy])

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const clearAllFilters = () => {
    setSearchTerm('')
    setSelectedCategory('All')
    setSelectedTags([])
    setSortBy('newest')
  }

  return (
    <div className="min-h-screen bg-sky-950">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Başlık ve Arama */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-100 mb-4">Explore Prompts</h1>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Prompt ara..."
                  value={searchTerm}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                  className="pl-10 text-black bg-white border-slate-100 focus:border-blue-300 focus:ring-blue-300"
                />
              </div>  
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filtreler
              </Button>
            </div>
          </div>

          {/* Filtre Paneli */}
          {showFilters && (
            <Card className="mb-8 border bg-white border-slate-200 shadow-sm">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Kategori Filtresi */}
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-3">Kategori</h3>
                    <div className="space-y-2">
                      {categories.map(category => (
                        <label key={category} className="flex items-center">
                          <input
                            type="radio"
                            name="category"
                            value={category}
                            checked={selectedCategory === category}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="mr-2 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-slate-700">{category}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Etiket Filtresi */}
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-3">Etiketler</h3>
                    <div className="max-h-48 overflow-y-auto space-y-2">
                      {allTags.map(tag => (
                        <label key={tag} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedTags.includes(tag)}
                            onChange={() => handleTagToggle(tag)}
                            className="mr-2 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-slate-700">#{tag}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Sıralama */}
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-3">Sıralama</h3>
                    <div className="space-y-2">
                      {sortOptions.map(option => (
                        <label key={option.value} className="flex items-center">
                          <input
                            type="radio"
                            name="sort"
                            value={option.value}
                            checked={sortBy === option.value}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="mr-2 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-slate-700">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Aktif Filtreler ve Temizle */}
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {selectedCategory !== 'All' && (
                      <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm border border-blue-200">
                        {selectedCategory}
                        <button
                          onClick={() => setSelectedCategory('All')}
                          className="ml-2 hover:text-blue-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                    {selectedTags.map(tag => (
                      <span key={tag} className="inline-flex items-center bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm border border-slate-200">
                        #{tag}
                        <button
                          onClick={() => handleTagToggle(tag)}
                          className="ml-2 hover:text-slate-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  {(selectedCategory !== 'All' || selectedTags.length > 0 || searchTerm) && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearAllFilters}
                      className="border-slate-300 text-slate-700 hover:bg-slate-50"
                    >
                      Tüm Filtreleri Temizle
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sonuç Sayısı */}
          <div className="mb-6">
            <p className="text-slate-100">
              {filteredAndSortedPrompts.length} prompt bulundu
            </p>
          </div>

          {/* Prompt Grid */}
          {filteredAndSortedPrompts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAndSortedPrompts.map((prompt) => (
                <PromptCard 
                  key={prompt.id} 
                  id={prompt.id}
                  title={prompt.title}
                  imageUrl={prompt.imageUrl}
                  likes={prompt.likes}
                  author={prompt.author}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-500 text-lg">Arama kriterlerinize uygun prompt bulunamadı.</p>
              <Button
                variant="outline"
                onClick={clearAllFilters}
                className="mt-4 border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Filtreleri Temizle
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}