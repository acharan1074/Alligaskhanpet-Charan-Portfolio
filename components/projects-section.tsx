"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Crown N Bloom Foundation",
      description:
        "Professional website for Crown N Bloom Center - a rehabilitation and special education center for children with neuro-developmental disorders. Features service showcases, consultation booking, and responsive design.",
      image: "/images/crown-foundation.png",
      technologies: ["React", "Next.js", "Tailwind CSS", "Responsive Design"],
      category: "Web Development",
      liveUrl: "https://www.crownfoundation.co.in",
      isLive: true,
    },
    {
      title: "Milk Delivery System (Shreshtha)",
      description:
        "Subscription-based milk delivery platform with monthly subscription management, colony-wise delivery routing, and comprehensive admin dashboard for operations.",
      image: "/images/milk-delivery.png",
      technologies: ["MERN Stack", "MongoDB", "Express", "Node.js", "React"],
      category: "Web Development",
      isLive: false,
    },
    {
      title: "Online Hostel Gatepass System",
      description:
        "Full-stack web application enabling students to request outing passes with QR-based scanning, parent approval system, and automated alerts.",
      image: "/images/hostel-gatepass.png",
      technologies: ["HTML", "CSS", "JavaScript", "QR Code API"],
      category: "Web Development",
      liveUrl: "https://hostel-gatepass-system.vercel.app",
      isLive: true,
    },
    {
      title: "Face Recognition Attendance System",
      description:
        "Python-based real-time facial recognition system using OpenCV to mark attendance, reducing proxy attendance and improving security.",
      image: "/images/face-recognition.png",
      technologies: ["Python", "OpenCV", "Machine Learning"],
      category: "AI/ML",
      isLive: false,
    },
    {
      title: "Hospital Management Website",
      description:
        "Responsive website for hospitals to manage patient records, doctor appointments, billing, and staff data with clean UI/UX.",
      image: "/images/hospital-website.png",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      category: "Web Development",
      isLive: false,
    },
    {
      title: "Weather Application",
      description:
        "Responsive weather web app using OpenWeatherMap API to fetch real-time weather data including temperature, humidity, and conditions.",
      image: "/images/weather-app.png",
      technologies: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API"],
      category: "Web Development",
      isLive: false,
    },
    {
      title: "Handwritten Digit Recognition",
      description:
        "Machine learning model using Support Vector Machines to classify handwritten digit images with high accuracy metrics.",
      image: "/images/digit-recognition.png",
      technologies: ["Python", "Scikit-learn", "SVM", "Machine Learning"],
      category: "AI/ML",
      isLive: false,
    },
    {
      title: "Loan Approval Prediction",
      description:
        "ML model using logistic regression to predict loan approval based on income, credit history, and loan amount parameters.",
      image: "/images/loan-prediction.jpeg",
      technologies: ["Python", "Logistic Regression", "Data Analysis"],
      category: "AI/ML",
      isLive: false,
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Here are some of the projects I've worked on, showcasing my skills in AI/ML, web development, and full-stack
            systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105 group"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Badge
                    variant="secondary"
                    className={`${project.category === "AI/ML" ? "bg-purple-500/20 text-purple-300" : "bg-blue-500/20 text-blue-300"}`}
                  >
                    {project.category}
                  </Badge>
                </div>
                {project.isLive && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-green-500/90 text-white animate-pulse">LIVE</Badge>
                  </div>
                )}
              </div>

              <CardHeader>
                <CardTitle className="text-white text-xl">{project.title}</CardTitle>
                <CardDescription className="text-gray-400 line-clamp-3">{project.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="border-gray-600 text-gray-300 text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-700 flex-1 bg-transparent"
                    onClick={() =>
                      window.open(
                        `https://github.com/acharan1074/${project.title.toLowerCase().replace(/\s+/g, "-")}`,
                        "_blank",
                      )
                    }
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 flex-1"
                    onClick={() => {
                      if (project.isLive && project.liveUrl) {
                        window.open(project.liveUrl, "_blank")
                      } else {
                        alert(`Demo for ${project.title} - Contact me for live demonstration!`)
                      }
                    }}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {project.isLive ? "Live Demo" : "Demo"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
