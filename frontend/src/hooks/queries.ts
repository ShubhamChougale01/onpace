import { useQuery } from '@tanstack/react-query'
import { api } from '../api'

export const useSite = () => useQuery({ queryKey: ['site'], queryFn: api.site, staleTime: 5 * 60_000 })
export const useServiceGroups = () => useQuery({ queryKey: ['service-groups'], queryFn: api.serviceGroups })
export const useServices = (group?: string) => useQuery({ queryKey: ['services', group], queryFn: () => api.services(group) })
export const useService = (slug: string) => useQuery({ queryKey: ['service', slug], queryFn: () => api.service(slug) })
export const useIndustries = () => useQuery({ queryKey: ['industries'], queryFn: api.industries })
export const useFaqs = (scope?: string) => useQuery({ queryKey: ['faqs', scope], queryFn: () => api.faqs(scope) })
export const usePolicy = (slug: string) => useQuery({ queryKey: ['policy', slug], queryFn: () => api.policy(slug) })
export const useBlog = (p: { category?: string; page?: number; page_size?: number } = {}) => useQuery({ queryKey: ['blog', p], queryFn: () => api.blog(p) })
export const usePost = (slug: string) => useQuery({ queryKey: ['post', slug], queryFn: () => api.post(slug) })
export const useJobs = () => useQuery({ queryKey: ['jobs'], queryFn: api.jobs })
