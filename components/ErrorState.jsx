export default function ErrorState({
                                       message, onRetry
                                   }) {
    return (<div
        className="
        rounded-2xl
        border
        border-red-200
        bg-red-50
        p-10
        text-center
      "
    >

        <h2 className="text-xl font-bold text-red-600">
            Something went wrong
        </h2>

        <p className="mt-3 text-red-500">
            {message}
        </p>


        <button
            onClick={onRetry}
            className="
          mt-6
          rounded-xl
          bg-red-600
          px-6
          py-3
          font-semibold
          text-white
          transition
          hover:bg-red-700
        "
        >
            Try Again
        </button>

    </div>)
}