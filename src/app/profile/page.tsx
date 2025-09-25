'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import PromptCard from '@/components/PromptCard'
import Header from '@/components/Header'

// Sample user data
const userData = {
  name: "Alex Doe",
  username: "@alexdoe",
  avatar: "https://images.unsplash.com/profile-1446404465118-3a53b909cc82?ixlib=rb-0.3.5&q=80&fm=jpg&crop=faces&cs=tinysrgb&fit=crop&h=64&w=64&s=3ef46b07bb19f68322d027cb8f9ac99f",
  bio: "AI enthusiast and prompt engineer"
}

// Sample uploaded prompts data
const uploadedPrompts = [
  {
    id: "1",
    title: "Futuristic Cityscape",
    imageUrl: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=300&fit=crop",
    likes: 245,
    author: { name: "Alex Doe", image: userData.avatar }
  },
  {
    id: "2",
    title: "Cosmic Swirl",
    imageUrl: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=300&fit=crop",
    likes: 189,
    author: { name: "Alex Doe", image: userData.avatar }
  },
  {
    id: "3",
    title: "Elven Archer",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    likes: 156,
    author: { name: "Alex Doe", image: userData.avatar }
  },
  {
    id: "4",
    title: "Misty Lake",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    likes: 203,
    author: { name: "Alex Doe", image: userData.avatar }
  }
]

// Sample favorite prompts data
const favoritePrompts = [
  {
    id: "5",
    title: "Mechanical Heart",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
    likes: 312,
    author: { name: "Jane Smith", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face" }
  },
  {
    id: "6",
    title: "Neon Alley",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    likes: 278,
    author: { name: "Mike Johnson", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" }
  }
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'uploads' | 'favorites'>('uploads')

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-32 h-32 rounded-full overflow-hidden mb-4">
            <img 
              src={userData.avatar} 
              alt={userData.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-3xl font-bold mb-2">{userData.name}</h1>
          <p className="text-slate-400 mb-4">{userData.username}</p>
          <p className="text-slate-300 text-center max-w-md">{userData.bio}</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('uploads')}
              className={`pb-2 px-4 text-lg font-medium border-b-2 transition-colors ${
                activeTab === 'uploads'
                  ? 'text-blue-400 border-blue-400'
                  : 'text-slate-400 border-transparent hover:text-white'
              }`}
            >
              My Prompts
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`pb-2 px-4 text-lg font-medium border-b-2 transition-colors ${
                activeTab === 'favorites'
                  ? 'text-blue-400 border-blue-400'
                  : 'text-slate-400 border-transparent hover:text-white'
              }`}
            >
              Favorites
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-6xl mx-auto">
          {activeTab === 'uploads' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">My Prompts ({uploadedPrompts.length})</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {uploadedPrompts.map((prompt) => (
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
              {uploadedPrompts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-400 text-lg">Henüz hiç prompt yüklemediniz.</p>
                  <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                    İlk Prompt'ınızı Oluşturun
                  </Button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'favorites' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Favorites ({favoritePrompts.length})</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {favoritePrompts.map((prompt) => (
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
              {favoritePrompts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-400 text-lg">Henüz hiç favori eklemediniz.</p>
                  <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                    Prompt'ları Keşfedin
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}