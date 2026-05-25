# Portfolio Website

A modern React portfolio built with Vite, featuring a responsive design and smooth animations.

## Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd portfolio-vercel
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment variables**
Copy `.env.example` to `.env` and update with your configuration:
```bash
cp .env.example .env
```

### Development

Run the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Building

Build for production:
```bash
npm run build
```

This generates:
- Client bundle in `dist/public`
- Server bundle in `dist/index.js`

### Production

Start the production server:
```bash
npm start
```

## Deployment to Vercel

### Via CLI

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

### Via Git

1. Push your repository to GitHub/GitLab/Bitbucket
2. Import the repository in [Vercel Dashboard](https://vercel.com)
3. Vercel will auto-detect the configuration from `vercel.json`
4. Set environment variables in Vercel dashboard if needed
5. Deploy!

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Component library
- **Express/Node.js** - Backend
- **PostgreSQL (Neon)** - Database

## Project Structure

```
├── client/           # React frontend
│   └── src/
│       ├── components/   # React components
│       ├── pages/        # Page components
│       ├── hooks/        # Custom React hooks
│       └── lib/          # Utilities & types
├── server/           # Node.js backend
├── shared/           # Shared types & schemas
├── api/              # API endpoints
└── vercel.json       # Vercel configuration
```

## License

MIT
