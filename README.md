# AI Quote Generator

An AI-powered quote generator built with Next.js 16 and OpenAI. Generate motivational, funny, or inspirational quotes with the power of AI!

## Features

- 🤖 AI-powered quote generation using OpenAI GPT-3.5
- 🎨 Beautiful gradient UI with Tailwind CSS
- 🎭 Three tone options: Motivational, Funny, and Inspirational
- ⚡ Loading spinner with smooth animations
- 📱 Fully responsive design
- ✨ Hover effects and transitions

## Prerequisites

- Node.js 18+ installed
- An OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Getting Started

1. **Clone the repository** (or download the files)

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   Create a `.env.local` file in the root directory:

   ```bash
   cp .env.local.example .env.local
   ```

   Then edit `.env.local` and add your OpenAI API key:

   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   ```

5. **Open your browser:**

   Navigate to [http://localhost:3000](http://localhost:3000) to see the app in action!

## Project Structure

```
iqbal/
├── app/
│   ├── api/
│   │   └── generateQuote/
│   │       └── route.ts
│   ├── globals.css               
│   ├── layout.tsx                
│   └── page.tsx                  
├── .env.local                    
├── .env.local.example            
└── package.json
```

## How It Works

1. **Client-Side**: The user selects a tone (Motivational, Funny, or Inspirational) and clicks "Generate Quote"
2. **API Route**: A POST request is sent to `/api/generateQuote` with the selected tone
3. **OpenAI Integration**: The API route calls OpenAI's GPT-3.5-turbo model with a custom prompt
4. **Response**: The generated quote is returned and displayed with a smooth fade-in animation

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first CSS framework
- **OpenAI API** - AI-powered text generation
- **React Hooks** - State management (useState)

## Customization

### Change the OpenAI Model

Edit `app/api/generateQuote/route.ts` and modify the model:

```typescript
model: 'gpt-4'
```

### Add More Tone Options

1. Add a new option in the dropdown (`app/page.tsx`)
2. Add corresponding prompt in `tonePrompts` object (`app/api/generateQuote/route.ts`)

### Customize Colors

Edit the gradient classes in `app/page.tsx`:

```typescript
className="bg-gradient-to-br from-blue-600 via-purple-500 to-pink-400"
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
