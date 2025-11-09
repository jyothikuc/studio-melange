import axios from 'axios'

// Strapi API configuration
// Update these values with your Strapi instance URL
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'
const STRAPI_API_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN || ''

const api = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    Authorization: STRAPI_API_TOKEN ? `Bearer ${STRAPI_API_TOKEN}` : '',
    'Content-Type': 'application/json',
  },
})

export interface Project {
  id: number
  attributes: {
    title: string
    subtitle: string
    description: string
    category: 'Architecture' | 'Interiors' | 'Retail'
    location?: string
    year?: string
    type?: string
    images?: {
      data: Array<{
        id: number
        attributes: {
          url: string
          alternativeText?: string
        }
      }>
    }
    createdAt: string
    updatedAt: string
    publishedAt: string
  }
}

export interface StrapiResponse<T> {
  data: T
  meta: {
    pagination?: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
}

export async function getProjects(
  category?: string
): Promise<Project[]> {
  try {
    const filters: any = {}
    if (category && category !== 'All') {
      filters.category = { $eq: category }
    }

    const response = await api.get<StrapiResponse<Project[]>>('/projects', {
      params: {
        'populate': '*',
        'filters': filters,
        'sort': 'createdAt:desc',
      },
    })

    return response.data.data || []
  } catch (error) {
    console.error('Error fetching projects from Strapi:', error)
    // Return mock data for development
    return getMockProjects(category)
  }
}

export async function getProject(id: number): Promise<Project | null> {
  try {
    const response = await api.get<StrapiResponse<Project>>(`/projects/${id}`, {
      params: {
        'populate': '*',
      },
    })

    return response.data.data || null
  } catch (error) {
    console.error('Error fetching project from Strapi:', error)
    return null
  }
}

// Mock data for development/testing
function getMockProjects(category?: string): Project[] {
  const allProjects: Project[] = [
    {
      id: 1,
      attributes: {
        title: 'Modern Residential Complex',
        subtitle: 'Sustainable Living',
        description:
          'A contemporary residential development featuring sustainable design principles and modern amenities.',
        category: 'Architecture',
        location: 'New York, USA',
        year: '2023',
        type: 'Residential',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        publishedAt: new Date().toISOString(),
      },
    },
    {
      id: 2,
      attributes: {
        title: 'Luxury Interior Design',
        subtitle: 'Elegant Spaces',
        description:
          'Sophisticated interior design combining luxury and comfort in a modern setting.',
        category: 'Interiors',
        location: 'Los Angeles, USA',
        year: '2023',
        type: 'Residential',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        publishedAt: new Date().toISOString(),
      },
    },
    {
      id: 3,
      attributes: {
        title: 'Urban Retail Space',
        subtitle: 'Modern Shopping',
        description:
          'Contemporary retail complex designed to enhance the shopping experience.',
        category: 'Retail',
        location: 'Chicago, USA',
        year: '2022',
        type: 'Commercial',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        publishedAt: new Date().toISOString(),
      },
    },
    {
      id: 4,
      attributes: {
        title: 'Corporate Headquarters',
        subtitle: 'Innovation Hub',
        description:
          'State-of-the-art office building designed to foster collaboration and innovation.',
        category: 'Architecture',
        location: 'San Francisco, USA',
        year: '2023',
        type: 'Commercial',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        publishedAt: new Date().toISOString(),
      },
    },
    {
      id: 5,
      attributes: {
        title: 'Boutique Hotel Interior',
        subtitle: 'Luxury Hospitality',
        description:
          'Elegant hotel interior design creating a memorable guest experience.',
        category: 'Interiors',
        location: 'Miami, USA',
        year: '2022',
        type: 'Hospitality',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        publishedAt: new Date().toISOString(),
      },
    },
    {
      id: 6,
      attributes: {
        title: 'Shopping Mall Design',
        subtitle: 'Retail Excellence',
        description:
          'Modern shopping destination combining retail, dining, and entertainment.',
        category: 'Retail',
        location: 'Boston, USA',
        year: '2022',
        type: 'Commercial',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        publishedAt: new Date().toISOString(),
      },
    },
  ]

  if (category && category !== 'All') {
    return allProjects.filter(
      (p) => p.attributes.category.toLowerCase() === category.toLowerCase()
    )
  }

  return allProjects
}

