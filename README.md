# Don't Press The Button 💥

A trolling website that flashbangs visitors when they press the button (despite being warned not to).

## Features

- 🎨 Beautiful gradient background with animated blobs
- ⚠️ Clear warning that you shouldn't press the button
- 💥 Full-screen white flashbang effect
- 🔊 Ear-ringing sound effect
- ⚡ Built with Next.js 15 App Router
- 🎨 Styled with Tailwind CSS

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add an ear-ringing sound effect:
   - Download or create an ear-ringing sound effect MP3
   - Place it in the `public` folder as `earringing.mp3`
   - You can find free sound effects at:
     - freesound.org
     - zapsplat.com
     - mixkit.co

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## Deploy to Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com):

### Option 1: Deploy from GitHub

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

### Option 2: Deploy with Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and your site will be live!

## Project Structure

```
dont-press-button/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main page with the button
│   └── globals.css      # Global styles with Tailwind
├── public/
│   └── earringing.mp3   # Sound effect (you need to add this)
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Customization

- **Change the title**: Edit the `<h1>` in `app/page.tsx`
- **Adjust flashbang duration**: Change the timeout in `handlePress` function (default is 3000ms)
- **Sound volume**: Adjust `audio.volume` (currently 0.7)
- **Colors**: Modify Tailwind classes in `page.tsx`

## Adding Supabase (Optional)

If you want to track button presses:

1. Install Supabase:
```bash
npm install @supabase/supabase-js
```

2. Create a `.env.local` file:
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. Create a Supabase client and log button presses!

## License

MIT - Do whatever you want with it!
