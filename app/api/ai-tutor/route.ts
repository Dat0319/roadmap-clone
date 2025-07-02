import { openai } from '@ai-sdk/openai';
import { generateText } from 'ai';
import { type NextRequest, NextResponse } from 'next/server';

// Fallback responses for when API key is not available
const fallbackResponses = {
  learning:
    "Great question! For beginners, I recommend starting with:\n\n1. **HTML & CSS** - Learn the building blocks of web pages\n2. **JavaScript** - Master the fundamentals of programming\n3. **Version Control** - Get comfortable with Git and GitHub\n4. **Choose a Framework** - React, Vue, or Angular for frontend\n5. **Backend Basics** - Node.js, Python, or your preferred language\n\nStart with small projects and gradually build complexity. Practice consistently and don't be afraid to make mistakes!",

  career:
    'To advance as a developer, focus on:\n\n**Technical Skills:**\n- Master your core technologies deeply\n- Learn system design principles\n- Understand testing and debugging\n- Practice code reviews\n\n**Soft Skills:**\n- Communication and collaboration\n- Problem-solving approach\n- Mentoring junior developers\n- Understanding business requirements\n\n**Experience:**\n- Lead projects and initiatives\n- Contribute to architecture decisions\n- Share knowledge through documentation\n- Stay updated with industry trends',

  projects:
    'Here are some excellent project ideas:\n\n**Beginner:**\n- Personal portfolio website\n- Todo list application\n- Weather app using APIs\n- Simple calculator\n\n**Intermediate:**\n- E-commerce store\n- Social media dashboard\n- Real-time chat application\n- Blog with CMS\n\n**Advanced:**\n- Microservices architecture\n- Real-time collaboration tool\n- Mobile app with backend\n- DevOps pipeline setup\n\nStart small, focus on completing projects, and gradually add more features!',

  default:
    "I'm here to help with your developer journey! I can assist with:\n\n- **Learning Paths** - Roadmaps and skill progression\n- **Technical Questions** - Programming concepts and best practices\n- **Career Guidance** - Advancing your developer career\n- **Project Ideas** - Building your portfolio\n- **Code Reviews** - Improving code quality\n\nWhat specific area would you like to explore? Feel free to ask about any programming topic, technology stack, or career advice!",
};

function getContextualResponse(message: string, history: any[]): string {
  const lowerMessage = message.toLowerCase();

  if (
    lowerMessage.includes('learn') ||
    lowerMessage.includes('beginner') ||
    lowerMessage.includes('start')
  ) {
    return fallbackResponses.learning;
  }

  if (
    lowerMessage.includes('career') ||
    lowerMessage.includes('senior') ||
    lowerMessage.includes('advance')
  ) {
    return fallbackResponses.career;
  }

  if (
    lowerMessage.includes('project') ||
    lowerMessage.includes('build') ||
    lowerMessage.includes('portfolio')
  ) {
    return fallbackResponses.projects;
  }

  // Check for specific technologies
  if (lowerMessage.includes('react')) {
    return "React is a fantastic choice! Here's a learning path:\n\n1. **JavaScript Fundamentals** - ES6+, async/await, modules\n2. **React Basics** - Components, props, state, hooks\n3. **State Management** - Context API, then Redux/Zustand\n4. **Routing** - React Router for navigation\n5. **Styling** - CSS modules, styled-components, or Tailwind\n6. **Testing** - Jest and React Testing Library\n7. **Build Tools** - Vite or Create React App\n\nStart with the official React tutorial and build small projects to practice!";
  }

  if (lowerMessage.includes('python')) {
    return "Python is excellent for beginners! Here's your roadmap:\n\n**Fundamentals:**\n- Variables, data types, control structures\n- Functions and modules\n- Object-oriented programming\n- File handling and exceptions\n\n**Web Development:**\n- Flask or Django frameworks\n- REST APIs and databases\n- Authentication and security\n\n**Data Science (optional):**\n- NumPy, Pandas, Matplotlib\n- Machine learning with scikit-learn\n\nPython's readable syntax makes it perfect for learning programming concepts!";
  }

  return fallbackResponses.default;
}

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    // Check if OpenAI API key is available
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Use fallback response when API key is not available
      const response = getContextualResponse(message, history);

      // Add a small delay to simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      return NextResponse.json({ message: response });
    }

    try {
      // Use actual OpenAI API when key is available
      const systemPrompt = `You are an AI tutor for a developer roadmap platform. You help developers learn programming concepts, understand career paths, and provide guidance on technology roadmaps.

Your expertise includes:
- Programming languages (JavaScript, Python, Java, Go, etc.)
- Web development (Frontend, Backend, Full Stack)
- DevOps and cloud technologies
- Data science and AI/ML
- Mobile development
- Career guidance and learning paths

Be helpful, encouraging, and provide practical advice. Keep responses concise but informative. If asked about specific roadmaps, provide structured learning paths with key topics and resources.`;

      const conversationHistory = history.map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      }));

      const { text } = await generateText({
        model: openai('gpt-4o'),
        system: systemPrompt,
        messages: [...conversationHistory, { role: 'user', content: message }],
      });

      return NextResponse.json({ message: text });
    } catch (openaiError: any) {
      // Handle specific OpenAI errors (quota exceeded, rate limits, etc.)
      console.log(
        'OpenAI API error, falling back to contextual responses:',
        openaiError.message
      );

      // Fall back to contextual responses when OpenAI fails
      const response = getContextualResponse(message, history);
      await new Promise(resolve => setTimeout(resolve, 1000));

      return NextResponse.json({ message: response });
    }
  } catch (error) {
    console.error('AI Tutor Error:', error);

    // Final fallback response for any other errors
    const fallbackMessage =
      "I'm experiencing some technical difficulties right now, but I'm still here to help! Could you try rephrasing your question? I can assist with programming concepts, career guidance, and learning roadmaps.";

    return NextResponse.json({ message: fallbackMessage });
  }
}
