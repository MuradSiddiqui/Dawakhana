# Mufeed e aam Dawakhana - Healthcare Clinic Website

A modern, responsive website for Mufeed e aam Dawakhana, built with Next.js 15 and Tailwind CSS. The site features a clean, professional design with Arabic/Urdu text support, comprehensive clinic information, and a daily herbal blog in English and Urdu (https://www.dawakhanaa.pk/blog).

## 🌟 Features

- **Modern Design**
- **Multilingual Support**
- **Responsive Layout**
- **SEO Optimized**
- **Google Maps**
- **Contact Forms**
- **Daily Herbal Blog** - a new herbal remedy post every day in English and Urdu, published from Notion (https://www.dawakhanaa.pk/blog)

## 🏗️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Blog CMS**: Notion (via @notionhq/client)
- **Analytics**: Vercel Analytics

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Environment Variables

The blog reads its posts from a Notion database. Create a `.env.local` file in the project root with:

```bash
NOTION_TOKEN=...
NOTION_DATABASE_ID=...
```

Without these, the blog API returns no posts (see `lib/notion.ts`).

### Installation

1. **Clone or download the project**
   ```bash
   cd Dawakhana
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run start
```

This produces a standard Next.js production build. The blog is served by API routes under `app/api/blog`, so the site needs a server runtime and is not a static export.


## 📄 License

This project is built for Mufeed e aam Dawakhana. All rights reserved.
