'use client'

import {useCallback, useRef, useState} from 'react'
import {getProducts} from '@/services/productService'
import {PRODUCTS_LIMIT} from '@/utils/constants'

export function useProducts() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [loadingMore, setLoadingMore] = useState(false)
    const [error, setError] = useState(null)
    const [hasMore, setHasMore] = useState(true)

    const productsRef = useRef([])

    const fetchProducts = useCallback(async (loadMore = false) => {
        try {
            setError(null)

            if (loadMore) {
                setLoadingMore(true)
            } else {
                setLoading(true)
            }

            const skip = loadMore ? productsRef.current.length : 0

            const data = await getProducts(skip)

            setProducts(prev => {
                const updatedProducts = loadMore ? [...prev, ...data.products] : data.products

                productsRef.current = updatedProducts

                return updatedProducts
            })

            setHasMore(skip + PRODUCTS_LIMIT < data.total)

        } catch (err) {
            setError(err.message || 'Something went wrong')

        } finally {

            if (loadMore) {
                setLoadingMore(false)
            } else {
                setLoading(false)
            }

        }

    }, [])

    return {
        products, loading, loadingMore, error, hasMore, fetchProducts
    }
}