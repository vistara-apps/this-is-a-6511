import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export class AIService {
  static async generateContent(prompt, platforms = ['twitter']) {
    try {
      const platformSpecs = {
        twitter: { limit: 280, tone: 'conversational', hashtags: true },
        linkedin: { limit: 3000, tone: 'professional', hashtags: false },
        instagram: { limit: 2200, tone: 'engaging', hashtags: true }
      }

      const results = {}

      for (const platform of platforms) {
        const spec = platformSpecs[platform]
        const systemPrompt = `You are a social media expert. Create engaging ${platform} content based on the user's request. 
        
        Guidelines:
        - Keep it under ${spec.limit} characters
        - Use a ${spec.tone} tone
        - ${spec.hashtags ? 'Include relevant hashtags' : 'Avoid hashtags'}
        - Make it platform-appropriate for ${platform}
        
        Return only the post content, no explanations.`

        const response = await openai.chat.completions.create({
          model: 'google/gemini-2.0-flash-001',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: prompt }
          ],
          max_tokens: 500,
          temperature: 0.7
        })

        results[platform] = response.choices[0].message.content.trim()
      }

      return results
    } catch (error) {
      console.error('AI generation error:', error)
      // Return demo content if API fails
      return this.getDemoContent(platforms)
    }
  }

  static async generateIdeas(topic) {
    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a creative social media strategist. Generate 5 engaging post ideas based on the given topic. Return them as a numbered list.'
          },
          {
            role: 'user',
            content: `Generate 5 creative social media post ideas about: ${topic}`
          }
        ],
        max_tokens: 300,
        temperature: 0.8
      })

      return response.choices[0].message.content.trim()
    } catch (error) {
      console.error('AI idea generation error:', error)
      return this.getDemoIdeas(topic)
    }
  }

  static getDemoContent(platforms) {
    const demoContent = {
      twitter: "🚀 Just discovered an amazing new productivity hack! Sometimes the simplest solutions are the most effective. What's your go-to productivity tip? #ProductivityHack #Motivation",
      linkedin: "Excited to share insights from our latest project! The key to successful digital transformation isn't just technology—it's about empowering your team with the right tools and mindset. What challenges have you faced in your digital journey?",
      instagram: "Creating magic one post at a time ✨ Behind every great social media strategy is a team that truly understands their audience. What's your secret to authentic engagement? #SocialMediaTips #ContentCreation #DigitalMarketing"
    }
    
    const result = {}
    platforms.forEach(platform => {
      result[platform] = demoContent[platform] || demoContent.twitter
    })
    return result
  }

  static getDemoIdeas(topic) {
    return `Here are 5 creative post ideas about ${topic}:

1. Share a behind-the-scenes look at how ${topic} impacts your daily routine
2. Create a "myths vs facts" post about common misconceptions regarding ${topic}
3. Start a conversation by asking your audience about their experience with ${topic}
4. Share a quick tip or hack related to ${topic} that people can implement today
5. Tell a story about how ${topic} has transformed someone's life or business`
  }
}