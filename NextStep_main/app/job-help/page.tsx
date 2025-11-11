"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Briefcase, FileText, Users, TrendingUp, Clock, DollarSign, MapPin, Star } from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "Resume & Cover Letter",
    description: "Professional resume writing and cover letter optimization for Australian job market",
    features: ["ATS-friendly format", "Industry-specific keywords", "Professional review", "Unlimited revisions"],
    price: "$99",
  },
  {
    icon: Users,
    title: "Interview Preparation",
    description: "Mock interviews and coaching to boost your confidence and performance",
    features: ["1-on-1 coaching", "Industry-specific questions", "Feedback & tips", "Follow-up support"],
    price: "$149",
  },
  {
    icon: TrendingUp,
    title: "Career Coaching",
    description: "Personalized career guidance and job search strategy development",
    features: ["Career assessment", "Job search strategy", "LinkedIn optimization", "Networking guidance"],
    price: "$199",
  },
  {
    icon: Briefcase,
    title: "Job Placement Support",
    description: "Direct connections with employers and job placement assistance",
    features: ["Employer network", "Job matching", "Application support", "Salary negotiation"],
    price: "$299",
  },
]

const jobCategories = [
  {
    category: "Hospitality & Tourism",
    jobs: [
      { title: "Waitstaff", salary: "$22-25/hour", location: "Melbourne CBD", type: "Part-time" },
      { title: "Kitchen Hand", salary: "$21-24/hour", location: "Various", type: "Casual" },
      { title: "Hotel Receptionist", salary: "$50,000/year", location: "Sydney", type: "Full-time" },
    ],
  },
  {
    category: "Retail & Customer Service",
    jobs: [
      { title: "Sales Assistant", salary: "$21-23/hour", location: "Shopping Centers", type: "Part-time" },
      { title: "Customer Service Rep", salary: "$45,000/year", location: "Brisbane", type: "Full-time" },
      { title: "Cashier", salary: "$21/hour", location: "Various", type: "Casual" },
    ],
  },
  {
    category: "IT & Technology",
    jobs: [
      { title: "Junior Developer", salary: "$65,000/year", location: "Melbourne", type: "Full-time" },
      { title: "IT Support", salary: "$55,000/year", location: "Sydney", type: "Full-time" },
      { title: "Data Entry", salary: "$23/hour", location: "Remote", type: "Part-time" },
    ],
  },
]

const workshops = [
  {
    title: "Australian Workplace Culture",
    date: "Every Monday",
    time: "6:00 PM - 8:00 PM",
    duration: "2 hours",
    price: "Free",
    description: "Understanding Australian workplace norms, communication styles, and professional etiquette",
  },
  {
    title: "LinkedIn Mastery for Job Seekers",
    date: "Every Wednesday",
    time: "7:00 PM - 9:00 PM",
    duration: "2 hours",
    price: "Free",
    description: "Optimize your LinkedIn profile, network effectively, and find job opportunities",
  },
  {
    title: "Interview Skills Workshop",
    date: "Every Friday",
    time: "6:00 PM - 8:00 PM",
    duration: "2 hours",
    price: "Free",
    description: "Practice common interview questions and learn effective answering techniques",
  },
]

