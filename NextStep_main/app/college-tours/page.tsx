"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import { GraduationCap, MapPin, Calendar, Clock, Star, Users, Award } from "lucide-react"

const colleges = [
  {
    name: "Monash University",
    location: "Clayton, Melbourne",
    image: "/placeholder.svg?height=200&width=300",
    rating: 4.8,
    courses: ["Engineering", "Business", "Medicine", "IT"],
    fees: "$45,000/year",
    intake: "Feb, Jul",
    scholarships: "Available",
    description: "World-renowned university with excellent research facilities",
  },
  {
    name: "University of Melbourne",
    location: "Parkville, Melbourne",
    image: "/placeholder.svg?height=200&width=300",
    rating: 4.9,
    courses: ["Law", "Medicine", "Arts", "Science"],
    fees: "$48,000/year",
    intake: "Feb, Jul",
    scholarships: "Merit-based",
    description: "Australia's top-ranked university with prestigious programs",
  },
  {
    name: "RMIT University",
    location: "Melbourne CBD",
    image: "/placeholder.svg?height=200&width=300",
    rating: 4.6,
    courses: ["Design", "Technology", "Business", "Media"],
    fees: "$38,000/year",
    intake: "Feb, Jul, Oct",
    scholarships: "Industry partnerships",
    description: "Practical, industry-focused education in the heart of Melbourne",
  },
  {
    name: "University of Sydney",
    location: "Camperdown, Sydney",
    image: "/placeholder.svg?height=200&width=300",
    rating: 4.7,
    courses: ["Medicine", "Engineering", "Business", "Arts"],
    fees: "$46,000/year",
    intake: "Feb, Aug",
    scholarships: "International scholarships",
    description: "Historic university with beautiful campus and strong alumni network",
  },
  {
    name: "Queensland University of Technology",
    location: "Brisbane, QLD",
    image: "/placeholder.svg?height=200&width=300",
    rating: 4.5,
    courses: ["IT", "Business", "Health", "Creative Industries"],
    fees: "$35,000/year",
    intake: "Feb, Jul",
    scholarships: "QUT Excellence",
    description: "Modern university with strong industry connections",
  },
  {
    name: "Deakin University",
    location: "Melbourne, Geelong",
    image: "/placeholder.svg?height=200&width=300",
    rating: 4.4,
    courses: ["Health", "Education", "Business", "Engineering"],
    fees: "$32,000/year",
    intake: "Mar, Jul, Nov",
    scholarships: "International student scholarships",
    description: "Innovative teaching methods and flexible study options",
  },
]

const tourPackages = [
  {
    title: "Melbourne University Tour",
    duration: "Full Day",
    price: "$150",
    includes: ["5 University visits", "Campus tours", "Admission guidance", "Lunch included"],
    universities: ["Monash", "Melbourne Uni", "RMIT", "Deakin", "Swinburne"],
  },
  {
    title: "Sydney Education Explorer",
    duration: "Full Day",
    price: "$180",
    includes: ["4 University visits", "City tour", "Course counseling", "Transport included"],
    universities: ["University of Sydney", "UNSW", "UTS", "Macquarie"],
  },
  {
    title: "Brisbane College Circuit",
    duration: "Half Day",
    price: "$120",
    includes: ["3 University visits", "Course information", "Application help", "Refreshments"],
    universities: ["QUT", "University of Queensland", "Griffith"],
  },
]

