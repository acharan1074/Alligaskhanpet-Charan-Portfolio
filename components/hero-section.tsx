"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Phone, Download } from "lucide-react"

export function HeroSection() {
  const handleResumeDownload = () => {
    const link = document.createElement("a")
    link.href = "/resume.pdf"
    link.download = "Alligaskhanpetcharan_Resume.pdf"
    link.click()
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 animate-pulse" />
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left side - Text content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-blue-400 text-lg font-medium">Hello, I'm</p>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Alligaskhanpet
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Charan</span>
            </h1>
            <p className="text-xl text-gray-300 font-medium">Full Stack Developer | AI & ML Enthusiast | Problem Solver</p>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
            I am a B.Tech student specializing in AI & ML with strong skills in web development and problem-solving. I have built real-time projects like an Automated Hostel Gatepass System and professional websites. I enjoy creating scalable and user-friendly applications that solve real-world problems.
          </p>

          <Button
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-purple-500/50 transition-all"
            onClick={() =>
              (window.location.href =
                "mailto:acharan1074@gmail.com?subject=Portfolio Inquiry&body=Hi Charan, I found your portfolio and would like to discuss...")
            }
          >
            <Mail className="w-5 h-5 mr-3" />
            Get In Touch
          </Button>

          <div className="flex gap-6 pt-6">
            <a href="mailto:acharan1074@gmail.com" className="text-gray-400 hover:text-blue-400 hover:scale-110 transition-all duration-300 p-2 bg-gray-800/30 rounded-full hover:bg-blue-500/20">
              <Mail className="w-6 h-6" />
            </a>
            <a href="tel:9705309630" className="text-gray-400 hover:text-green-400 hover:scale-110 transition-all duration-300 p-2 bg-gray-800/30 rounded-full hover:bg-green-500/20">
              <Phone className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-100 hover:scale-110 transition-all duration-300 p-2 bg-gray-800/30 rounded-full hover:bg-gray-700/50">
              <Github className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-300 hover:scale-110 transition-all duration-300 p-2 bg-gray-800/30 rounded-full hover:bg-blue-500/20">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Right side - Profile image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center backdrop-blur-sm border border-gray-700">
              <img
                src="/images/charan-photo.jpeg"
                alt="Alligaskhanpet Charan"
                className="w-72 h-72 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-gray-700"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">AI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-gray-400" />
      </div>
    </section>
  )
}
