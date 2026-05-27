"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import { BookOpen, DollarSign, TrendingUp, Users, Award, Heart } from "lucide-react"

const courses = [
  {
    title: "Certificate III in Individual Support (Ageing)",
    duration: "12 months",
    cost: "$8,500",
    salary: "$50,000 - $65,000/year",
    demand: "Very High",
    description: "Prepare for a rewarding career in aged care, supporting elderly Australians in their daily lives.",
    features: ["Work placement included", "Government funding available", "High job demand", "Pathway to PR"],
    provider: "TAFE NSW",
    location: "Sydney, Melbourne, Brisbane",
    nextIntake: "February 2024",
  },
  {
    title: "Certificate III in Individual Support (Disability)",
    duration: "12 months",
    cost: "$8,200",
    salary: "$48,000 - $62,000/year",
    demand: "Very High",
    description: "Support people with disabilities to live independently and participate in their communities.",
    features: ["Practical training", "Industry connections", "Flexible study options", "Career progression"],
    provider: "TAFE Victoria",
    location: "Melbourne, Geelong",
    nextIntake: "March 2024",
  },
  {
    title: "Certificate III in Early Childhood Education",
    duration: "18 months",
    cost: "$9,800",
    salary: "$45,000 - $58,000/year",
    demand: "High",
    description: "Work with children in childcare centers, kindergartens, and family day care settings.",
    features: ["Work with children", "Creative environment", "Growing industry", "Part-time options"],
    provider: "TAFE Queensland",
    location: "Brisbane, Gold Coast",
    nextIntake: "January 2024",
  },
  {
    title: "Certificate IV in Mental Health Peer Work",
    duration: "10 months",
    cost: "$7,500",
    salary: "$52,000 - $68,000/year",
    demand: "High",
    description: "Support people with mental health challenges using your lived experience and training.",
    features: ["Meaningful work", "Personal growth", "Flexible hours", "High impact role"],
    provider: "Community Services Institute",
    location: "All major cities",
    nextIntake: "February 2024",
  },
  {
    title: "Certificate III in Commercial Cookery",
    duration: "24 months",
    cost: "$12,000",
    salary: "$45,000 - $65,000/year",
    demand: "High",
    description: "Develop culinary skills and work in restaurants, hotels, and catering businesses.",
    features: ["Hands-on training", "Industry placement", "Creative career", "Entrepreneurship opportunities"],
    provider: "William Angliss Institute",
    location: "Melbourne, Sydney",
    nextIntake: "February 2024",
  },
  {
    title: "Certificate IV in Accounting and Bookkeeping",
    duration: "15 months",
    cost: "$9,200",
    salary: "$48,000 - $62,000/year",
    demand: "Moderate",
    description: "Manage financial records and provide bookkeeping services for businesses.",
    features: ["Office-based work", "Stable career", "Good progression", "Remote work options"],
    provider: "TAFE SA",
    location: "Adelaide, Online",
    nextIntake: "March 2024",
  },
]

const benefits = [
  {
    icon: TrendingUp,
    title: "High Demand Careers",
    description: "All courses lead to careers in high-demand industries with excellent job prospects",
  },
  {
    icon: DollarSign,
    title: "Good Salary Potential",
    description: "Competitive starting salaries with opportunities for career advancement",
  },
  {
    icon: Heart,
    title: "Meaningful Work",
    description: "Make a real difference in people's lives while building a rewarding career",
  },
  {
    icon: Award,
    title: "Pathway to PR",
    description: "Many courses provide pathways to permanent residency through skilled migration",
  },
]

const steps = [
  {
    step: "1",
    title: "Course Selection",
    description: "Choose the right course based on your interests and career goals",
  },
  {
    step: "2",
    title: "Enrollment Support",
    description: "We help with applications, documentation, and enrollment processes",
  },
  {
    step: "3",
    title: "Study Support",
    description: "Ongoing support throughout your studies including tutoring if needed",
  },
  {
    step: "4",
    title: "Job Placement",
    description: "Career guidance and job placement assistance upon course completion",
  },
]

