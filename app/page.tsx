// app/page.js (Next.js 13+ with App Router)
// or pages/index.js (Next.js <=12)

export default function Home() {
  // Only NEXT_PUBLIC_* variables are accessible on the client side
  const envVars = {
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_CUSTOM: process.env.NEXT_PUBLIC_CUSTOM,
  };

  const isEnvLoaded = Object.values(envVars).some((val) => val !== undefined);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black-50 p-6">
      <h1 className="text-3xl font-bold mb-6">
        Well done on running the docker container 🎉
      </h1>

      <p className="text-lg mb-4">
        {isEnvLoaded ? "✅ .env file loaded!" : "❌ .env not loaded."}
      </p>

      {isEnvLoaded && (
        <div className="bg-black shadow rounded-lg p-4 w-full max-w-md">
          <h2 className="text-xl font-semibold mb-2">Environment Variables</h2>
          <ul className="text-sm">
            {Object.entries(envVars).map(([key, value]) => (
              <li key={key} className="mb-1">
                <strong>{key}:</strong> {value ?? "undefined"}
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}
