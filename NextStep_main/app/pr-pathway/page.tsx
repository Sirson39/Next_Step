"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Route, FileText, CheckCircle } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"

const pathways = [
  {
    title: "Skilled Independent Visa (189)",
    points: "65+ points required",
    description: "For skilled workers who are not sponsored by an employer, state, or family member",
    requirements: ["Skills assessment", "English proficiency", "Age under 45", "Points test"],
    processing: "8-12 months",
    cost: "$4,240",
    popular: true,
  },
  {
    title: "Skilled Nominated Visa (190)",
    points: "60+ points + nomination",
    description: "For skilled workers nominated by an Australian state or territory government",
    requirements: ["State nomination", "Skills assessment", "English proficiency", "Points test"],
    processing: "8-12 months",
    cost: "$4,240",
    popular: true,
  },
  {
    title: "Regional Skilled Visa (491)",
    points: "65+ points + nomination",
    description: "For skilled workers willing to live and work in regional Australia",
    requirements: ["Regional nomination", "Skills assessment", "English proficiency", "Regional commitment"],
    processing: "8-12 months",
    cost: "$4,240",
    popular: false,
  },
  {
    title: "Graduate Visa (485)",
    points: "No points required",
    description: "Temporary visa for recent graduates to gain work experience in Australia",
    requirements: ["Recent graduate", "English proficiency", "Health insurance", "Character requirements"],
    processing: "4-6 months",
    cost: "$1,730",
    popular: true,
  },
]

const courses = [
  {
    field: "Engineering",
    courses: ["Civil Engineering", "Mechanical Engineering", "Electrical Engineering", "Software Engineering"],
    points: "High points potential",
    demand: "Very High",
    salary: "$75,000 - $120,000",
  },
  {
    field: "Healthcare",
    courses: ["Nursing", "Physiotherapy", "Occupational Therapy", "Medical Laboratory Science"],
    points: "High points potential",
    demand: "Very High",
    salary: "$65,000 - $95,000",
  },
  {
    field: "Information Technology",
    courses: ["Software Development", "Cybersecurity", "Data Science", "Network Engineering"],
    points: "High points potential",
    demand: "Very High",
    salary: "$70,000 - $110,000",
  },
  {
    field: "Education",
    courses: ["Primary Teaching", "Secondary Teaching", "Special Education", "Early Childhood"],
    points: "Medium-High points",
    demand: "High",
    salary: "$60,000 - $85,000",
  },
  {
    field: "Trades",
    courses: ["Plumbing", "Electrical", "Carpentry", "Automotive"],
    points: "Medium points",
    demand: "High",
    salary: "$55,000 - $85,000",
  },
]

const steps = [
  {
    step: "1",
    title: "Skills Assessment",
    description: "Evaluate your current qualifications and identify skill gaps",
    duration: "2-4 weeks",
  },
  {
    step: "2",
    title: "Course Selection",
    description: "Choose the right course to maximize your PR points",
    duration: "1-2 weeks",
  },
  {
    step: "3",
    title: "Enrollment Support",
    description: "Help with applications, documentation, and enrollment",
    duration: "2-6 weeks",
  },
  {
    step: "4",
    title: "Study Support",
    description: "Ongoing support throughout your studies",
    duration: "1-4 years",
  },
  {
    step: "5",
    title: "PR Application",
    description: "Assistance with permanent residency application",
    duration: "8-12 months",
  },
]

