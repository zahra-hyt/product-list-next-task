'use client'

export default function SearchInput({
                                        value, onChange
                                    }) {
    return (<div className="relative">

        <input
            type="text"
            placeholder="Search products..."
            value={value}
            onChange={onChange}
            className="
          w-full
          rounded-xl
          border
          border-slate-300
          bg-white
          px-5
          py-3
          text-sm
          text-slate-700
          placeholder:text-slate-400
          shadow-sm
          outline-none
          transition
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-100
        "
        />

    </div>)
}