"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Home, MapPin, Users, Star, Heart, Shield, Phone } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"

const accommodations = [
  {
    id: 1,
    title: "Modern Student Apartment - Clayton",
    price: "$280/week",
    location: "Clayton, VIC",
    distance: "5 min walk to Monash University",
    image: "/placeholder.svg?height=200&width=300",
    features: ["Private Room", "Shared Kitchen", "WiFi Included", "Near Transport"],
    rating: 4.8,
    available: "Available Now",
  },
  {
    id: 2,
    title: "Shared House - Box Hill",
    price: "$220/week",
    location: "Box Hill, VIC",
    distance: "10 min to Box Hill Institute",
    image: "/placeholder.svg?height=200&width=300",
    features: ["Furnished Room", "Parking Available", "Garden", "Multicultural"],
    rating: 4.6,
    available: "Available from Jan 15",
  },
  {
    id: 3,
    title: "Studio Apartment - CBD",
    price: "$350/week",
    location: "Melbourne CBD, VIC",
    distance: "Walking distance to RMIT",
    image: "/placeholder.svg?height=200&width=300",
    features: ["Private Bathroom", "Kitchen", "Gym Access", "City Views"],
    rating: 4.9,
    available: "Available Now",
  },
  {
    id: 4,
    title: "Student Lodge - Parramatta",
    price: "$260/week",
    location: "Parramatta, NSW",
    distance: "Near Western Sydney University",
    image: "/placeholder.svg?height=200&width=300",
    features: ["Study Room", "Common Area", "Laundry", "Security"],
    rating: 4.7,
    available: "Available from Feb 1",
  },
  {
    id: 5,
    title: "Homestay - Strathfield",
    price: "$300/week",
    location: "Strathfield, NSW",
    distance: "15 min to Sydney CBD",
    image: "/placeholder.svg?height=200&width=300",
    features: ["Meals Included", "Family Environment", "English Practice", "Support"],
    rating: 4.8,
    available: "Available Now",
  },
  {
    id: 6,
    title: "Shared Apartment - South Bank",
    price: "$240/week",
    location: "South Bank, QLD",
    distance: "Close to QUT and Griffith",
    image: "/placeholder.svg?height=200&width=300",
    features: ["River Views", "Pool", "Balcony", "Transport Hub"],
    rating: 4.5,
    available: "Available from Jan 20",
  },
]

const features = [
  {
    icon: Shield,
    title: "Verified Properties",
    description: "All accommodations are personally inspected and verified by our team",
  },
  {
    icon: Users,
    title: "Roommate Matching",
    description: "Find compatible roommates from your country or course",
  },
  {
    icon: Heart,
    title: "Support Network",
    description: "24/7 support for any accommodation-related issues",
  },
  {
    icon: MapPin,
    title: "Prime Locations",
    description: "Close to universities, transport, and essential services",
  },
]

