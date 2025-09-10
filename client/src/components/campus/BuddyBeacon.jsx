import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Avatar } from '@/components/ui/avatar.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { useTheme } from '@/lib/theme.js'

const mockTeamPosts = [
  {
    id: 1,
    type: 'Team Request',
    eventName: 'TechFest 2024 Hackathon',
    title: 'Looking for teammates - TechFest 2024 Hackathon',
    description: 'Building an AI-powered study assistant. Looking for developers with React/Node.js experience and someone with UI/UX skills.',
    author: {
      name: 'Arjun Kumar',
      college: 'IIIT Hyderabad',
      avatar: 'A',
      badges: ['Hackathon Winner', 'Full-Stack Dev', 'Team Leader'],
      year: '3rd Year'
    },
    requiredSkills: ['React', 'Node.js', 'Python', 'AI/ML', 'UI/UX'],
    maxTeamSize: 4,
    currentTeamSize: 2,
    expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    applicants: [
      { name: 'Priya S.', skills: ['React', 'TypeScript'], message: 'I have 2 years of React experience...' },
      { name: 'Ravi M.', skills: ['Python', 'AI/ML'], message: 'ML engineer with hackathon experience...' }
    ],
    isOwnPost: false,
    eventId: 1
  },
  {
    id: 2,
    type: 'Team Request',
    eventName: 'Innovation Summit 2024',
    title: 'Need one more teammate for Innovation Summit',
    description: 'Working on a sustainable tech solution. Need someone with business/marketing background to complete our team.',
    author: {
      name: 'Kavya Reddy',
      college: 'VIT Chennai',
      avatar: 'K',
      badges: ['Innovator', 'Sustainability Advocate'],
      year: '2nd Year'
    },
    requiredSkills: ['Business Strategy', 'Marketing', 'Presentation'],
    maxTeamSize: 3,
    currentTeamSize: 2,
    expiresAt: new Date(Date.now() + 18 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    applicants: [
      { name: 'Suresh K.', skills: ['Marketing', 'Strategy'], message: 'MBA student with startup experience...' }
    ],
    isOwnPost: true,
    eventId: 2
  }
]

export default function BuddyBeacon({ user }) {
  const { theme } = useTheme()
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [selectedPost, setSelectedPost] = useState(null)
  const [applicationData, setApplicationData] = useState({
    message: '',
    relevantSkills: [],
    newSkill: ''
  })

  const filters = [
    { id: 'all', label: 'All Posts', count: mockTeamPosts.length },
    { id: 'active', label: 'Active', count: mockTeamPosts.filter(p => new Date(p.expiresAt) > new Date()).length },
    { id: 'my-posts', label: 'My Posts', count: mockTeamPosts.filter(p => p.isOwnPost).length },
    { id: 'applied', label: 'Applied', count: 0 }
  ]

  const getFilteredPosts = () => {
    let filtered = mockTeamPosts

    // Apply main filter
    switch (activeFilter) {
      case 'active':
        filtered = filtered.filter(post => new Date(post.expiresAt) > new Date())
        break
      case 'my-posts':
        filtered = filtered.filter(post => post.isOwnPost)
        break
      case 'applied':
        filtered = [] // Would filter posts user has applied to
        break
      default:
        break
    }

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.eventName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.requiredSkills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    return filtered
  }

  const getRemainingTime = (expiresAt) => {
    const now = new Date()
    const expiry = new Date(expiresAt)
    const diff = expiry.getTime() - now.getTime()
    
    if (diff <= 0) return 'Expired'
    
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)
    
    if (days > 0) return `${days} days remaining`
    return `${hours} hours remaining`
  }

  const handleApplyToTeam = (post) => {
    setSelectedPost(post)
    setShowApplicationModal(true)
  }

  const addSkill = () => {
    if (applicationData.newSkill.trim() && !applicationData.relevantSkills.includes(applicationData.newSkill.trim())) {
      setApplicationData(prev => ({
        ...prev,
        relevantSkills: [...prev.relevantSkills, prev.newSkill.trim()],
        newSkill: ''
      }))
    }
  }

  const removeSkill = (skillToRemove) => {
    setApplicationData(prev => ({
      ...prev,
      relevantSkills: prev.relevantSkills.filter(skill => skill !== skillToRemove)
    }))
  }

  const handleSubmitApplication = () => {
    if (!applicationData.message.trim()) {
      alert('Please write a message explaining why you want to join this team.')
      return
    }

    // Here you would submit the application to your backend
    console.log('Submitting application:', {
      postId: selectedPost.id,
      message: applicationData.message,
      skills: applicationData.relevantSkills
    })

    setShowApplicationModal(false)
    setSelectedPost(null)
    setApplicationData({ message: '', relevantSkills: [], newSkill: '' })
    alert('🎉 Application submitted! The team leader will review your application.')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className={`text-4xl font-bold ${theme === 'windows1992' ? 'text-primary text-lg' : 'gradient-text'}`}>
          {theme === 'windows1992' ? 'BUDDY BEACON' : '🔍 Buddy Beacon'}
        </h1>
        <p className={`text-lg text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
          {theme === 'windows1992' ? 'FIND TEAMMATES FOR EVENTS AND PROJECTS' : 'Find teammates for events and projects'}
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto">
        <Input
          placeholder="Search by event, skills, or keywords..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`${theme === 'windows1992' ? 'input-win95' : 'rounded-xl p-4 text-lg'} w-full`}
        />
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

      {/* Team Posts */}
      <div className="space-y-6">
        {getFilteredPosts().length === 0 ? (
          <Card className={`${theme === 'windows1992' ? 'card-glass border-2 border-outset' : 'card-glass'} text-center py-12`}>
            <CardContent>
              <div className={`text-6xl mb-4 ${theme === 'windows1992' ? 'text-2xl' : ''}`}>🔍</div>
              <h3 className={`text-xl font-semibold mb-2 ${theme === 'windows1992' ? 'text-sm font-bold' : ''}`}>
                {theme === 'windows1992' ? 'NO POSTS FOUND' : 'No posts found'}
              </h3>
              <p className={`text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                {theme === 'windows1992' ? 'TRY DIFFERENT SEARCH TERMS OR FILTERS' : 'Try different search terms or filters'}
              </p>
            </CardContent>
          </Card>
        ) : (
          getFilteredPosts().map((post) => (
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
                    <Badge className={`bg-blue-100 text-blue-700 mb-2 ${theme === 'windows1992' ? 'bg-primary text-primary-foreground' : ''}`}>
                      🔍 {post.type}
                    </Badge>
                    <div className={`text-sm text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                      {new Date(post.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {/* Event Info */}
                <div className={`bg-blue-50 p-4 rounded-xl border border-blue-200 mb-4 ${theme === 'windows1992' ? 'bg-muted border-border rounded-none' : ''}`}>
                  <div className={`font-semibold text-blue-800 mb-1 ${theme === 'windows1992' ? 'text-xs font-bold text-foreground' : ''}`}>
                    Event: {post.eventName}
                  </div>
                  <div className={`text-sm text-blue-700 ${theme === 'windows1992' ? 'text-xs text-muted-foreground' : ''}`}>
                    Team: {post.currentTeamSize}/{post.maxTeamSize} members
                  </div>
                </div>

                {/* Post Content */}
                <div className="space-y-4">
                  <h3 className={`font-semibold text-lg ${theme === 'windows1992' ? 'text-sm font-bold' : ''}`}>
                    {post.title}
                  </h3>
                  <p className={`text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                    {post.description}
                  </p>

                  {/* Required Skills */}
                  <div className="space-y-2">
                    <div className={`text-sm font-medium ${theme === 'windows1992' ? 'text-xs font-bold' : ''}`}>
                      Required Skills:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {post.requiredSkills.map((skill) => (
                        <Badge 
                          key={skill} 
                          variant="outline" 
                          className={`text-xs ${theme === 'windows1992' ? 'bg-background text-foreground border-border' : ''}`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Expiry Timer */}
                  <div className={`flex items-center space-x-2 text-sm ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                    <span>⏰</span>
                    <span className={`${new Date(post.expiresAt) > new Date() ? 'text-orange-600' : 'text-red-600'}`}>
                      {getRemainingTime(post.expiresAt)}
                    </span>
                  </div>

                  {/* Applicants Preview */}
                  {post.applicants.length > 0 && (
                    <div className={`bg-green-50 p-4 rounded-xl border border-green-200 ${theme === 'windows1992' ? 'bg-muted border-border rounded-none' : ''}`}>
                      <div className={`font-semibold text-green-800 mb-2 ${theme === 'windows1992' ? 'text-xs font-bold text-foreground' : ''}`}>
                        Recent Applicants ({post.applicants.length}):
                      </div>
                      <div className="space-y-2">
                        {post.applicants.slice(0, 2).map((applicant, index) => (
                          <div key={index} className={`text-sm ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                            <span className={`font-medium text-green-700 ${theme === 'windows1992' ? 'text-foreground' : ''}`}>
                              {applicant.name}
                            </span>
                            <span className={`text-green-600 ml-2 ${theme === 'windows1992' ? 'text-muted-foreground' : ''}`}>
                              ({applicant.skills.join(', ')})
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Post Actions */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-border">
                  <div className="flex items-center space-x-4">
                    <div className={`text-sm text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                      {post.currentTeamSize}/{post.maxTeamSize} spots filled
                    </div>
                    {post.currentTeamSize < post.maxTeamSize && new Date(post.expiresAt) > new Date() && (
                      <Badge variant="success" className={`${theme === 'windows1992' ? 'bg-green-200 text-black' : ''}`}>
                        Open
                      </Badge>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    {!post.isOwnPost && post.currentTeamSize < post.maxTeamSize && new Date(post.expiresAt) > new Date() && (
                      <Button 
                        onClick={() => handleApplyToTeam(post)}
                        className={`${theme === 'windows1992' ? 'button-win95' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} text-white`}
                      >
                        {theme === 'windows1992' ? 'APPLY' : '✋ Apply to Join'}
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm"
                      className={`${theme === 'windows1992' ? 'button-win95' : ''}`}
                    >
                      {theme === 'windows1992' ? 'DETAILS' : 'View Details'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Application Modal */}
      {showApplicationModal && selectedPost && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className={`max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 ${theme === 'windows1992' ? 'border-2 border-outset rounded-none' : 'rounded-2xl'} shadow-2xl`}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className={`text-2xl font-bold ${theme === 'windows1992' ? 'text-sm font-bold' : ''}`}>
                  {theme === 'windows1992' ? 'APPLY TO TEAM' : 'Apply to Team'}
                </h3>
                <p className={`text-muted-foreground ${theme === 'windows1992' ? 'text-xs' : ''}`}>
                  {selectedPost.eventName}
                </p>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShowApplicationModal(false)}
                className={`${theme === 'windows1992' ? 'button-win95' : ''}`}
              >
                ✕
              </Button>
            </div>

            <div className="space-y-6">
              {/* Team Info */}
              <div className={`bg-blue-50 p-4 rounded-xl border border-blue-200 ${theme === 'windows1992' ? 'bg-muted border-border rounded-none' : ''}`}>
                <h4 className={`font-semibold text-blue-800 mb-2 ${theme === 'windows1992' ? 'text-xs font-bold text-foreground' : ''}`}>
                  Team Details:
                </h4>
                <div className={`space-y-1 text-sm text-blue-700 ${theme === 'windows1992' ? 'text-xs text-muted-foreground' : ''}`}>
                  <div><strong>Leader:</strong> {selectedPost.author.name}</div>
                  <div><strong>Current Size:</strong> {selectedPost.currentTeamSize}/{selectedPost.maxTeamSize} members</div>
                  <div><strong>Skills Needed:</strong> {selectedPost.requiredSkills.join(', ')}</div>
                </div>
              </div>

              {/* Your Skills */}
              <div>
                <label className={`block font-semibold mb-3 text-lg ${theme === 'windows1992' ? 'text-xs font-bold' : ''}`}>
                  {theme === 'windows1992' ? 'YOUR RELEVANT SKILLS' : 'Your Relevant Skills'}
                </label>
                <div className="space-y-3">
                  {applicationData.relevantSkills.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {applicationData.relevantSkills.map((skill) => (
                        <Badge 
                          key={skill} 
                          variant="outline" 
                          className={`cursor-pointer hover:bg-destructive/10 hover:text-destructive px-3 py-1 ${theme === 'windows1992' ? 'bg-background text-foreground' : ''}`}
                          onClick={() => removeSkill(skill)}
                        >
                          {skill} ✕
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Add a skill..."
                      value={applicationData.newSkill}
                      onChange={(e) => setApplicationData(prev => ({ ...prev, newSkill: e.target.value }))}
                      onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                      className={`${theme === 'windows1992' ? 'input-win95' : 'rounded-xl'} flex-1`}
                    />
                    <Button 
                      variant="outline" 
                      onClick={addSkill}
                      className={`${theme === 'windows1992' ? 'button-win95' : 'rounded-xl'}`}
                    >
                      {theme === 'windows1992' ? 'ADD' : 'Add'}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Application Message */}
              <div>
                <label className={`block font-semibold mb-3 text-lg ${theme === 'windows1992' ? 'text-xs font-bold' : ''}`}>
                  {theme === 'windows1992' ? 'WHY JOIN THIS TEAM? *' : 'Why do you want to join this team? *'}
                </label>
                <Textarea
                  placeholder="Tell them about your experience, what you can contribute, and why you're excited about this project..."
                  value={applicationData.message}
                  onChange={(e) => setApplicationData(prev => ({ ...prev, message: e.target.value }))}
                  rows={4}
                  className={`${theme === 'windows1992' ? 'input-win95' : 'rounded-xl p-4'}`}
                />
              </div>

              <div className={`bg-yellow-50 p-4 rounded-xl border border-yellow-200 ${theme === 'windows1992' ? 'bg-muted border-border rounded-none' : ''}`}>
                <p className={`text-yellow-800 ${theme === 'windows1992' ? 'text-xs text-foreground' : ''}`}>
                  💡 <strong>Tip:</strong> Be specific about your skills and experience. Mention any relevant projects or achievements.
                </p>
              </div>

              <div className="flex space-x-4">
                <Button 
                  onClick={handleSubmitApplication}
                  disabled={!applicationData.message.trim()}
                  className={`flex-1 py-3 ${theme === 'windows1992' ? 'button-win95' : 'rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'}`}
                >
                  {theme === 'windows1992' ? 'SUBMIT APPLICATION' : '🚀 Submit Application'}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowApplicationModal(false)} 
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