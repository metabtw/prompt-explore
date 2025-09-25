'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Heart, Download, Share2, MessageCircle, Send } from 'lucide-react'

// Ana sayfadaki tüm prompt verilerini buraya taşıyoruz
const samplePrompts = [
  {
    id: '1',
    title: 'Cyberpunk Cityscape',
    description: 'A futuristic cyberpunk cityscape with neon lights, towering skyscrapers, and flying vehicles. The scene captures the essence of a dystopian future with vibrant colors and atmospheric lighting.',
    prompt: 'Create a stunning cyberpunk cityscape at night, featuring towering neon-lit skyscrapers, flying cars, holographic advertisements, rain-soaked streets reflecting colorful lights, and a moody atmospheric fog. Use a color palette of electric blues, hot pinks, and bright purples. Style: photorealistic, cinematic lighting, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    category: 'Digital Art',
    tags: ['cyberpunk', 'cityscape', 'neon', 'futuristic', 'night'],
    likes: 124,
    downloads: 89,
    author: {
      name: 'Alex Chen',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
      bio: 'Digital artist specializing in sci-fi and cyberpunk aesthetics'
    },
    aiOutput: 'Generated using Midjourney v6 with the following parameters: --ar 16:9 --style raw --v 6',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Serene Mountain Lake',
    description: 'A peaceful mountain lake surrounded by snow-capped peaks and lush forests. The crystal-clear water reflects the majestic landscape, creating a perfect mirror image.',
    prompt: 'Create a serene mountain lake scene with crystal clear water reflecting snow-capped mountains, surrounded by pine forests, golden hour lighting, misty atmosphere, photorealistic style, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    category: 'Nature',
    tags: ['mountain', 'lake', 'nature', 'peaceful', 'reflection'],
    likes: 89,
    downloads: 67,
    author: {
      name: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
      bio: 'Nature photographer and AI art enthusiast'
    },
    aiOutput: 'Generated using DALL-E 3 with natural lighting parameters',
    createdAt: '2024-01-14'
  },
  {
    id: '3',
    title: 'Portrait of Elegance',
    description: 'An elegant portrait showcasing sophisticated beauty with dramatic lighting and artistic composition.',
    prompt: 'Create an elegant portrait of a sophisticated person with dramatic studio lighting, soft shadows, professional photography style, high fashion aesthetic, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    category: 'Portrait',
    tags: ['portrait', 'elegant', 'fashion', 'dramatic', 'studio'],
    likes: 156,
    downloads: 123,
    author: {
      name: 'Maria Garcia',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
      bio: 'Fashion photographer and portrait artist'
    },
    aiOutput: 'Generated using Midjourney v6 with portrait parameters',
    createdAt: '2024-01-13'
  },
  {
    id: '4',
    title: 'Minimalist Architecture',
    description: 'Clean, modern architectural design with geometric forms and minimalist aesthetics.',
    prompt: 'Create a minimalist modern building with clean geometric lines, white concrete surfaces, large glass windows, natural lighting, architectural photography style, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop',
    category: 'Architecture',
    tags: ['architecture', 'minimalist', 'modern', 'geometric', 'clean'],
    likes: 73,
    downloads: 45,
    author: {
      name: 'David Kim',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
      bio: 'Architectural designer and visualization expert'
    },
    aiOutput: 'Generated using Stable Diffusion with architectural parameters',
    createdAt: '2024-01-12'
  },
  {
    id: '5',
    title: 'Golden Circle',
    description: 'Abstract golden circular forms with warm lighting and artistic composition.',
    prompt: 'Create an abstract composition with golden circular forms, warm ambient lighting, artistic bokeh effects, luxury aesthetic, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    category: 'Abstract',
    tags: ['abstract', 'golden', 'circular', 'warm', 'luxury'],
    likes: 92,
    downloads: 78,
    author: {
      name: 'Emma Wilson',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=32&h=32&fit=crop&crop=face',
      bio: 'Abstract artist and digital creator'
    },
    aiOutput: 'Generated using DALL-E 3 with abstract art parameters',
    createdAt: '2024-01-11'
  },
  {
    id: '6',
    title: 'Fashion Portrait',
    description: 'High-fashion portrait with dramatic styling and professional photography techniques.',
    prompt: 'Create a high-fashion portrait with dramatic makeup, professional styling, studio lighting, fashion photography aesthetic, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop',
    category: 'Fashion',
    tags: ['fashion', 'portrait', 'dramatic', 'styling', 'professional'],
    likes: 201,
    downloads: 156,
    author: {
      name: 'James Brown',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face',
      bio: 'Fashion photographer and creative director'
    },
    aiOutput: 'Generated using Midjourney v6 with fashion parameters',
    createdAt: '2024-01-10'
  },
  {
    id: '7',
    title: 'Urban Skyline',
    description: 'Modern city skyline with impressive skyscrapers and urban architecture.',
    prompt: 'Create a modern urban skyline with tall skyscrapers, city lights, evening atmosphere, architectural photography style, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop',
    category: 'Urban',
    tags: ['urban', 'skyline', 'city', 'skyscrapers', 'modern'],
    likes: 134,
    downloads: 98,
    author: {
      name: 'Lisa Zhang',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face',
      bio: 'Urban photographer and city explorer'
    },
    aiOutput: 'Generated using Stable Diffusion with urban parameters',
    createdAt: '2024-01-09'
  },
  {
    id: '8',
    title: 'Modern Interior',
    description: 'Contemporary interior design with clean lines and sophisticated aesthetics.',
    prompt: 'Create a modern interior space with clean furniture, natural lighting, contemporary design, architectural visualization style, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
    category: 'Interior',
    tags: ['interior', 'modern', 'clean', 'contemporary', 'design'],
    likes: 67,
    downloads: 43,
    author: {
      name: 'Michael Lee',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
      bio: 'Interior designer and visualization specialist'
    },
    aiOutput: 'Generated using DALL-E 3 with interior design parameters',
    createdAt: '2024-01-08'
  },
  {
    id: '9',
    title: 'Wild Fox',
    description: 'Beautiful wildlife photography of a fox in its natural habitat.',
    prompt: 'Create a stunning wildlife photograph of a fox in natural habitat, detailed fur texture, natural lighting, wildlife photography style, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=400&h=400&fit=crop',
    category: 'Wildlife',
    tags: ['wildlife', 'fox', 'nature', 'animal', 'photography'],
    likes: 178,
    downloads: 134,
    author: {
      name: 'Anna Taylor',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face',
      bio: 'Wildlife photographer and nature enthusiast'
    },
    aiOutput: 'Generated using Midjourney v6 with wildlife parameters',
    createdAt: '2024-01-07'
  },
  {
    id: '10',
    title: 'Scientist Portrait',
    description: 'Professional portrait of a scientist in laboratory setting.',
    prompt: 'Create a professional portrait of a scientist in modern laboratory, scientific equipment background, professional lighting, documentary style, 8K resolution',
    imageUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop',
    category: 'Professional',
    tags: ['scientist', 'laboratory', 'professional', 'portrait', 'documentary'],
    likes: 95,
    downloads: 67,
    author: {
      name: 'Robert Davis',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
      bio: 'Science photographer and documentary artist'
    },
    aiOutput: 'Generated using Stable Diffusion with professional parameters',
    createdAt: '2024-01-06'
  }
]

