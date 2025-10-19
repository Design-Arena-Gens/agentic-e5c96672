import { useState } from 'react'
import { Search, Shuffle, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import './App.css'

function App() {
  const [searchHistory, setSearchHistory] = useState<string[]>([])
  const [currentSearch, setCurrentSearch] = useState<string>('')

  const randomSearchTerms = [
    'why do cats purr',
    'how to make sourdough bread',
    'best hiking trails near me',
    'quantum physics explained simply',
    'history of pizza',
    'how to learn guitar',
    'benefits of meditation',
    'space exploration facts',
    'ancient civilizations',
    'climate change solutions',
    'artificial intelligence future',
    'healthy breakfast recipes',
    'photography tips for beginners',
    'famous paintings explained',
    'ocean creatures deep sea',
    'renewable energy sources',
    'mindfulness techniques',
    'world geography trivia',
    'coding for beginners',
    'sustainable living tips',
    'astronomy discoveries 2024',
    'creative writing prompts',
    'fitness workout routines',
    'travel destinations bucket list',
    'musical instruments history',
    'gardening tips for small spaces',
    'psychology facts interesting',
    'architecture styles around world',
    'wildlife conservation efforts',
    'culinary techniques professional chefs',
    'mythology stories greek roman',
    'technology innovations recent',
    'fashion trends through decades',
    'literature classics must read',
    'marine biology discoveries',
    'mountain climbing safety tips',
    'digital art tutorials',
    'coffee brewing methods',
    'yoga poses for flexibility',
    'historical events that changed world'
  ]

  const performRandomSearch = () => {
    const randomTerm = randomSearchTerms[Math.floor(Math.random() * randomSearchTerms.length)]
    setCurrentSearch(randomTerm)
    setSearchHistory(prev => [randomTerm, ...prev.slice(0, 9)])
    window.open(`https://www.google.com/search?q=${encodeURIComponent(randomTerm)}`, '_blank')
  }

  const searchAgain = (term: string) => {
    window.open(`https://www.google.com/search?q=${encodeURIComponent(term)}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Search className="w-12 h-12 text-blue-600" />
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Random Google Search
              </h1>
            </div>
            <p className="text-xl text-gray-600">
              Discover something new with every click!
            </p>
          </div>

          <Card className="mb-8 shadow-xl border-2 border-purple-100">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Ready to explore?</CardTitle>
              <CardDescription className="text-lg">
                Click the button below to search for something random on Google
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              <Button 
                onClick={performRandomSearch}
                size="lg"
                className="w-64 h-16 text-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg"
              >
                <Shuffle className="mr-2 h-6 w-6" />
                Search Random Thing
              </Button>

              {currentSearch && (
                <div className="w-full p-6 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg border-2 border-purple-200">
                  <p className="text-sm text-gray-600 mb-2">Latest Search:</p>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xl font-semibold text-gray-800 flex-1">
                      "{currentSearch}"
                    </p>
                    <Button
                      onClick={() => searchAgain(currentSearch)}
                      variant="outline"
                      size="sm"
                      className="flex-shrink-0"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {searchHistory.length > 0 && (
            <Card className="shadow-xl border-2 border-blue-100">
              <CardHeader>
                <CardTitle className="text-xl">Search History</CardTitle>
                <CardDescription>
                  Your recent random searches
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {searchHistory.map((term, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
                    >
                      <span className="text-gray-700 flex-1">
                        {index + 1}. {term}
                      </span>
                      <Button
                        onClick={() => searchAgain(term)}
                        variant="ghost"
                        size="sm"
                        className="flex-shrink-0"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>Each click opens a new Google search in a new tab</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
