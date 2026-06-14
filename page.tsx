import Recorder from '@/components/Recorder';
import { Mail, Mic, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-8 md:p-24 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="z-10 w-full max-w-4xl flex flex-col items-center space-y-12">
        <header className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 glass-panel rounded-full mb-4">
            <Sparkles className="w-6 h-6 text-brand-500 mr-2" />
            <span className="font-semibold text-sm tracking-widest uppercase text-brand-100">AI Powered</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Voice to Email
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Speak your thoughts, and let our AI craft the perfect professional email reply in seconds.
          </p>
        </header>

        <section className="w-full glass-panel p-8">
          <Recorder />
        </section>
      </div>
    </main>
  );
}
