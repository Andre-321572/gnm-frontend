import { defineStore } from 'pinia'
import axios from 'axios'
import { markRaw } from 'vue'

export const useGNMStore = defineStore('gnm', () => {
    const config = useRuntimeConfig()
    const apiBase = config.public.apiBase || 'http://localhost:8000/api'

    // State
    const stats = ref({
        experience: '5',
        clients: '150',
        partners: '12'
    })

    const clients = ref<any[]>([])
    const articles = ref<any[]>([])
    const messages = ref<any[]>([])
    const isLoading = ref(false)
    // Token: only read from localStorage on client side to avoid SSR mismatch
    const token = ref<string | null>(null)

    // Media URL Helper
    const getMediaUrl = (path: string | null) => {
        if (!path) return null
        
        // If it's a full URL, we normalize the domain to use our current apiBase domain (to fix port mismatches)
        if (path.startsWith('http')) {
            const domain = apiBase.replace('/api/v1', '')
            // Regex to replace whatever domain is in the URL with our corrected domain
            return path.replace(/^https?:\/\/[^\/]+/, domain)
        }

        const domain = apiBase.replace('/api/v1', '')
        // Ensure path starts with storage/ if it's a local file relative to storage root
        const finalPath = path.startsWith('storage') ? path : `storage/${path.replace(/^\//, '')}`
        
        return `${domain}/${finalPath.replace(/^\//, '')}`
    }

    // Initialize token from localStorage only on client side
    if (import.meta.client) {
        token.value = localStorage.getItem('gnm_token')
    }

    // Auth Actions
    const login = async (credentials: { email: string; password: string }) => {
        try {
            const response = await axios.post(`${apiBase}/auth/login`, credentials)
            token.value = response.data.token
            if (import.meta.client) {
                localStorage.setItem('gnm_token', response.data.token)
            }
            return true
        } catch (error) {
            console.error('Login error:', error)
            return false
        }
    }

    const logout = () => {
        token.value = null
        if (typeof window !== 'undefined') {
            localStorage.removeItem('gnm_token')
        }
        navigateTo('/admin/login')
    }

    // API Helper
    const api = axios.create({
        baseURL: apiBase,
        headers: {
            'Accept': 'application/json'
        }
    })

    api.interceptors.request.use((config) => {
        // Always try to get token from state or localStorage as fallback
        const activeToken = token.value || (import.meta.client ? localStorage.getItem('gnm_token') : null)
        if (activeToken) {
            config.headers.Authorization = `Bearer ${activeToken}`
        }
        return config
    })

    // 401 interceptor: auto-redirect to login on expired/invalid token
    api.interceptors.response.use(
        (response) => response,
        (error) => {
            if (error.response?.status === 401) {
                console.warn('Session expirée. Redirection vers la connexion...')
                token.value = null
                if (import.meta.client) {
                    localStorage.removeItem('gnm_token')
                    navigateTo('/admin/login')
                }
            }
            return Promise.reject(error)
        }
    )

    // Data Actions
    const fetchStats = async () => {
        try {
            // For dashboard we use admin settings, otherwise public
            const url = token.value ? '/admin/settings' : '/settings/public'
            const response = await api.get(url)
            // Backend maps to groups. If public, it's grouped by group.
            if (!token.value && response.data.stats) {
                // Map public stats if needed
                stats.value = response.data.stats.reduce((acc: any, s: any) => {
                    acc[s.key] = s.value
                    return acc
                }, {})
            } else {
                stats.value = response.data
            }
        } catch (error) {
            console.error('Fetch stats error:', error)
        }
    }

    const updateStats = async (newStats: any) => {
        try {
            await api.put('/admin/settings', newStats)
            stats.value = { ...stats.value, ...newStats }
        } catch (error) {
            console.error('Update stats error:', error)
        }
    }

    const fetchClients = async () => {
        try {
            const url = token.value ? '/admin/partners' : '/partners'
            const response = await api.get(url)
            clients.value = response.data.data || response.data
        } catch (error) {
            console.error('Fetch clients error:', error)
        }
    }

    const addClient = async (client: { name: string, logo: any }) => {
        try {
            const formData = new FormData()
            formData.append('name', client.name)
            if (client.logo) {
                formData.append('logo', client.logo)
            }
            const response = await api.post('/admin/partners', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            clients.value.push(response.data.data || response.data)
        } catch (error: any) {
            if (error.response?.data) {
                console.error('Add client validation error:', JSON.stringify(error.response.data, null, 2))
            } else {
                console.error('Add client error:', error)
            }
            throw error
        }
    }

    const removeClient = async (id: number) => {
        try {
            await api.delete(`/admin/partners/${id}`)
            clients.value = clients.value.filter(c => c.id !== id)
        } catch (error) {
            console.error('Remove client error:', error)
        }
    }

    const fetchArticles = async () => {
        try {
            const url = token.value ? '/admin/blog' : '/blog'
            const response = await api.get(url)
            articles.value = response.data.data || response.data
        } catch (error) {
            console.error('Fetch articles error:', error)
        }
    }

    const fetchArticle = async (id: string | number) => {
        try {
            const response = await api.get(`/blog/${id}`)
            return response.data.data || response.data
        } catch (error) {
            console.error('Fetch article error:', error)
            return null
        }
    }

    const removeArticle = async (id: string | number) => {
        try {
            await api.delete(`/admin/blog/${id}`)
            articles.value = articles.value.filter(a => a.id !== id)
        } catch (error) {
            console.error('Remove article error:', error)
        }
    }

    const addArticle = async (formData: FormData) => {
        try {
            const response = await api.post('/admin/blog', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            // Insert at the beginning of the list
            articles.value.unshift(response.data.data || response.data)
            return response.data.data || response.data
        } catch (error) {
            console.error('Add article error:', error)
            throw error
        }
    }

    const updateArticle = async (id: string | number, data: any) => {
        try {
            // If it's a FormData (for images), use POST with _method=PUT for Laravel compatibility if needed, 
            // but for simple fields like is_featured, a PUT request is fine.
            const response = await api.put(`/admin/blog/${id}`, data)
            const index = articles.value.findIndex(a => a.id === id)
            if (index !== -1) {
                articles.value[index] = { ...articles.value[index], ...response.data.data || response.data }
            }
            return true
        } catch (error) {
            console.error('Update article error:', error)
            return false
        }
    }

    const fetchMessages = async () => {
        try {
            const response = await api.get('/admin/contacts')
            messages.value = response.data.data || response.data
        } catch (error) {
            console.error('Fetch messages error:', error)
        }
    }

    const markMessageAsRead = async (id: string | number) => {
        try {
            await api.put(`/admin/contacts/${id}/read`)
            const m = messages.value.find(msg => msg.id === id)
            if (m) {
                m.is_read = true
                m.read = true
            }
            return true
        } catch (error) {
            console.error('Mark as read error:', error)
            return false
        }
    }

    return {
        stats,
        clients,
        articles,
        messages,
        token,
        isLoading,
        login,
        logout,
        fetchStats,
        updateStats,
        fetchClients,
        addClient,
        removeClient,
        fetchArticles,
        fetchArticle,
        addArticle,
        removeArticle,
        updateArticle,
        fetchMessages,
        markMessageAsRead,
        getMediaUrl,
        api: markRaw(api)
    }
})
