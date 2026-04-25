import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, Calendar } from "lucide-react"

export function EducationSection() {
  const education = [
    {
      degree: "B.Tech, Computer Science & Engineering",
      institution: "St. Mary's Group of Institutions, Hyderabad",
      period: "2022 – 2026",
      status: "Current",
    },
    {
      degree: "Intermediate",
      institution: "Ushodaya Junior College",
      period: "2020 – 2022",
      status: "Completed",
    },
    {
      degree: "Secondary School",
      institution: "TS Model School, Veldanda",
      period: "2020",
      status: "Completed",
    },
  ]

  const certifications = [
    {
      title: "Web Development Internship",
      issuer: "Skill Vertex",
      date: "Oct–Nov 2024",
      type: "Web Development",
    },
    {
      title: "Build Your Own Generative AI Model",
      issuer: "NXT WAVE",
      date: "July 2024",
      type: "AI/ML",
    },
    {
      title: "Common Internship Test",
      issuer: "Internship Studio",
      date: "June 2024",
      type: "General",
    },
    {
      title: "AI Internship Program",
      issuer: "Dexterity",
      date: "Apr–May 2024",
      type: "AI/ML",
    },
    {
      title: "Loan Approval Prediction using ML",
      issuer: "Dexterity",
      date: "Apr–May 2024",
      type: "AI/ML",
    },
  ]

  const achievements = [
    "Participated in Chatbox Hackathon",
    "Attended Tech Talk Summit",
    "Active participant in Innovate X Forum events",
    "Active participant in technical and cultural fests",
    "Core team member for Ganesh Chaturthi",
    "Core team member for Bathukamma celebrations",
    "Organized Teachers Day Celebrations",
  ]

  return (
    <section className="py-20 px-4 bg-gray-900/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Education &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Achievements
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Education and Achievements Row */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Education */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <GraduationCap className="w-6 h-6 mr-3 text-blue-400" />
              Education
            </h3>
            {education.map((edu, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-white text-lg leading-tight">{edu.degree}</CardTitle>
                    <Badge
                      variant={edu.status === "Current" ? "default" : "secondary"}
                      className={
                        edu.status === "Current" ? "bg-green-500/20 text-green-300" : "bg-gray-500/20 text-gray-300"
                      }
                    >
                      {edu.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-2">{edu.institution}</p>
                  <div className="flex items-center text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    {edu.period}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievements */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Award className="w-6 h-6 mr-3 text-yellow-400" />
              Achievements
            </h3>
            <Card className="bg-gray-800/50 border-gray-700 h-full">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="flex items-start p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700/70 transition-colors"
                    >
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mr-4 mt-2 flex-shrink-0" />
                      <span className="text-gray-300 text-sm leading-relaxed">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Certifications Row */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Award className="w-6 h-6 mr-3 text-purple-400" />
            Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {certifications.map((cert, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-colors">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm leading-tight">{cert.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 text-xs mb-2">{cert.issuer}</p>
                  <Badge
                    variant="outline"
                    className={`border-gray-600 text-xs ${
                      cert.type === "AI/ML"
                        ? "text-purple-300"
                        : cert.type === "Web Development"
                          ? "text-blue-300"
                          : "text-gray-300"
                    }`}
                  >
                    {cert.type}
                  </Badge>
                  <div className="flex items-center text-gray-400 text-xs mt-2">
                    <Calendar className="w-3 h-3 mr-1" />
                    {cert.date}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
