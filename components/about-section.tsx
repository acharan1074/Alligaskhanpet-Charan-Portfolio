export function AboutSection() {
  return (
    <section className="py-20 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a passionate B.Tech Computer Science student from Hyderabad, specializing in AI/ML and full-stack
              development. With hands-on experience in building real-world applications, I bridge the gap between
              artificial intelligence and practical solutions.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              My journey includes developing innovative projects like face recognition systems, hospital management
              platforms, and AI-powered applications. I'm constantly learning and adapting to new technologies in the
              rapidly evolving tech landscape.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <h3 className="text-2xl font-bold text-blue-400">15+</h3>
                <p className="text-gray-400">Projects Completed</p>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <h3 className="text-2xl font-bold text-purple-400">5+</h3>
                <p className="text-gray-400">Certifications</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Personal Info</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Location:</span>
                  <span className="text-blue-400">Hyderabad, Telangana</span>
                </div>
                <div className="flex justify-between">
                  <span>Education:</span>
                  <span className="text-blue-400">B.Tech CSE (2022-2026)</span>
                </div>
                <div className="flex justify-between">
                  <span>Languages:</span>
                  <span className="text-blue-400">English, Telugu</span>
                </div>
                <div className="flex justify-between">
                  <span>Specialization:</span>
                  <span className="text-blue-400">AI/ML & Full Stack</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
