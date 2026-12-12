// Source material: the spoken intro, the public profile, and the linked repositories.
const github = 'https://github.com/ashok-kamaraj'
const portfolio = github + '/my-portfolio'
const roadmap = github + '/ai-engineering-roadmap'
const chatbot = roadmap + '/tree/main/section-01-llm-and-rag/project-01-ai-chatbot'
const notes = roadmap + '/blob/main/docs/project-01-ai-chatbot-concepts.md'

export const person = {
  name: 'Ashok Kamaraj',
  firstName: 'Ashok',
  initials: 'AK',
  role: 'Full Stack Developer',
  interests: 'Web development · AI platforms',
  speech: 'Hi, I’m Ashok. I’m a full-stack developer. I build responsive web applications, interactive websites, and AI-powered platforms.',
  about: 'I’ve spent 12 years in IT, working with Java, microservices and mobile SDKs. Lately, I’ve been exploring how AI agents work.',
  github,
  contact: portfolio + '/issues/new',
  facts: [
    ['Experience', '12 years in IT'],
    ['Backend', 'Java & microservices'],
    ['Mobile', 'SDK development'],
    ['Learning', 'Agentic AI'],
  ],
}

export const navigation = [
  ['about', 'About'], ['skills', 'Skills'], ['work', 'Work'],
  ['learning', 'Learning'], ['experience', 'Experience'],
  ['achievements', 'Achievements'], ['contact', 'Contact'],
]

export const groups = ['Languages', 'Frontend', 'Backend', 'AI', 'Tools', 'Testing'] as const
export type Group = typeof groups[number]
export type Skill = {
  symbol: string, name: string, group: Group, detail: string,
  icon?: string, row: number, column: number
}

function skill(row: number, column: number, group: Group, symbol: string, name: string, detail: string, icon?: string): Skill {
  return { row, column, group, name, symbol, detail, icon }
}

// The table covers the public profile, chatbot and the implementation of this site.
export const skills = [
  skill(1, 1, 'Languages', 'Jv', 'Java', 'Backend development and microservices.', 'java'),
  skill(1, 2, 'Languages', 'Py', 'Python', 'The chatbot client, command line and API.', 'python'),
  skill(1, 3, 'Languages', 'Js', 'JavaScript', 'Browser events, video playback and motion.', 'javascript'),
  skill(1, 4, 'Languages', 'Ts', 'TypeScript', 'Typed data for each section of this site.', 'typescript'),
  skill(1, 5, 'Frontend', 'Re', 'React', 'The components and interactions on this page.', 'react'),
  skill(1, 6, 'Frontend', 'Ht', 'HTML', 'Page structure and keyboard controls.', 'html-5'),
  skill(1, 7, 'Frontend', 'Cs', 'CSS', 'The perspective and flip of my developer ID.', 'css'),
  skill(1, 8, 'Frontend', 'Tw', 'Tailwind', 'Layout utilities for this portfolio.', 'tailwindcss'),
  skill(2, 1, 'Frontend', 'Gs', 'GSAP', 'Scroll timing for type, the table and figures.', 'gsap'),
  skill(2, 2, 'Frontend', 'Rr', 'React Router', 'A separate route for each project here.', 'react-router'),
  skill(2, 3, 'Backend', 'Fa', 'FastAPI', 'Request validation for the chatbot API.', 'fastapi-icon'),
  skill(2, 4, 'Backend', 'Ra', 'REST APIs', 'HTTP endpoints for chat and service health.'),
  skill(2, 5, 'Backend', 'Ms', 'Microservices', 'Splitting backend systems into services.'),
  skill(2, 6, 'Backend', 'Uv', 'Uvicorn', 'The server that runs the chatbot API.'),
  skill(2, 7, 'AI', 'Cl', 'Claude', 'The language model behind the chatbot.', 'claude'),
  skill(2, 8, 'AI', 'An', 'Anthropic', 'The Python SDK connects both interfaces to Claude.', 'anthropic'),
  skill(3, 1, 'AI', 'Tk', 'Tokens', 'Tracking usage and estimating the cost of each call.'),
  skill(3, 2, 'Tools', 'Gt', 'Git', 'Version control for the projects shown here.', 'git-icon'),
  skill(3, 3, 'Tools', 'Gh', 'GitHub', 'Source code, project notes and issue tracking.', 'github'),
  skill(3, 4, 'Tools', 'Vi', 'Vite', 'The development server and build for this site.', 'vitejs'),
  skill(3, 5, 'Tools', 'Np', 'npm', 'Dependencies and build scripts for this portfolio.', 'npm'),
  skill(3, 6, 'Testing', 'Pt', 'pytest', 'The test suite for the API and Claude client.', 'pytest'),
  skill(3, 7, 'Testing', 'Mo', 'Mocking', 'Simulating errors and replies in chatbot tests.'),
  skill(3, 8, 'Testing', 'Hx', 'HTTPX', 'HTTP client for testing the FastAPI endpoints.'),
]