// Örnek yorumlar
const sampleComments = [
  {
    id: '1',
    author: {
      name: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
    },
    content: 'This is absolutely stunning! The lighting effects are incredible.',
    createdAt: '2024-01-16'
  },
  {
    id: '2',
    author: {
      name: 'Mike Wilson',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    },
    content: 'Perfect prompt for this style. Thanks for sharing!',
    createdAt: '2024-01-17'
  }
]

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default function PromptDetailPage({ params }: PageProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [newComment, setNewComment] = useState('')

  // Next.js 15'te params Promise olduğu için use() ile unwrap ediyoruz
  const resolvedParams = use(params)

  // ID'ye göre prompt'u buluyoruz
  const currentPrompt = samplePrompts.find(prompt => prompt.id === resolvedParams.id)

  // Eğer prompt bulunamazsa 404 sayfasına yönlendir
  if (!currentPrompt) {
    notFound()
  }

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault()
    // Yorum gönderme işlemi burada yapılacak
    console.log('New comment:', newComment)
    setNewComment('')
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6">
             <Link href="/" className="text-blue-600 hover:text-blue-800">
               Home
             </Link>
             <span className="mx-2 text-slate-400">/</span>
             <span className="text-slate-600">{currentPrompt.title}</span>
           </nav>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Image and Actions */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden border border-slate-200 shadow-sm">
                <div className="relative aspect-video">
                   <Image
                     src={currentPrompt.imageUrl}
                     alt={currentPrompt.title}
                     fill
                     className="object-cover"
                   />
                 </div>
                 
                 {/* Action Buttons */}
                 <CardContent className="p-4 border-t border-slate-200">
                   <div className="flex items-center justify-between">
                     <div className="flex items-center space-x-4">
                       <Button
                         variant={isLiked ? "default" : "outline"}
                         size="sm"
                         onClick={() => setIsLiked(!isLiked)}
                         className={isLiked ? "bg-red-500 hover:bg-red-600 text-white" : "border-slate-300 text-slate-700 hover:bg-slate-50"}
                       >
                         <Heart className={`w-4 h-4 mr-2 ${isLiked ? 'fill-current' : ''}`} />
                         {currentPrompt.likes + (isLiked ? 1 : 0)}
                       </Button>
                       
                       <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                         <Download className="w-4 h-4 mr-2" />
                         {currentPrompt.downloads}
                       </Button>
                       
                       <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                         <Share2 className="w-4 h-4 mr-2" />
                         Share
                       </Button>
                     </div>
                   </div>
                 </CardContent>
              </Card>

              {/* Full Prompt */}
              <Card className="mt-6 border border-slate-200 shadow-sm">
                <CardHeader className="border-b border-slate-200">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-slate-900">Full Prompt</CardTitle>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Copy Prompt
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-sm border border-slate-700">
                    {currentPrompt.prompt}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Details */}
            <div className="space-y-6">
              {/* Author Info */}
              <Card className="border border-slate-200 shadow-sm">
                <CardContent className="p-6">
                   <div className="flex items-center space-x-4 mb-4">
                     <Image
                       src={currentPrompt.author.image}
                       alt={currentPrompt.author.name}
                       width={48}
                       height={48}
                       className="rounded-full border border-slate-200"
                     />
                     <div>
                       <h3 className="font-semibold text-slate-900">{currentPrompt.author.name}</h3>
                       <p className="text-sm text-slate-600">{currentPrompt.author.bio}</p>
                     </div>
                   </div>
                   <Button variant="outline" className="w-full border-slate-300 text-slate-700 hover:bg-slate-50">
                     Follow
                   </Button>
                 </CardContent>
              </Card>

              {/* Prompt Details */}
              <Card className="border border-slate-200 shadow-sm">
                 <CardHeader className="border-b border-slate-200">
                   <CardTitle className="text-xl text-slate-900">{currentPrompt.title}</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4 p-6">
                   <p className="text-slate-700">{currentPrompt.description}</p>
                   
                   <div>
                     <h4 className="font-semibold mb-2 text-slate-900">Category</h4>
                     <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm border border-blue-200">
                       {currentPrompt.category}
                     </span>
                   </div>
                   
                   <div>
                     <h4 className="font-semibold mb-2 text-slate-900">Tags</h4>
                     <div className="flex flex-wrap gap-2">
                       {currentPrompt.tags.map((tag) => (
                         <span
                           key={tag}
                           className="bg-slate-100 text-slate-800 px-2 py-1 rounded text-sm border border-slate-200"
                         >
                           #{tag}
                         </span>
                       ))}
                     </div>
                   </div>
                   
                   <div>
                     <h4 className="font-semibold mb-2 text-slate-900">AI Output</h4>
                     <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded border border-slate-200">
                       {currentPrompt.aiOutput}
                     </p>
                   </div>
                 </CardContent>
               </Card>
            </div>
          </div>

          {/* Comments Section */}
          <Card className="mt-8 border border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-200">
               <CardTitle className="flex items-center text-slate-900">
                 <MessageCircle className="w-5 h-5 mr-2" />
                 Comments ({sampleComments.length})
               </CardTitle>
             </CardHeader>
             <CardContent className="space-y-6 p-6">
               {/* Add Comment Form */}
               <form onSubmit={handleSubmitComment} className="flex space-x-4">
                 <div className="flex-1">
                   <textarea
                     value={newComment}
                     onChange={(e) => setNewComment(e.target.value)}
                     placeholder="Leave a comment..."
                     className="w-full p-3 border border-slate-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 placeholder-slate-500"
                     rows={3}
                   />
                 </div>
                 <Button type="submit" disabled={!newComment.trim()} className="bg-blue-600 hover:bg-blue-700 text-white">
                   <Send className="w-4 h-4" />
                 </Button>
               </form>

               {/* Comments List */}
               <div className="space-y-4">
                 {sampleComments.map((comment) => (
                   <div key={comment.id} className="flex space-x-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                     <Image
                       src={comment.author.image}
                       alt={comment.author.name}
                       width={32}
                       height={32}
                       className="rounded-full border border-slate-200"
                     />
                     <div className="flex-1">
                       <div className="flex items-center space-x-2 mb-1">
                         <span className="font-semibold text-sm text-slate-900">{comment.author.name}</span>
                         <span className="text-xs text-slate-500">{comment.createdAt}</span>
                       </div>
                       <p className="text-slate-800">{comment.content}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}