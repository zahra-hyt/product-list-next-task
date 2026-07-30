import Image from 'next/image'

export default function ProductCard({product}) {
    return (<article
        className="
        group
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >
        <div className="relative aspect-square overflow-hidden bg-gray-100">
            <Image
                src={product.thumbnail}
                alt={product.title}
                fill
                sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                className="
            object-cover
            transition-transform
            duration-500
            group-hover:scale-105
          "
            />
        </div>

        <div className="space-y-4 p-5">

            <div>
                <h2 className="line-clamp-1 text-lg font-bold text-slate-800">
                    {product.title}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                    {product.description}
                </p>
            </div>

            <div className="flex items-center justify-between">

          <span
              className="
              rounded-full
              bg-slate-100
              px-3
              py-1
              text-xs
              font-medium
              capitalize
              text-slate-600
            "
          >
            {product.category}
          </span>

                <span className="text-sm text-amber-500">
            ⭐ {product.rating}
          </span>

            </div>

            <div className="flex items-center justify-between">

          <span className="text-2xl font-extrabold text-blue-600">
            ${product.price}
          </span>

                <button
                    className="
              rounded-xl
              bg-blue-600
              px-4
              py-2
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-blue-700
            "
                >
                    View
                </button>

            </div>

        </div>
    </article>)
}