export default function CollegeToursPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                🎓 Explore Your Future
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                College Tours & <span className="text-primary-600">Course Information</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Guided tours of Australia's top universities with detailed course information, admission requirements,
                and scholarship opportunities. Make informed decisions about your education.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">50+ Universities</h3>
                <p className="text-gray-600">Comprehensive coverage of top Australian institutions</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert Guides</h3>
                <p className="text-gray-600">Experienced education counselors and alumni</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Admission Support</h3>
                <p className="text-gray-600">Complete guidance from application to enrollment</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Tour Packages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Popular <span className="text-primary-600">Tour Packages</span>
              </h2>
              <p className="text-xl text-gray-600">
                Comprehensive university tours designed for international students
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tourPackages.map((tour, index) => (
              <AnimatedSection key={tour.title} animation="scale-in" delay={index * 200}>
                <Card className="h-full shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl">{tour.title}</CardTitle>
                      <Badge className="bg-green-500">{tour.price}</Badge>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{tour.duration}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Includes:</h4>
                        <ul className="space-y-1">
                          {tour.includes.map((item, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-center">
                              <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Universities:</h4>
                        <div className="flex flex-wrap gap-1">
                          {tour.universities.map((uni, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {uni}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        Book Tour
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* University Listings */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Featured <span className="text-primary-600">Universities</span>
              </h2>
              <p className="text-xl text-gray-600">
                Detailed information about Australia's top educational institutions
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {colleges.map((college, index) => (
              <AnimatedSection key={college.name} animation="scale-in" delay={index * 100}>
                <Card className="h-full shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative">
                    <img
                      src={college.image || "/placeholder.svg"}
                      alt={college.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm font-semibold">{college.rating}</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{college.name}</CardTitle>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{college.location}</span>
                    </div>
                    <p className="text-sm text-gray-600">{college.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {/* Enhanced College Cards with Detailed Information */}
                      <div className="space-y-4 mb-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Annual Fees:</span>
                            <div className="text-primary-600 font-semibold">{college.fees}</div>
                          </div>
                          <div>
                            <span className="font-medium">Intakes:</span>
                            <div className="text-green-600">{college.intake}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Scholarships:</span>
                            <div className="text-blue-600">{college.scholarships}</div>
                          </div>
                          <div>
                            <span className="font-medium">CRICOS:</span>
                            <div className="text-gray-600">00123M</div>
                          </div>
                        </div>

                        <div>
                          <span className="font-medium text-sm">Entry Requirements:</span>
                          <div className="text-xs text-gray-600 mt-1">
                            • IELTS 6.5 overall • Bachelor's degree • Work experience (for some courses)
                          </div>
                        </div>

                        <div>
                          <span className="font-medium text-sm">Campus Facilities:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            <Badge variant="outline" className="text-xs">
                              Library
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              Gym
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              Cafeteria
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              Student Support
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div>
                        <span className="text-sm font-medium">Popular Courses:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {college.courses.map((course, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex space-x-2 pt-2">
                        <Button className="flex-1" size="sm">
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <Calendar className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Book Your <span className="text-primary-600">University Tour</span>
              </h2>
              <p className="text-xl text-gray-600">
                Personalized tours tailored to your course interests and career goals
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">University Tour Booking</CardTitle>
                <CardDescription>
                  Fill out your preferences and we'll create a customized tour itinerary for you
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
                  <div>
                    <label className="text-sm font-medium mb-2 block">Course Interest</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select field of study" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="business">Business & Management</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="it">Information Technology</SelectItem>
                        <SelectItem value="health">Health Sciences</SelectItem>
                        <SelectItem value="arts">Arts & Humanities</SelectItem>
                        <SelectItem value="science">Science</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Study Level</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                        <SelectItem value="master">Master's Degree</SelectItem>
                        <SelectItem value="phd">PhD</SelectItem>
                        <SelectItem value="diploma">Diploma/Certificate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Preferred Tour Date</label>
                    <Input type="date" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Budget Range (Annual Fees)</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="25000-35000">$25,000 - $35,000</SelectItem>
                      <SelectItem value="35000-45000">$35,000 - $45,000</SelectItem>
                      <SelectItem value="45000-55000">$45,000 - $55,000</SelectItem>
                      <SelectItem value="55000+">$55,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  Book University Tour
                </Button>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* Tour Booking Calendar */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Available <span className="text-primary-600">Tour Dates</span>
              </h2>
              <p className="text-xl text-gray-600">Choose from our scheduled group tours or book a private tour</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection animation="scale-in" delay={200}>
              <Card>
                <CardHeader>
                  <CardTitle>Melbourne University Tour</CardTitle>
                  <CardDescription>Group tour - Max 15 people</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Next Available:</span>
                      <span className="font-semibold">Jan 15, 2024</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time:</span>
                      <span>9:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price:</span>
                      <span className="text-primary-600 font-bold">$150</span>
                    </div>
                    <Button className="w-full">Book This Tour</Button>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={400}>
              <Card>
                <CardHeader>
                  <CardTitle>Sydney Education Explorer</CardTitle>
                  <CardDescription>Group tour - Max 12 people</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Next Available:</span>
                      <span className="font-semibold">Jan 18, 2024</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time:</span>
                      <span>8:30 AM - 5:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price:</span>
                      <span className="text-primary-600 font-bold">$180</span>
                    </div>
                    <Button className="w-full">Book This Tour</Button>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={600}>
              <Card className="border-primary-200 bg-primary-50">
                <CardHeader>
                  <CardTitle>Private Custom Tour</CardTitle>
                  <CardDescription>Personalized tour for you</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Availability:</span>
                      <span className="font-semibold">Any day</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span>Flexible</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price:</span>
                      <span className="text-primary-600 font-bold">From $300</span>
                    </div>
                    <Button className="w-full">Request Quote</Button>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Explore Your Educational Future?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join hundreds of students who found their perfect university through our guided tours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Free Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary-600"
              >
                <GraduationCap className="w-5 h-5 mr-2" />
                Download University Guide
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
