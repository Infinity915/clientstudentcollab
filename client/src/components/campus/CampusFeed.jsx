import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Avatar } from '@/components/ui/avatar.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { useTheme } from '@/lib/theme.js'

const RESTRICTED_POST_TYPES = [
  { id: 'ask', label: 'Ask for Help', icon: '❓', color: 'bg-blue-100 text-blue-700' },
  { id: 'help', label: 'Offer Help', icon: '🆘', color: 'bg-green-100 text-green-700' },
  { id: 'poll', label: 'Create Poll', icon: '📊', color: 'bg-purple-100 text-purple-700' },
  { id: 'looking', label: 'Looking For...', icon: '👀', color: 'bg-orange-100 text-orange-700' },
  { id: 'discussion', label: 'Start Discussion', icon: '💬', color: 'bg-indigo-100 text-indigo-700' }
]

const mockPosts = [
  {
    id: 1,
    type: 'ask',
    title: 'Need help with React hooks',
    content: 'I\'m struggling with useEffect dependencies. Can someone explain when to include variables in the dependency array?',
    author: {
      name: 'Priya Sharma',
      college: 'IIT Bombay',
      avatar: 'P',
      year: '2nd Year',
      badges: ['React Enthusiast', 'Quick Learner']
    },
    timestamp: '2 hours ago',
    likes: 12,
    comments: 8,
    tags: ['React', 'JavaScript', 'Help Needed']
  },
  {
    id: 2,
    type: 'help',
    title: 'Free tutoring sessions for Data Structures',
    content: 'I\'m offering free tutoring for anyone struggling with DSA concepts. I have slots available this weekend.',
    author: {
      name: 'Rahul Joshi',
      college: 'NIT Surat',
      avatar: 'R',
      year: '3rd Year',
      badges: ['DSA Expert', 'Mentor', 'Top Contributor']
    },
    timestamp: '4 hours ago',
    likes: 28,
    comments: 15,
    tags: ['DSA', 'Tutoring', 'Weekend']
  },
  {
    id: 3,
    type: 'poll',
    title: 'Best programming language for beginners?',
    content: 'Creating a poll to help first-year students choose their first programming language.',
    author: {
      name: 'Ananya Patel',
      college: 'BITS Pilani',
      avatar: 'A',
      year: '4th Year',
      badges: ['Poll Master', 'Student Guide']
    },
    timestamp: '6 hours ago',
    likes: 45,
    comments: 32,
    tags: ['Programming', 'Beginners', 'Poll'],
    poll: {
      options: [
        { id: 1, text: 'Python', votes: 45 },
        { id: 2, text: 'Java', votes: 23 },
        { id: 3, text: 'JavaScript', votes: 38 },
        { id: 4, text: 'C++', votes: 12 }
      ],
      totalVotes: 118
    }
  }
]

