import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Users, Database } from "lucide-react"

export function ExperienceSection() {
  const roles = [
    {
      title: "Project Developer",
      description: "Developed full-stack applications with focus on AI/ML integration and user experience",
      icon: Briefcase,
      highlights: ["Real-time systems", "Database design", "API development"],
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
    },
    {
      title: "Event Organizer",
      description: "Coordinated and managed technical and cultural events at institutional level",
      icon: Users,
      highlights: ["Team coordination", "Event planning", "Participant management"],
      color: "text-purple-400",
      bgColor: "bg-purple-500/20",
    },
    {
      title: "Data Entry Operator",
      description: "Entered and maintained large volumes of data with high accuracy and efficiency",
      icon: Database,
      highlights: ["Data verification", "Database management", "Data security", "Workflow optimization"],
      color: "text-green-400",
      bgColor: "bg-green-500/20",
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-900/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {roles.map((role, index) => {
            const Icon = role.icon
            return (
              <Card
                key={index}
                className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105 group"
              >
                <CardHeader>
                  <div className={`w-12 h-12 ${role.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${role.color}`} />
                  </div>
                  <CardTitle className="text-white text-xl">{role.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm leading-relaxed">{role.description}</p>
                  <div className="space-y-2">
                    <p className="text-gray-400 text-xs font-semibold uppercase">Key Responsibilities</p>
                    <div className="space-y-2">
                      {role.highlights.map((highlight, hIndex) => (
                        <div key={hIndex} className="flex items-center">
                          <div className={`w-1.5 h-1.5 ${role.color.replace("text-", "bg-")} rounded-full mr-2`} />
                          <span className="text-gray-300 text-sm">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
