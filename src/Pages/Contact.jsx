import { Mail, MapPin, Phone } from 'lucide-react';

export function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24">
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-white text-5xl md:text-6xl mb-4">Get In Touch</h1>
        <p className="text-white/60 text-lg mb-12">
          Let's work together on your next project
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300">
              <div className="bg-white/10 p-3 rounded-xl">
                <Mail className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-white mb-1">Email</h3>
                <p className="text-white/60">hello@example.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300">
              <div className="bg-white/10 p-3 rounded-xl">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-white mb-1">Phone</h3>
                <p className="text-white/60">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300">
              <div className="bg-white/10 p-3 rounded-xl">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-white mb-1">Location</h3>
                <p className="text-white/60">San Francisco, CA</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-white mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-xl transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
