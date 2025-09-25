'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, X } from 'lucide-react'

export default function CreatePromptPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    prompt: '',
    category: '',
    tags: '',
    aiOutput: ''
  })
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedImage(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setUploadedImage(null)
    setImagePreview(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form gönderme işlemi burada yapılacak
    console.log('Form data:', formData)
    console.log('Uploaded image:', uploadedImage)
    
    // Başarılı gönderim sonrası ana sayfaya yönlendirme
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-blue-950">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-100 mb-2">Add a New Prompt</h1>
            <p className="text-gray-100">
              Share your creative AI prompt with the community
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <Card className="border-2 border-gray-200 shadow-sm">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg font-semibold text-gray-900">Title</CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., Cyberpunk Cityscape at Night"
                  className="w-full p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                  required
                />
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="border-2 border-gray-200 shadow-sm">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg font-semibold text-gray-900">Description</CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe what your prompt creates and any special techniques used..."
                  rows={4}
                  className="w-full p-4 border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                  required
                />
              </CardContent>
            </Card>

            {/* Category */}
            <Card className="border-2 border-gray-200 shadow-sm">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg font-semibold text-gray-900">Category</CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white"
                  required
                >
                  <option value="" className="text-gray-500">Select a category</option>
                  <option value="Digital Art">Digital Art</option>
                  <option value="Photography">Photography</option>
                  <option value="Illustration">Illustration</option>
                  <option value="3D Render">3D Render</option>
                  <option value="Concept Art">Concept Art</option>
                  <option value="Portrait">Portrait</option>
                  <option value="Landscape">Landscape</option>
                  <option value="Abstract">Abstract</option>
                </select>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card className="border-2 border-gray-200 shadow-sm">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg font-semibold text-gray-900">Tags</CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleInputChange}
                  placeholder="cyberpunk, neon, futuristic, cityscape (comma separated)"
                  className="w-full p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                />
                <p className="text-sm text-gray-600 mt-2 font-medium">
                  Separate tags with commas to help others find your prompt
                </p>
              </CardContent>
            </Card>

            {/* AI Output */}
            <Card className="border-2 border-gray-200 shadow-sm">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg font-semibold text-gray-900">AI Output</CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                {/* Image Upload */}
                <div className="mb-4">
                  {!imagePreview ? (
                    <div className="border-3 border-dashed border-gray-400 rounded-lg p-8 text-center hover:border-blue-500 transition-colors bg-gray-50">
                      <Upload className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-700 mb-2 font-medium">Upload your AI-generated image</p>
                      <p className="text-sm text-gray-600 mb-4">
                        Drag and drop or click to browse
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors font-medium"
                      >
                        Choose File
                      </label>
                    </div>
                  ) : (
                    <div className="relative border-2 border-gray-300 rounded-lg overflow-hidden">
                      <Image
                        src={imagePreview}
                        alt="Preview"
                        width={400}
                        height={300}
                        className="w-full h-64 object-cover"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2"
                        onClick={removeImage}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>

                {/* AI Output Details */}
                <textarea
                  name="aiOutput"
                  value={formData.aiOutput}
                  onChange={handleInputChange}
                  placeholder="Generated using Midjourney v6 with parameters: --ar 16:9 --style raw --v 6"
                  rows={3}
                  className="w-full p-4 border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                />
                <p className="text-sm text-gray-600 mt-2 font-medium">
                  Describe the AI tool used and any specific parameters
                </p>
              </CardContent>
            </Card>

            {/* Full Prompt */}
            <Card className="border-2 border-gray-200 shadow-sm">
              <CardHeader className="bg-white">
                <CardTitle className="text-lg font-semibold text-gray-900">Full Prompt</CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                <textarea
                  name="prompt"
                  value={formData.prompt}
                  onChange={handleInputChange}
                  placeholder="Enter your complete AI prompt here..."
                  rows={6}
                  className="w-full p-4 border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm text-gray-900 placeholder-gray-500"
                  required
                />
                <p className="text-sm text-gray-600 mt-2 font-medium">
                  This is the exact prompt you used to generate the AI output
                </p>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="border-2 bg-white text-gray-900 hover:bg-blue-600 hover:text-white px-6 py-3 font-medium"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 px-8 py-3 font-medium text-white"
              >
                Share Prompt
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}