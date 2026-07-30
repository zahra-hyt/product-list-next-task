'use client'

import {useEffect, useMemo, useState} from 'react'

import {useProducts} from '@/hooks/useProducts'
import {useDebounce} from '@/hooks/useDebounce'

import SearchInput from '@/components/SearchInput'
import ProductList from '@/components/ProductList'
import LoadingState from '@/components/LoadingState'
import ErrorState from '@/components/ErrorState'
import EmptyState from '@/components/EmptyState'

export default function Home() {
    const {
        products, loading, loadingMore, error, hasMore, fetchProducts
    } = useProducts()

    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search, 400)

    useEffect(() => {
        fetchProducts()
    }, [fetchProducts])

    const filteredProducts = useMemo(() => {
        if (!debouncedSearch.trim()) {
            return products
        }

        return products.filter(product => product.title
            .toLowerCase()
            .includes(debouncedSearch.toLowerCase()))
    }, [products, debouncedSearch])

    return (<main className="min-h-screen bg-slate-100 py-12">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            <header className="mb-10 text-center">

                <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">
                    Discover Products
                </h1>

                <p className="mt-3 text-slate-500">
                    Browse the latest products
                </p>

            </header>

            <div className="mx-auto mb-14 max-w-md">
                <SearchInput
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {loading && products.length === 0 && (<LoadingState/>)}

            {!loading && error && (<ErrorState
                message={error}
                onRetry={() => fetchProducts()}
            />)}

            {!loading && !error && filteredProducts.length === 0 && (<EmptyState/>)}

            {!loading && !error && filteredProducts.length > 0 && (<>
                <div className="mt-6">
                    <ProductList
                        products={filteredProducts}
                    />
                </div>

                {hasMore && !debouncedSearch && (<div className="mt-14 flex justify-center">

                    <button
                        disabled={loadingMore}
                        onClick={() => fetchProducts(true)}
                        className="
                rounded-xl
                bg-blue-600
                px-10
                py-3
                font-semibold
                text-white
                shadow-md
                transition
                duration-300
                hover:bg-blue-700
                hover:shadow-lg
                disabled:cursor-not-allowed
                disabled:opacity-50
            "
                    >
                        {loadingMore ? 'Loading...' : 'Load More'}
                    </button>

                </div>)}
            </>)}

        </div>

    </main>)
}