'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Eye, Heart } from 'lucide-react'

interface PromptCardProps {
  id: string
  title: string
  imageUrl: string
  likes: number
  author: {
    name: string
    image?: string
  }
}

export default function PromptCard({ id, title, imageUrl, likes, author }: PromptCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card 
      className="group relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-all duration-300 group-hover:scale-105"
        />
        
        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="absolute inset-0 flex flex-col justify-between p-4">
            {/* Title at top */}
            <div className="text-white">
              <h3 className="font-semibold text-lg line-clamp-2">{title}</h3>
            </div>
            
            {/* Bottom section with author and actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {author.image && (
                  <Image
                    src={author.image}
                    alt={author.name}
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                )}
                <span className="text-white text-sm">{author.name}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 text-white">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{likes}</span>
                </div>
                
                <Link href={`/prompt/${id}`}>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Eye className="w-4 h-4 mr-1" />
                    Detay
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}