export default function ShortCoursesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                📚 Fast-Track Your Career
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Aged Care & <span className="text-primary-600">Short Courses</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                High-demand short courses that lead to well-paying jobs and permanent residency pathways. Start your
                Australian career in growing industries with excellent job security.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">90%</div>
                <div className="text-gray-600">Job Placement Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-600">6-24</div>
                <div className="text-gray-600">Months Duration</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-orange">$50k+</div>
                <div className="text-gray-600">Average Salary</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-purple">PR</div>
                <div className="text-gray-600">Pathway Available</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Choose <span className="text-primary-600">Short Courses</span>?
              </h2>
              <p className="text-xl text-gray-600">Fast-track your career with industry-focused training</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <AnimatedSection key={benefit.title} animation="scale-in" delay={index * 100}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Popular <span className="text-primary-600">Short Courses</span>
              </h2>
              <p className="text-xl text-gray-600">Industry-focused courses with excellent job prospects</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <AnimatedSection key={course.title} animation="scale-in" delay={index * 100}>
                <Card className="h-full shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge className={`${course.demand === "Very High" ? "bg-red-500" : "bg-orange-500"}`}>
                        {course.demand} Demand
                      </Badge>
                      <Badge variant="outline">{course.nextIntake}</Badge>
                    </div>
                    <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
                    <CardDescription>{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Duration:</span>
                          <div className="text-primary-600 font-semibold">{course.duration}</div>
                        </div>
                        <div>
                          <span className="font-medium">Course Fee:</span>
                          <div className="text-green-600 font-semibold">{course.cost}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Potential Salary:</span>
                          <div className="text-blue-600 font-semibold">{course.salary}</div>
                        </div>
                        <div>
                          <span className="font-medium">Job Demand:</span>
                          <div
                            className={`font-semibold ${course.demand === "Very High" ? "text-red-600" : "text-orange-600"}`}
                          >
                            {course.demand}
                          </div>
                        </div>
                      </div>

                      <div className="text-sm">
                        <span className="font-medium">Work Placement:</span>
                        <div className="text-gray-600">120 hours included in course</div>
                      </div>

                      <div className="text-sm">
                        <span className="font-medium">Funding Options:</span>
                        <div className="text-gray-600">VET Student Loans available</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2">Course Features:</h4>
                      <div className="flex flex-wrap gap-1">
                        {course.features.map((feature, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button className="flex-1" size="sm">
                        Learn More
                      </Button>
                      <Button variant="outline" size="sm">
                        <BookOpen className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How We <span className="text-primary-600">Support You</span>
              </h2>
              <p className="text-xl text-gray-600">
                From course selection to job placement - we're with you every step
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={step.step} animation="scale-in" delay={index * 200}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to <span className="text-primary-600">Start Your Course</span>?
              </h2>
              <p className="text-xl text-gray-600">Get personalized course recommendations and enrollment assistance</p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">Course Enrollment Assistance</CardTitle>
                <CardDescription>Tell us about your goals and we'll recommend the best course for you</CardDescription>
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
                  <div>
                    <label className="text-sm font-medium mb-2 block">Preferred City</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select city" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="melbourne">Melbourne</SelectItem>
                        <SelectItem value="sydney">Sydney</SelectItem>
                        <SelectItem value="brisbane">Brisbane</SelectItem>
                        <SelectItem value="perth">Perth</SelectItem>
                        <SelectItem value="adelaide">Adelaide</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Course Interest</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your area of interest" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aged-care">Aged Care</SelectItem>
                      <SelectItem value="disability-support">Disability Support</SelectItem>
                      <SelectItem value="childcare">Early Childhood Education</SelectItem>
                      <SelectItem value="mental-health">Mental Health</SelectItem>
                      <SelectItem value="cookery">Commercial Cookery</SelectItem>
                      <SelectItem value="accounting">Accounting & Bookkeeping</SelectItem>
                      <SelectItem value="other">Other / Not Sure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Current Education Level</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your education level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high-school">High School</SelectItem>
                      <SelectItem value="diploma">Diploma</SelectItem>
                      <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                      <SelectItem value="master">Master's Degree</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">English Level</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your English level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                      <SelectItem value="ielts-6">IELTS 6.0+</SelectItem>
                      <SelectItem value="ielts-6.5">IELTS 6.5+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Get Course Recommendations
                </Button>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* Job Placement After Course */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Job Placement <span className="text-primary-600">After Course</span>
              </h2>
              <p className="text-xl text-gray-600">We don't just help you study - we help you get hired</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection animation="scale-in" delay={200}>
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle>Aged Care Placement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-2xl font-bold text-primary-600">95%</div>
                    <div className="text-sm text-gray-600">Job placement rate</div>
                    <div className="text-lg font-semibold">$50,000 - $65,000</div>
                    <div className="text-sm text-gray-600">Average starting salary</div>
                    <div className="mt-4">
                      <h4 className="font-medium mb-2">Typical Employers:</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>• Aged care facilities</li>
                        <li>• Home care services</li>
                        <li>• Community health centers</li>
                        <li>• Private care providers</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={400}>
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-r from-secondary-500 to-accent-orange rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle>Disability Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-2xl font-bold text-secondary-600">92%</div>
                    <div className="text-sm text-gray-600">Job placement rate</div>
                    <div className="text-lg font-semibold">$48,000 - $62,000</div>
                    <div className="text-sm text-gray-600">Average starting salary</div>
                    <div className="mt-4">
                      <h4 className="font-medium mb-2">Typical Employers:</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>• NDIS service providers</li>
                        <li>• Disability support organizations</li>
                        <li>• Group homes</li>
                        <li>• Day programs</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={600}>
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-r from-accent-purple to-accent-pink rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle>Early Childhood</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-2xl font-bold text-accent-purple">88%</div>
                    <div className="text-sm text-gray-600">Job placement rate</div>
                    <div className="text-lg font-semibold">$45,000 - $58,000</div>
                    <div className="text-sm text-gray-600">Average starting salary</div>
                    <div className="mt-4">
                      <h4 className="font-medium mb-2">Typical Employers:</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>• Childcare centers</li>
                        <li>• Kindergartens</li>
                        <li>• Family day care</li>
                        <li>• After school programs</li>
                      </ul>
                    </div>
                  </div>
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
            <h2 className="text-3xl font-bold mb-4">Start Your Career Journey Today</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of international students who built successful careers through our short courses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                <BookOpen className="w-5 h-5 mr-2" />
                Browse All Courses
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary-600"
              >
                <Users className="w-5 h-5 mr-2" />
                Book Free Consultation
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
