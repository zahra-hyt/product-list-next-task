export default function EmptyState() {
    return (<div
        className="
        rounded-2xl
        bg-white
        p-12
        text-center
        shadow
      "
    >
        <h2 className="text-2xl font-bold text-slate-700">
            No products found
        </h2>

        <p className="mt-2 text-slate-500">
            Try another search keyword.
        </p>
    </div>)
}