export const projects = [
  {
    slug: 'ai-chatbot', name: 'Cloud AI Chatbot', category: 'AI · Command line · REST API',
    intro: 'Ask Claude a question in the terminal or send it to a web API. Both interfaces use the same Python client.',
    stack: ['Python', 'Claude', 'FastAPI', 'pytest'], href: chatbot,
    challenge: 'A terminal conversation needs to remember earlier messages. Each web request starts fresh. The two interfaces still need to handle the same errors and report how many tokens a reply used.',
    approach: 'I keep the conversation in the terminal and pass the message history into one client function. FastAPI validates a single question before calling that function. The client translates provider errors and records token usage.',
    result: 'Ten automated tests cover the HTTP endpoints and the shared client. They simulate both replies and service failures, so the suite can run offline.',
  },
  {
    slug: 'engineering-notes', name: 'AI Engineering Notes', category: 'Writing · AI engineering',
    intro: 'A set of questions and answers about building the chatbot, from the first API call to what happens when a request fails.',
    stack: ['Markdown', 'Python', 'LLMs'], href: notes,
    challenge: 'When a chatbot answers the first question but loses track of the next one, where should you look? I wanted a way to trace those decisions through a small, working project.',
    approach: 'I grouped the questions into seven topics. The notes follow a message through the client, explore conversation history and cover the tests that check each entry point.',
    result: 'The final section records the current limits of the project, including the stateless API and the growing cost of long conversations.',
  },
  {
    slug: 'portfolio', name: 'Interactive Portfolio', category: 'Web · Design & development',
    intro: 'A seven-second introduction, a developer ID you can turn over and a periodic table that connects tools to the work.',
    stack: ['React', 'TypeScript', 'GSAP', 'Vite'], href: portfolio,
    challenge: 'The original video has a black background. I wanted the letters of my name to show behind the moving figure, even on mobile.',
    approach: 'Each frame stores the portrait beside a matching opacity mask. The browser combines them on a canvas only during playback. The still portrait loads first.',
    result: 'Visitors can play the introduction on demand, read the transcript and explore each project by keyboard. The home page and project pages also ship as HTML.',
  },
]
export type Project = typeof projects[number]

export const learning = [
  ['Language model APIs', 'What goes into a request to Claude, and how the Python SDK handles the response.'],
  ['Conversation history', 'Why the command line remembers the last turn and the HTTP endpoint starts each request fresh.'],
  ['Testing an AI client', 'How to simulate a reply, a timeout and a rate limit while keeping the tests repeatable.'],
  ['REST API design', 'Where to validate input and how to give callers a useful error when a request fails.'],
  ['Token usage and cost', 'How longer conversations change the number of tokens sent with each request.'],
  ['Agentic AI', 'My next area of study is how an agent chooses a tool and uses the result to plan its next step.'],
]

export const timeline = [
  { label: 'Career', display: '12 yrs', title: 'Software engineering', text: 'My experience spans Java backend services, microservice architectures and mobile SDKs.', link: github, action: 'See profile' },
  { label: 'October', display: '2026', title: 'AI engineering roadmap', text: 'I started a public home for my AI projects and study notes. The first project pairs a Python command line with a REST API.', link: roadmap, action: 'See roadmap' },
  { label: 'December', display: '2026', title: 'Developer portfolio', text: 'I brought my software projects, learning notes and video introduction together on this site.', link: portfolio, action: 'See source' },
]

export const milestones = [
  { title: 'Years in IT', value: 12, text: 'Java, microservices and mobile SDKs', link: github },
  { title: 'Automated tests', value: 10, text: 'Four API tests and six client tests', link: chatbot + '/tests' },
  { title: 'Study topics', value: 7, text: 'Questions and answers on the AI chatbot', link: notes },
]
