import {API_BASE_URL, PRODUCTS_LIMIT} from '@/utils/constants'

export async function getProducts(skip = 0) {
    const response = await fetch(`${API_BASE_URL}/products?limit=${PRODUCTS_LIMIT}&skip=${skip}`, {
        cache: 'no-store'
    })

    if (!response.ok) {
        throw new Error('Failed to fetch products')
    }

    return response.json()
}