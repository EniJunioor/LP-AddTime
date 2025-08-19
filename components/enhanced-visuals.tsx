export function BackgroundPattern() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Geometric shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 border-2 border-blue-200 rounded-full opacity-20"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-orange-100 rounded-lg rotate-45 opacity-30"></div>
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-blue-100 rounded-full opacity-40"></div>
      <div className="absolute bottom-20 right-40 w-24 h-24 border-2 border-orange-200 rounded-lg rotate-12 opacity-20"></div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-gradient-to-r from-orange-100 to-pink-100 rounded-full blur-3xl opacity-20"></div>
    </div>
  )
}
