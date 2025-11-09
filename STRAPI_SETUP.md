# Strapi CMS Setup Guide

This guide will help you set up Strapi CMS to manage your architecture firm's project content.

## Prerequisites

- Node.js 18+ installed
- Basic knowledge of REST APIs

## Step 1: Install Strapi

```bash
npx create-strapi-app@latest studiomelange-cms --quickstart
```

Or install globally:
```bash
npm install -g strapi
strapi new studiomelange-cms --quickstart
```

## Step 2: Create Content Type

1. Open your Strapi admin panel (usually at `http://localhost:1337/admin`)
2. Go to **Content-Type Builder**
3. Click **Create new collection type**
4. Name it `Project` (singular) - Strapi will pluralize it
5. Add the following fields:

### Fields for Project Content Type:

| Field Name | Type | Required | Unique |
|------------|------|----------|--------|
| `title` | Text (Short text) | Yes | No |
| `subtitle` | Text (Short text) | No | No |
| `description` | Text (Long text) | Yes | No |
| `category` | Enumeration | Yes | No |
| `location` | Text (Short text) | No | No |
| `year` | Text (Short text) | No | No |
| `type` | Text (Short text) | No | No |
| `images` | Media (Multiple media) | No | No |

### Enumeration Values for Category:
- Architecture
- Interiors
- Retail

6. Click **Save** and wait for Strapi to restart

## Step 3: Configure API Permissions

1. Go to **Settings** → **Users & Permissions Plugin** → **Roles** → **Public**
2. Under **Permissions**, find `Project`
3. Check the following permissions:
   - `find` (GET /api/projects)
   - `findOne` (GET /api/projects/:id)
4. Click **Save**

## Step 4: Add Sample Content

1. Go to **Content Manager** → **Project**
2. Click **Create new entry**
3. Fill in the fields:
   - Title: "Modern Residential Complex"
   - Subtitle: "Sustainable Living"
   - Description: "A contemporary residential development..."
   - Category: "Architecture"
   - Location: "New York, USA"
   - Year: "2023"
   - Type: "Residential"
   - Images: Upload project images
4. Click **Save** and then **Publish**

## Step 5: Configure CORS (if needed)

If your Next.js app is on a different domain/port:

1. Go to **Settings** → **Users & Permissions Plugin** → **Advanced Settings**
2. Under **CORS**, add your Next.js app URL (e.g., `http://localhost:3000`)
3. Or edit `config/middlewares.js`:

```javascript
module.exports = [
  'strapi::logger',
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': ["'self'", 'data:', 'blob:', 'https:'],
          'media-src': ["'self'", 'data:', 'blob:', 'https:'],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      enabled: true,
      origin: ['http://localhost:3000', 'https://yourdomain.com'],
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
]
```

## Step 6: Update Environment Variables

In your Next.js project, create a `.env.local` file:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_API_TOKEN=
```

For production, update with your Strapi Cloud or self-hosted URL.

## Step 7: Test the Integration

1. Start your Strapi server: `npm run develop` (in Strapi directory)
2. Start your Next.js app: `npm run dev` (in Next.js directory)
3. Visit `http://localhost:3000/projects` to see your projects

## Strapi Cloud (Recommended for Production)

1. Sign up at [Strapi Cloud](https://strapi.io/cloud)
2. Create a new project
3. Follow the setup wizard
4. Update your `.env.local` with the cloud URL:
   ```env
   NEXT_PUBLIC_STRAPI_URL=https://your-project.strapi.app
   ```

## API Endpoints

Your Strapi API will be available at:
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get a single project
- `GET /api/projects?filters[category][$eq]=Architecture` - Filter by category

The Next.js app automatically handles these API calls in `lib/strapi.ts`.

## Troubleshooting

- **CORS errors**: Make sure CORS is configured in Strapi settings
- **404 errors**: Verify the API endpoint URL and that content is published
- **Images not loading**: Check that media files are uploaded and permissions are set
- **Empty results**: Ensure projects are published (not just saved as draft)

For more help, visit [Strapi Documentation](https://docs.strapi.io/)