export default function CampusFeed({ user }) {
  const { theme } = useTheme()
  const [activeFilter, setActiveFilter] = useState('all')
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [selectedPostType, setSelectedPostType] = useState(null)
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    tags: [],
    newTag: ''
  })

  const filters = [
    { id: 'all', label: 'All Posts', count: mockPosts.length },
    { id: 'ask', label: 'Help Requests', count: mockPosts.filter(p => p.type === 'ask').length },
    { id: 'help', label: 'Help Offers', count: mockPosts.filter(p => p.type === 'help').length },
    { id: 'poll', label: 'Polls', count: mockPosts.filter(p => p.type === 'poll').length },
    { id: 'discussion', label: 'Discussions', count: mockPosts.filter(p => p.type === 'discussion').length }
  ]

  const getFilteredPosts = () => {
    if (activeFilter === 'all') return mockPosts
    return mockPosts.filter(post => post.type === activeFilter)
  }

  const getPostTypeInfo = (type) => {
    return RESTRICTED_POST_TYPES.find(t => t.id === type) || { label: 'Post', icon: '📝', color: 'bg-gray-100 text-gray-700' }
  }

  const addTag = () => {
    if (newPost.newTag.trim() && !newPost.tags.includes(newPost.newTag.trim())) {
      setNewPost(prev => ({
        ...prev,
        tags: [...prev.tags, prev.newTag.trim()],
        newTag: ''
      }))
    }
  }

  const removeTag = (tagToRemove) => {
    setNewPost(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleCreatePost = () => {
    if (!selectedPostType || !newPost.title.trim() || !newPost.content.trim()) {
      alert('Please fill in all required fields.')
      return
    }

    // Here you would normally send the post to your backend
    console.log('Creating post:', { type: selectedPostType, ...newPost })
    
    setShowCreatePost(false)
    setSelectedPostType(null)
    setNewPost({ title: '', content: '', tags: [], newTag: '' })
    alert('Post created successfully!')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className={`text-4xl font-bold ${theme === 'windows1992' ? 'text-primary text-lg' : 'gradient-text'}`}>
          {theme === 'windows1992' ? 'CAMPUS FEED' : 'Campus Feed'}
        </h1>
        <p className={`text-lg text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
          {theme === 'windows1992' ? 'CONNECT WITH YOUR CAMPUS COMMUNITY' : 'Connect with your campus community'}
        </p>
      </div>

      {/* Create Post Button */}
      <div className="flex justify-center">
        <Button 
          onClick={() => setShowCreatePost(true)}
          className={`${theme === 'windows1992' ? 'button-win95' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200`}
        >
          {theme === 'windows1992' ? '+ NEW POST' : '✨ Create Post'}
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className={`flex flex-wrap justify-center gap-2 p-2 ${theme === 'windows1992' ? 'bg-muted border-2 border-inset' : 'bg-muted/30'} rounded-xl`}>
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-6 py-3 rounded-lg transition-all duration-200 font-medium ${
              activeFilter === filter.id
                ? theme === 'windows1992'
                  ? 'bg-primary text-primary-foreground border-2 border-inset'
                  : 'bg-primary text-primary-foreground shadow-md transform scale-105'
                : theme === 'windows1992'
                  ? 'text-muted-foreground hover:text-foreground hover:bg-muted border-2 border-outset'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            <div className="flex items-center space-x-2">
              <span>{filter.label}</span>
              <Badge variant="outline" className={`text-xs ${theme === 'windows1992' ? 'bg-background text-foreground' : ''}`}>
                {filter.count}
              </Badge>
            </div>
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-6">
        {getFilteredPosts().map((post) => {
          const typeInfo = getPostTypeInfo(post.type)
          
          return (
            <Card 
              key={post.id} 
              className={`${theme === 'windows1992' ? 'card-glass border-2 border-outset' : 'card-glass hover:shadow-glass-lg hover:-translate-y-1'} transition-all duration-300`}
            >
              <CardContent className="p-6">
                {/* Post Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <Avatar className={`w-12 h-12 ${theme === 'windows1992' ? 'rounded-none' : ''}`}>
                      {post.author.avatar}
                    </Avatar>
                    <div>
                      <div className={`font-semibold ${theme === 'windows1992' ? 'text-xs font-bold' : ''}`}>
                        {post.author.name}
                      </div>
                      <div className={`text-sm text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                        {post.author.college} • {post.author.year}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {post.author.badges.slice(0, 2).map((badge) => (
                          <Badge 
                            key={badge} 
                            variant="outline" 
                            className={`text-xs ${theme === 'windows1992' ? 'bg-background text-foreground border-border' : ''}`}
                          >
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={`${typeInfo.color} mb-2 ${theme === 'windows1992' ? 'bg-primary text-primary-foreground' : ''}`}>
                      {typeInfo.icon} {typeInfo.label}
                    </Badge>
                    <div className={`text-sm text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                      {post.timestamp}
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <div className="space-y-4">
                  <h3 className={`font-semibold text-lg ${theme === 'windows1992' ? 'text-sm font-bold' : ''}`}>
                    {post.title}
                  </h3>
                  <p className={`text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                    {post.content}
                  </p>

                  {/* Poll Options */}
                  {post.poll && (
                    <div className="space-y-3">
                      {post.poll.options.map((option) => {
                        const percentage = (option.votes / post.poll.totalVotes) * 100
                        
                        return (
                          <div 
                            key={option.id} 
                            className={`relative p-3 rounded-lg border cursor-pointer hover:bg-muted/50 ${theme === 'windows1992' ? 'border-border bg-background rounded-none' : 'border-border'} transition-colors`}
                          >
                            <div className="flex justify-between items-center relative z-10">
                              <span className={`font-medium ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                                {option.text}
                              </span>
                              <span className={`text-sm text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                                {option.votes} votes ({percentage.toFixed(1)}%)
                              </span>
                            </div>
                            <div 
                              className={`absolute left-0 top-0 bottom-0 bg-primary/20 ${theme === 'windows1992' ? 'bg-primary/50' : ''} transition-all duration-300`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        )
                      })}
                      <div className={`text-sm text-muted-foreground text-center ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                        Total votes: {post.poll.totalVotes}
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge 
                        key={tag} 
                        variant="secondary" 
                        className={`text-xs ${theme === 'windows1992' ? 'bg-muted text-foreground' : ''}`}
                      >
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Post Actions */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-border">
                  <div className="flex items-center space-x-6">
                    <button className={`flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors ${theme === 'windows1992' ? 'hover:text-primary' : ''}`}>
                      <span>👍</span>
                      <span className={`text-sm ${theme === 'windows1992' ? 'text-xs' : ''}`}>{post.likes}</span>
                    </button>
                    <button className={`flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors ${theme === 'windows1992' ? 'hover:text-primary' : ''}`}>
                      <span>💬</span>
                      <span className={`text-sm ${theme === 'windows1992' ? 'text-xs' : ''}`}>{post.comments}</span>
                    </button>
                    <button className={`flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors ${theme === 'windows1992' ? 'hover:text-primary' : ''}`}>
                      <span>🔗</span>
                      <span className={`text-sm ${theme === 'windows1992' ? 'text-xs' : ''}`}>Share</span>
                    </button>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className={`${theme === 'windows1992' ? 'button-win95' : ''}`}
                  >
                    {theme === 'windows1992' ? 'REPLY' : 'Reply'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className={`max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 ${theme === 'windows1992' ? 'border-2 border-outset rounded-none' : 'rounded-2xl'} shadow-2xl`}>
            <div className="flex items-center justify-between mb-8">
              <h3 className={`text-2xl font-bold ${theme === 'windows1992' ? 'text-sm font-bold' : ''}`}>
                {theme === 'windows1992' ? 'CREATE NEW POST' : 'Create New Post'}
              </h3>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShowCreatePost(false)}
                className={`${theme === 'windows1992' ? 'button-win95' : ''}`}
              >
                ✕
              </Button>
            </div>

            <div className="space-y-6">
              {/* Post Type Selection */}
              <div>
                <label className={`block font-semibold mb-3 text-lg ${theme === 'windows1992' ? 'text-xs font-bold' : ''}`}>
                  {theme === 'windows1992' ? 'POST TYPE *' : 'Post Type *'}
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {RESTRICTED_POST_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedPostType(type.id)}
                      className={`p-4 border-2 rounded-xl transition-all text-center ${
                        selectedPostType === type.id
                          ? theme === 'windows1992'
                            ? 'border-primary bg-primary/10 text-primary border-inset'
                            : 'border-primary bg-primary/10 text-primary'
                          : theme === 'windows1992'
                            ? 'border-border hover:border-primary/30 hover:bg-primary/5 border-outset'
                            : 'border-border hover:border-primary/30 hover:bg-primary/5'
                      } ${theme === 'windows1992' ? 'rounded-none' : ''}`}
                    >
                      <div className={`text-2xl mb-2 ${theme === 'windows1992' ? 'text-sm' : ''}`}>{type.icon}</div>
                      <div className={`text-sm font-medium ${theme === 'windows1992' ? 'text-xs font-bold' : ''}`}>{type.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Post Title */}
              <div>
                <label className={`block font-semibold mb-3 text-lg ${theme === 'windows1992' ? 'text-xs font-bold' : ''}`}>
                  {theme === 'windows1992' ? 'TITLE *' : 'Title *'}
                </label>
                <Input
                  placeholder="Enter post title..."
                  value={newPost.title}
                  onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                  className={`${theme === 'windows1992' ? 'input-win95' : 'rounded-xl p-4 text-lg'}`}
                  required
                />
              </div>

              {/* Post Content */}
              <div>
                <label className={`block font-semibold mb-3 text-lg ${theme === 'windows1992' ? 'text-xs font-bold' : ''}`}>
                  {theme === 'windows1992' ? 'CONTENT *' : 'Content *'}
                </label>
                <Textarea
                  placeholder="Write your post content..."
                  value={newPost.content}
                  onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                  rows={4}
                  className={`${theme === 'windows1992' ? 'input-win95' : 'rounded-xl p-4'}`}
                  required
                />
              </div>

              {/* Tags */}
              <div>
                <label className={`block font-semibold mb-3 text-lg ${theme === 'windows1992' ? 'text-xs font-bold' : ''}`}>
                  {theme === 'windows1992' ? 'TAGS' : 'Tags'}
                </label>
                <div className="space-y-3">
                  {newPost.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {newPost.tags.map((tag) => (
                        <Badge 
                          key={tag} 
                          variant="outline" 
                          className={`cursor-pointer hover:bg-destructive/10 hover:text-destructive px-3 py-1 ${theme === 'windows1992' ? 'bg-background text-foreground' : ''}`}
                          onClick={() => removeTag(tag)}
                        >
                          #{tag} ✕
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Add a tag..."
                      value={newPost.newTag}
                      onChange={(e) => setNewPost(prev => ({ ...prev, newTag: e.target.value }))}
                      onKeyDown={(e) => e.key === 'Enter' && addTag()}
                      className={`${theme === 'windows1992' ? 'input-win95' : 'rounded-xl'} flex-1`}
                    />
                    <Button 
                      variant="outline" 
                      onClick={addTag}
                      className={`${theme === 'windows1992' ? 'button-win95' : 'rounded-xl'}`}
                    >
                      {theme === 'windows1992' ? 'ADD' : 'Add'}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Create Button */}
              <div className="flex space-x-4">
                <Button 
                  onClick={handleCreatePost}
                  disabled={!selectedPostType || !newPost.title.trim() || !newPost.content.trim()}
                  className={`flex-1 py-3 ${theme === 'windows1992' ? 'button-win95' : 'rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'}`}
                >
                  {theme === 'windows1992' ? 'CREATE POST' : '🚀 Create Post'}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowCreatePost(false)} 
                  className={`py-3 ${theme === 'windows1992' ? 'button-win95' : 'rounded-xl'}`}
                >
                  {theme === 'windows1992' ? 'CANCEL' : 'Cancel'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}