import CsvUploader from '@/components/CsvUploader';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="p-6 min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header avec thème bleu-orange */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-8 mb-8 transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]">
        <div className="flex items-center justify-center">
          <div className="flex items-center space-x-6">
            {/* Logo container avec gradient bleu-orange */}
            <div className="w-16 h-16 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-orange-500 rounded-2xl shadow-lg transform rotate-3 animate-pulse"></div>
              <div className="absolute inset-1 bg-white rounded-xl shadow-inner flex items-center justify-center transform -rotate-3">
                <Image
                  src="/favicon.ico"
                  alt="Aviator Analytics Logo"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
            </div>
            
            {/* Texte avec couleurs bleu-orange */}
            <div className="text-center sm:text-left">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent mb-2">
                Aviator Analytics
              </h1>
              <p className="text-gray-600 text-lg font-semibold tracking-wide">
                Advanced Data Analytics
              </p>
              <div className="flex items-center justify-center sm:justify-start space-x-2 mt-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
                <span className="text-sm text-gray-500 font-medium">Ready to analyze</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Composant d'upload avec accents bleu-orange */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-8 transition-all duration-300 hover:shadow-2xl">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent mb-2">
            Upload Your Dataset
          </h2>
          <p className="text-gray-600">Transform data into insights with AI-powered analytics</p>
        </div>
        <CsvUploader />
      </div>

      {/* Footer avec gradient */}
      <div className="text-center mt-8 p-4">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-orange-500/10 px-6 py-3 rounded-full border border-blue-200/50">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
          <p className="text-gray-600 text-sm font-medium">
            © 2025 Aviator Analytics. Tous droits réservés. <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent font-bold">Naaima BAKRIM</span>
          </p>
        </div>
      </div>
    </main>
  );
}