export default function PRPathwayPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                🇦🇺 Your Path to Permanent Residency
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                PR Pathway & <span className="text-primary-600">Course Change Help</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Strategic guidance to maximize your permanent residency chances through smart course selection and
                pathway planning. Turn your Australian education into a pathway to citizenship.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">85%</div>
                <div className="text-gray-600">PR Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-600">1500+</div>
                <div className="text-gray-600">Students Helped</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-orange">65+</div>
                <div className="text-gray-600">Average Points</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-purple">2-4</div>
                <div className="text-gray-600">Years to PR</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* PR Pathways Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Popular <span className="text-primary-600">PR Pathways</span>
              </h2>
              <p className="text-xl text-gray-600">Understanding your options for Australian permanent residency</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pathways.map((pathway, index) => (
              <AnimatedSection key={pathway.title} animation="scale-in" delay={index * 100}>
                <Card
                  className={`h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${pathway.popular ? "border-primary-200 bg-primary-50" : ""}`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{pathway.title}</CardTitle>
                      {pathway.popular && <Badge className="bg-primary-500">Popular</Badge>}
                    </div>
                    <div className="text-2xl font-bold text-primary-600">{pathway.points}</div>
                    <CardDescription>{pathway.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Requirements:</h4>
                        <ul className="space-y-1">
                          {pathway.requirements.map((req, idx) => (
                            <li key={idx} className="text-sm flex items-center">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Processing:</span>
                          <div>{pathway.processing}</div>
                        </div>
                        <div>
                          <span className="font-medium">Cost:</span>
                          <div className="text-primary-600 font-semibold">{pathway.cost}</div>
                        </div>
                      </div>
                      <Button className="w-full" variant={pathway.popular ? "default" : "outline"}>
                        Learn More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* PR-Friendly Courses */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                PR-Friendly <span className="text-primary-600">Course Fields</span>
              </h2>
              <p className="text-xl text-gray-600">Study areas that offer the best chances for permanent residency</p>
            </div>
          </AnimatedSection>

          <div className="space-y-6">
            {courses.map((field, index) => (
              <AnimatedSection key={field.field} animation="slide-in-left" delay={index * 100}>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{field.field}</h3>
                        <Badge className={`${field.demand === "Very High" ? "bg-red-500" : "bg-orange-500"}`}>
                          {field.demand} Demand
                        </Badge>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Popular Courses:</h4>
                        <div className="flex flex-wrap gap-1">
                          {field.courses.map((course, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm">
                          <div className="font-medium">Points Potential:</div>
                          <div className="text-green-600">{field.points}</div>
                          <div className="font-medium mt-2">Salary Range:</div>
                          <div className="text-primary-600">{field.salary}</div>
                        </div>
                      </div>
                      <div>
                        <Button className="w-full">Explore Courses</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our <span className="text-primary-600">PR Pathway Process</span>
              </h2>
              <p className="text-xl text-gray-600">Step-by-step guidance from course selection to PR approval</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={step.step} animation="scale-in" delay={index * 200}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-600 mb-2">{step.description}</p>
                  <Badge variant="outline" className="text-xs">
                    {step.duration}
                  </Badge>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Free <span className="text-primary-600">PR Assessment</span>
              </h2>
              <p className="text-xl text-gray-600">
                Get a personalized assessment of your PR chances and course recommendations
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">PR Pathway Assessment</CardTitle>
                <CardDescription>
                  Complete this assessment to receive personalized PR guidance and course recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">First Name</label>
                    <Input placeholder="Enter your first name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Last Name</label>
                    <Input placeholder="Enter your last name" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <Input type="email" placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone</label>
                    <Input placeholder="+61 or international number" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Age</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select age range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="18-24">18-24 years</SelectItem>
                        <SelectItem value="25-32">25-32 years</SelectItem>
                        <SelectItem value="33-39">33-39 years</SelectItem>
                        <SelectItem value="40-44">40-44 years</SelectItem>
                        <SelectItem value="45+">45+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Current Location</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nepal">Nepal</SelectItem>
                        <SelectItem value="india">India</SelectItem>
                        <SelectItem value="bangladesh">Bangladesh</SelectItem>
                        <SelectItem value="sri-lanka">Sri Lanka</SelectItem>
                        <SelectItem value="australia">Already in Australia</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Highest Education</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select education level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high-school">High School</SelectItem>
                        <SelectItem value="diploma">Diploma</SelectItem>
                        <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                        <SelectItem value="master">Master's Degree</SelectItem>
                        <SelectItem value="phd">PhD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">English Test Score</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select English level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="no-test">No test taken</SelectItem>
                        <SelectItem value="ielts-6">IELTS 6.0</SelectItem>
                        <SelectItem value="ielts-6.5">IELTS 6.5</SelectItem>
                        <SelectItem value="ielts-7">IELTS 7.0</SelectItem>
                        <SelectItem value="ielts-7.5">IELTS 7.5+</SelectItem>
                        <SelectItem value="pte-equivalent">PTE Equivalent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Work Experience</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No work experience</SelectItem>
                        <SelectItem value="1-2">1-2 years</SelectItem>
                        <SelectItem value="3-4">3-4 years</SelectItem>
                        <SelectItem value="5-7">5-7 years</SelectItem>
                        <SelectItem value="8+">8+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Field of Interest</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select field" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="it">Information Technology</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="trades">Trades</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Current Visa Status (if in Australia)</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select visa status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student Visa</SelectItem>
                      <SelectItem value="graduate">Graduate Visa (485)</SelectItem>
                      <SelectItem value="working-holiday">Working Holiday</SelectItem>
                      <SelectItem value="skilled">Skilled Visa</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                      <SelectItem value="offshore">Not in Australia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                  <Route className="w-4 h-4 mr-2" />
                  Get My PR Assessment
                </Button>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* Migration Agent Referral */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-in-left">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Registered <span className="text-primary-600">Migration Agents</span>
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Connect with MARA-registered migration agents who specialize in student and skilled migration
                  pathways.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span>MARA-registered professionals only</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center">
                      <FileText className="w-4 h-4 text-white" />
                    </div>
                    <span>Specializing in student visa transitions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent-orange rounded-full flex items-center justify-center">
                      <Route className="w-4 h-4 text-white" />
                    </div>
                    <span>Proven track record with PR applications</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle>Migration Agent Referral</CardTitle>
                  <CardDescription>Get connected with the right migration agent for your situation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="First Name" />
                    <Input placeholder="Last Name" />
                  </div>
                  <Input type="email" placeholder="Email Address" />
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Current Visa Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student Visa (500)</SelectItem>
                      <SelectItem value="graduate">Graduate Visa (485)</SelectItem>
                      <SelectItem value="working-holiday">Working Holiday</SelectItem>
                      <SelectItem value="visitor">Visitor Visa</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Visa Goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="189">Skilled Independent (189)</SelectItem>
                      <SelectItem value="190">State Nominated (190)</SelectItem>
                      <SelectItem value="491">Regional Skilled (491)</SelectItem>
                      <SelectItem value="partner">Partner Visa</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <Textarea placeholder="Brief description of your situation and timeline..." rows={3} />
                  <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500">
                    <FileText className="w-4 h-4 mr-2" />
                    Get Migration Agent Referral
                  </Button>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Course Transfer Help */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Course Transfer <span className="text-primary-600">Assistance</span>
              </h2>
              <p className="text-xl text-gray-600">Switch to a PR-friendly course without losing time or money</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection animation="scale-in" delay={200}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Credit Transfer Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    We analyze your current studies to maximize credit transfers to your new course.
                  </p>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span>Detailed transcript analysis</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span>Maximum credit recognition</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span>Time and cost savings</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={400}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Visa Compliance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Ensure your course change doesn't affect your visa status or future PR applications.
                  </p>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span>Visa condition compliance</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span>Course level requirements</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span>Study duration planning</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={600}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Application Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Complete assistance with your new course application and enrollment process.
                  </p>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span>Application preparation</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span>Document compilation</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span>Enrollment coordination</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-in">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your PR Journey?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join hundreds of students who achieved permanent residency with our strategic guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                <Route className="w-5 h-5 mr-2" />
                Book PR Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary-600"
              >
                <FileText className="w-5 h-5 mr-2" />
                Download PR Guide
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
