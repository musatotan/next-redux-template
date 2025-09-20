export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Next.js + Redux Template
          </h1>
          <p className="text-gray-600 mb-6">
            Next.js 15 + Redux Toolkit + TypeScript
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <code className="bg-white px-2 py-1 rounded text-xs">
                src/domains/
              </code>{" "}
              Start by creating your domains here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