export default function JobHelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                💼 Launch Your Career
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Job Help & <span className="text-primary-600">Career Support</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive job search support for international students. From resume writing to job placement - we
                help you land your dream job in Australia.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">95%</div>
                <div className="text-gray-600">Job Placement Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-600">2000+</div>
                <div className="text-gray-600">Students Helped</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-orange">500+</div>
                <div className="text-gray-600">Partner Employers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-purple">$65k</div>
                <div className="text-gray-600">Average Starting Salary</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our <span className="text-primary-600">Job Support Services</span>
              </h2>
              <p className="text-xl text-gray-600">Comprehensive career support tailored for international students</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} animation="scale-in" delay={index * 100}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <div className="text-2xl font-bold text-primary-600">{service.price}</div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-sm flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-4">Get Started</Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Job Board Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Current <span className="text-primary-600">Job Opportunities</span>
              </h2>
              <p className="text-xl text-gray-600">Fresh job listings updated daily from our partner employers</p>
            </div>
          </AnimatedSection>

          <div className="space-y-8">
            {jobCategories.map((category, index) => (
              <AnimatedSection key={category.category} animation="slide-in-left" delay={index * 200}>
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-primary-600">{category.category}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {category.jobs.map((job, idx) => (
                      <Card key={idx} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold">{job.title}</h4>
                            <Badge variant={job.type === "Full-time" ? "default" : "secondary"}>{job.type}</Badge>
                          </div>
                          <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1" />
                              <span>{job.salary}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              <span>{job.location}</span>
                            </div>
                          </div>
                          <Button size="sm" className="w-full mt-3">
                            Apply Now
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection animation="fade-in" delay={600}>
            <div className="text-center mt-12">
              <Button size="lg" className="bg-gradient-to-r from-primary-500 to-secondary-500">
                <Briefcase className="w-5 h-5 mr-2" />
                View All Jobs
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Enhanced Job Board with Internships */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Internships & <span className="text-primary-600">Graduate Programs</span>
              </h2>
              <p className="text-xl text-gray-600">Exclusive opportunities for international students</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection animation="slide-in-left">
              <Card className="border-blue-200 bg-blue-50">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>Marketing Intern</CardTitle>
                      <p className="text-sm text-gray-600">Digital Marketing Agency</p>
                    </div>
                    <Badge className="bg-blue-500">Internship</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-1" />
                      <span>$25/hour + mentorship</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>Melbourne CBD</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>20 hours/week, 6 months</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Requirements:</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• Currently studying Marketing/Business</li>
                      <li>• Social media experience</li>
                      <li>• Strong English communication</li>
                    </ul>
                  </div>
                  <Button className="w-full mt-4">Apply Now</Button>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right">
              <Card className="border-green-200 bg-green-50">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>IT Graduate Program</CardTitle>
                      <p className="text-sm text-gray-600">Tech Startup</p>
                    </div>
                    <Badge className="bg-green-500">Graduate</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-1" />
                      <span>$65,000/year + benefits</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>Sydney, Remote options</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>Full-time, 12-month program</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Requirements:</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• Recent IT/Computer Science graduate</li>
                      <li>• Programming experience (Python/Java)</li>
                      <li>• Eligible to work in Australia</li>
                    </ul>
                  </div>
                  <Button className="w-full mt-4">Apply Now</Button>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Workshops Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Free <span className="text-primary-600">Training Workshops</span>
              </h2>
              <p className="text-xl text-gray-600">
                Regular workshops to enhance your job search skills and workplace readiness
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workshops.map((workshop, index) => (
              <AnimatedSection key={workshop.title} animation="scale-in" delay={index * 200}>
                <Card className="h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{workshop.title}</CardTitle>
                      <Badge className="bg-green-500">{workshop.price}</Badge>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        <span>
                          {workshop.date} • {workshop.time}
                        </span>
                      </div>
                      <div>Duration: {workshop.duration}</div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{workshop.description}</p>
                    <Button className="w-full">Register Now</Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Upload Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-in-left">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Get Your Resume <span className="text-primary-600">Reviewed</span>
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Upload your current resume for a free professional review. Our experts will provide detailed feedback
                  and improvement suggestions.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                      <FileText className="w-4 h-4 text-white" />
                    </div>
                    <span>Professional formatting and structure review</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-white" />
                    </div>
                    <span>Industry-specific keyword optimization</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent-orange rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <span>ATS compatibility check</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle>Free Resume Review</CardTitle>
                  <CardDescription>Get professional feedback on your resume within 24 hours</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="First Name" />
                    <Input placeholder="Last Name" />
                  </div>
                  <Input type="email" placeholder="Email Address" />
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hospitality">Hospitality</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="it">Information Technology</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                    </SelectContent>
                  </Select>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Upload Resume (PDF, DOC, DOCX)</label>
                    <Input type="file" accept=".pdf,.doc,.docx" />
                  </div>
                  <Textarea placeholder="Any specific areas you'd like us to focus on?" rows={3} />
                  <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500">
                    <FileText className="w-4 h-4 mr-2" />
                    Submit for Review
                  </Button>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Employer Referral Program */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-in-left">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Connect with <span className="text-primary-600">Top Employers</span>
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Our employer network actively seeks international students for their diverse perspectives and strong
                  work ethic.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-white" />
                    </div>
                    <span>500+ partner employers across Australia</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-white" />
                    </div>
                    <span>Direct referrals to hiring managers</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent-orange rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <span>Exclusive job opportunities for our students</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle>Employer Referral Request</CardTitle>
                  <CardDescription>Get referred directly to employers in your field</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="First Name" />
                    <Input placeholder="Last Name" />
                  </div>
                  <Input type="email" placeholder="Email Address" />
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Industry Preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hospitality">Hospitality</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="it">Information Technology</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Experience Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level</SelectItem>
                      <SelectItem value="junior">Junior (1-2 years)</SelectItem>
                      <SelectItem value="mid">Mid Level (3-5 years)</SelectItem>
                      <SelectItem value="senior">Senior (5+ years)</SelectItem>
                    </SelectContent>
                  </Select>
                  <Textarea placeholder="Tell us about your skills and career goals..." rows={3} />
                  <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500">
                    <Users className="w-4 h-4 mr-2" />
                    Request Employer Referral
                  </Button>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Accelerate Your Career?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of international students who found their dream jobs with our help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                <Briefcase className="w-5 h-5 mr-2" />
                Start Job Search
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary-600"
              >
                <Users className="w-5 h-5 mr-2" />
                Book Career Consultation
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
