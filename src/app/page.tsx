  import Header from '@/components/Header'
import PromptCard from '@/components/PromptCard'

// Sample data - bu daha sonra veritabanından gelecek
const samplePrompts = [
  {
    id: '1',
    title: 'Cyberpunk Cityscape',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    likes: 124,
    author: {
      name: 'Alex Chen',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: '2',
    title: 'Serene Mountain Lake',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    likes: 89,
    author: {
      name: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: '3',
    title: 'Portrait of Elegance',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    likes: 156,
    author: {
      name: 'Maria Garcia',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: '4',
    title: 'Minimalist Architecture',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop',
    likes: 73,
    author: {
      name: 'David Kim',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: '5',
    title: 'Golden Circle',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    likes: 92,
    author: {
      name: 'Emma Wilson',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: '6',
    title: 'Fashion Portrait',
    imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop',
    likes: 201,
    author: {
      name: 'James Brown',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: '7',
    title: 'Urban Skyline',
    imageUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop',
    likes: 134,
    author: {
      name: 'Lisa Zhang',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: '8',
    title: 'Modern Interior',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
    likes: 67,
    author: {
      name: 'Michael Lee',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: '9',
    title: 'Wild Fox',
    imageUrl: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=400&h=400&fit=crop',
    likes: 178,
    author: {
      name: 'Anna Taylor',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face'
    }
  },
  {
    id: '10',
    title: 'Scientist Portrait',
    imageUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop',
    likes: 95,
    author: {
      name: 'Robert Davis',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    }
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-cyan-950">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-100 mb-2">
            Discover Amazing AI Prompts
          </h1>
          <p className="text-slate-100">
            Explore thousands of creative prompts and their stunning AI-generated results
          </p>
        </div>

        {/* Pinterest-style grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
          {samplePrompts.map((prompt) => (
            <div key={prompt.id} className="break-inside-avoid">
              <PromptCard {...prompt} />
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