export default function AccommodationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                🏠 Find Your Perfect Home
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Student <span className="text-primary-600">Accommodation</span> in Australia
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Safe, affordable, and convenient housing options near major universities. From shared apartments to
                homestays - find your perfect home away from home.
              </p>
            </div>
          </AnimatedSection>

          {/* Search Form */}
          <AnimatedSection animation="scale-in" delay={300}>
            <Card className="max-w-4xl mx-auto shadow-xl">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="City" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="melbourne">Melbourne</SelectItem>
                      <SelectItem value="sydney">Sydney</SelectItem>
                      <SelectItem value="brisbane">Brisbane</SelectItem>
                      <SelectItem value="perth">Perth</SelectItem>
                      <SelectItem value="adelaide">Adelaide</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Property Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="house">Shared House</SelectItem>
                      <SelectItem value="studio">Studio</SelectItem>
                      <SelectItem value="homestay">Homestay</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="200-250">$200-250/week</SelectItem>
                      <SelectItem value="250-300">$250-300/week</SelectItem>
                      <SelectItem value="300-350">$300-350/week</SelectItem>
                      <SelectItem value="350+">$350+/week</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                    <Home className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Choose Our <span className="text-primary-600">Accommodation Service</span>?
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} animation="scale-in" delay={index * 100}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Accommodation Listings */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Available <span className="text-primary-600">Properties</span>
              </h2>
              <p className="text-xl text-gray-600">Handpicked accommodations perfect for international students</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {accommodations.map((accommodation, index) => (
              <AnimatedSection key={accommodation.id} animation="scale-in" delay={index * 100}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative">
                    <img
                      src={accommodation.image || "/placeholder.svg"}
                      alt={accommodation.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-3 right-3 bg-green-500">{accommodation.available}</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{accommodation.title}</CardTitle>
                      <div className="text-right">
                        <div className="text-xl font-bold text-primary-600">{accommodation.price}</div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="text-sm">{accommodation.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{accommodation.location}</span>
                    </div>
                    <p className="text-sm text-green-600">{accommodation.distance}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                      <div>📍 {accommodation.location}</div>
                      <div>🚇 {accommodation.distance}</div>
                      <div>💰 Bond: 2 weeks</div>
                      <div>📅 Min stay: 4 weeks</div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {accommodation.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <Button className="flex-1" size="sm">
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Roommate Matching Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-in-left">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Find Your Perfect <span className="text-primary-600">Roommate</span>
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Our roommate matching service connects you with compatible students based on lifestyle, study habits,
                  and cultural preferences.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-white" />
                    </div>
                    <span>Match based on course and university</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center">
                      <Heart className="w-4 h-4 text-white" />
                    </div>
                    <span>Cultural and lifestyle compatibility</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent-orange rounded-full flex items-center justify-center">
                      <Shield className="w-4 h-4 text-white" />
                    </div>
                    <span>Background verified students only</span>
                  </div>
                </div>
                <Button className="mt-8 bg-gradient-to-r from-primary-500 to-secondary-500">
                  <Users className="w-4 h-4 mr-2" />
                  Find Roommates
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle>Roommate Matching Form</CardTitle>
                  <CardDescription>Tell us about yourself to find compatible roommates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="First Name" />
                    <Input placeholder="Last Name" />
                  </div>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="University" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monash">Monash University</SelectItem>
                      <SelectItem value="melbourne">University of Melbourne</SelectItem>
                      <SelectItem value="rmit">RMIT University</SelectItem>
                      <SelectItem value="deakin">Deakin University</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Course Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bachelor">Bachelor's</SelectItem>
                      <SelectItem value="master">Master's</SelectItem>
                      <SelectItem value="phd">PhD</SelectItem>
                      <SelectItem value="diploma">Diploma</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Lifestyle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quiet">Quiet & Studious</SelectItem>
                      <SelectItem value="social">Social & Outgoing</SelectItem>
                      <SelectItem value="balanced">Balanced</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="w-full">Submit Roommate Profile</Button>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Room Request Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Request a <span className="text-primary-600">Room</span>
              </h2>
              <p className="text-xl text-gray-600">Can't find what you're looking for? Let us know your requirements</p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle>Room Request Form</CardTitle>
                <CardDescription>Tell us your requirements and we'll find the perfect room for you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                </div>
                <Input type="email" placeholder="Email Address" />
                <Input placeholder="Phone Number" />

                <div className="grid grid-cols-2 gap-4">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Preferred City" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="melbourne">Melbourne</SelectItem>
                      <SelectItem value="sydney">Sydney</SelectItem>
                      <SelectItem value="brisbane">Brisbane</SelectItem>
                      <SelectItem value="perth">Perth</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Budget Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="200-250">$200-250/week</SelectItem>
                      <SelectItem value="250-300">$250-300/week</SelectItem>
                      <SelectItem value="300-350">$300-350/week</SelectItem>
                      <SelectItem value="350+">$350+/week</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input type="date" placeholder="Move-in Date" />
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Room Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="private">Private Room</SelectItem>
                      <SelectItem value="shared">Shared Room</SelectItem>
                      <SelectItem value="studio">Studio</SelectItem>
                      <SelectItem value="apartment">Whole Apartment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Textarea placeholder="Special requirements or preferences..." rows={3} />

                <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500">
                  <Home className="w-4 h-4 mr-2" />
                  Submit Room Request
                </Button>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-in">
            <h2 className="text-3xl font-bold mb-4">Need Help Finding Accommodation?</h2>
            <p className="text-xl mb-8 opacity-90">
              Our accommodation specialists are here to help you find the perfect place to call home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                <Phone className="w-5 h-5 mr-2" />
                Call Our Housing Team
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary-600"
              >
                <Home className="w-5 h-5 mr-2" />
                Schedule Property Visit
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
