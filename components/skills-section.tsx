import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Code, Database, Palette, Users, Zap } from "lucide-react"

export function SkillsSection() {
  const technicalSkills = [
    { category: "Frontend", skills: ["HTML", "CSS", "JavaScript", "React"], icon: Palette },
    { category: "Backend", skills: ["Python", "Django", "Node.js", "Flask"], icon: Code },
    { category: "Database", skills: ["PostgreSQL", "MongoDB", "Firebase"], icon: Database },
    { category: "Tools", skills: ["Git", "Power BI", "VS Code", "Docker"], icon: Zap },
  ]

  const aimlSkills = [
    "Machine Learning Basics",
    "Deep Learning",
    "Data Analysis",
    "Scikit-learn",
    "OpenCV",
    "Natural Language Processing",
    "AI Tools (ChatGPT, Blackbox AI)",
    "Model Deployment",
  ]

  const softSkills = [
    "Leadership & Team Coordination",
    "Problem Solving & Logical Reasoning",
    "Time Management & Prioritization",
    "Interpersonal & Communication Skills",
    "Active Listening & Observation",
    "Customer Service Orientation",
    "Collaboration & Teamwork",
    "Project Management Basics",
  ]

  return (
    <section className="py-20 px-4 bg-gray-900/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Technical Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {technicalSkills.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-colors">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center text-lg">
                    <IconComponent className="w-5 h-5 mr-3 text-blue-400" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* AI/ML and Soft Skills Row */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* AI/ML Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <Brain className="w-6 h-6 mr-3 text-purple-400" />
              AI/ML Skills
            </h3>
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-3">
                  {aimlSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700/70 transition-colors"
                    >
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-3" />
                      <span className="text-gray-300 text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Soft Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <Users className="w-6 h-6 mr-3 text-green-400" />
              Soft Skills
            </h3>
            <Card className="bg-gray-800/50 border-gray-700">
              <CardContent className="p-6">
                <div className="grid gap-4">
                  {softSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700/70 transition-colors"
                    >
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-4" />
                      <span className="text-gray-300 text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
