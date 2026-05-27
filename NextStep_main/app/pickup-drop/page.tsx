"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Car, Plane, Clock, Shield, Star, MapPin, Phone } from "lucide-react"

const airports = [
  { code: "MEL", name: "Melbourne Airport (Tullamarine)", city: "Melbourne" },
  { code: "SYD", name: "Sydney Kingsford Smith Airport", city: "Sydney" },
  { code: "BNE", name: "Brisbane Airport", city: "Brisbane" },
  { code: "PER", name: "Perth Airport", city: "Perth" },
  { code: "ADL", name: "Adelaide Airport", city: "Adelaide" },
]

const testimonials = [
  {
    name: "Suman Thapa",
    text: "The driver was waiting with my name board when I landed. Such a relief after a 15-hour flight!",
    rating: 5,
    route: "Melbourne Airport → Clayton",
  },
  {
    name: "Priya Sharma",
    text: "Safe, comfortable ride and the driver helped me with my luggage. Highly recommend!",
    rating: 5,
    route: "Sydney Airport → Parramatta",
  },
  {
    name: "Raj Patel",
    text: "Affordable pricing and professional service. Made my arrival stress-free.",
    rating: 5,
    route: "Brisbane Airport → South Bank",
  },
]

export default function PickupDropPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                ✈️ Safe & Reliable Transport
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Airport Pickup & <span className="text-primary-600">Drop Service</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Start your Australian journey with peace of mind. Professional, safe, and affordable airport transfers
                for international students.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Booking Form */}
            <AnimatedSection animation="slide-in-left">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <Car className="w-6 h-6 mr-2 text-primary-600" />
                    Book Your Airport Transfer
                  </CardTitle>
                  <CardDescription>
                    Fill in your flight details and we'll be there to welcome you to Australia.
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

                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone Number</label>
                    <Input placeholder="+61 or international number" />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Arrival Airport</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select arrival airport" />
                      </SelectTrigger>
                      <SelectContent>
                        {airports.map((airport) => (
                          <SelectItem key={airport.code} value={airport.code}>
                            {airport.name} ({airport.code})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Arrival Date</label>
                      <Input type="date" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Arrival Time</label>
                      <Input type="time" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Airline</label>
                    <Input placeholder="e.g., Qatar Airways, Emirates, Singapore Airlines" />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Flight Number</label>
                    <Input placeholder="e.g., QR123, EK456, SQ789" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Departure City</label>
                      <Input placeholder="e.g., Kathmandu, Delhi, Dhaka" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Transit City (if any)</label>
                      <Input placeholder="e.g., Doha, Dubai, Singapore" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Destination Address</label>
                    <Input placeholder="Where should we drop you off?" />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Number of Passengers</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select passengers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Passenger</SelectItem>
                        <SelectItem value="2">2 Passengers</SelectItem>
                        <SelectItem value="3">3 Passengers</SelectItem>
                        <SelectItem value="4">4+ Passengers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Luggage</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select luggage amount" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light (1-2 bags)</SelectItem>
                        <SelectItem value="medium">Medium (3-4 bags)</SelectItem>
                        <SelectItem value="heavy">Heavy (5+ bags)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                    <Plane className="w-4 h-4 mr-2" />
                    Book Airport Pickup - Get Quote
                  </Button>

                  <p className="text-sm text-gray-600 text-center">
                    We'll send you a quote within 2 hours with exact pricing and driver details.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Service Features */}
            <AnimatedSection animation="slide-in-right">
              <div className="space-y-6">
                <Card className="border-primary-200 bg-primary-50 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                        <Shield className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Safe & Reliable</h3>
                        <p className="text-gray-600">Licensed drivers, insured vehicles, 24/7 tracking</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-secondary-200 bg-secondary-50 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Flight Tracking</h3>
                        <p className="text-gray-600">We monitor your flight for delays and arrivals</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-accent-orange/30 bg-orange-50 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-accent-orange rounded-full flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Door-to-Door</h3>
                        <p className="text-gray-600">From airport terminal to your accommodation</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-accent-purple/30 bg-purple-50">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-accent-purple rounded-full flex items-center justify-center">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">24/7 Support</h3>
                        <p className="text-gray-600">Emergency contact available anytime</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Transparent <span className="text-primary-600">Pricing</span>
              </h2>
              <p className="text-xl text-gray-600">No hidden fees, no surprises. Just honest, affordable rates.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection animation="scale-in" delay={200}>
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-2xl">Melbourne</CardTitle>
                  <CardDescription>Melbourne Airport (MEL)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary-600 mb-4">From $45</div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• To CBD: $45-55</li>
                    <li>• To Clayton/Monash: $50-60</li>
                    <li>• To Footscray: $40-50</li>
                    <li>• To Box Hill: $55-65</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={400}>
              <Card className="text-center border-primary-200 bg-primary-50">
                <CardHeader>
                  <CardTitle className="text-2xl">Sydney</CardTitle>
                  <CardDescription>Sydney Airport (SYD)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary-600 mb-4">From $50</div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• To CBD: $50-60</li>
                    <li>• To Parramatta: $55-65</li>
                    <li>• To Strathfield: $45-55</li>
                    <li>• To Macquarie Park: $60-70</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={600}>
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-2xl">Brisbane</CardTitle>
                  <CardDescription>Brisbane Airport (BNE)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary-600 mb-4">From $40</div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• To CBD: $40-50</li>
                    <li>• To South Bank: $45-55</li>
                    <li>• To Toowong: $50-60</li>
                    <li>• To Nathan: $35-45</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>

          <AnimatedSection animation="fade-in" delay={800}>
            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-4">
                Prices may vary based on exact location, time of day, and luggage amount.
              </p>
              <Button size="lg" className="bg-gradient-to-r from-primary-500 to-secondary-500">
                Get Exact Quote
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What Students Say About Our <span className="text-primary-600">Service</span>
              </h2>
              <p className="text-xl text-gray-600">
                Real experiences from students who used our airport pickup service.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} animation="scale-in" delay={index * 200}>
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
                    <div className="border-t pt-4">
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.route}</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Testimonials with Service Focus */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Students Choose Our <span className="text-primary-600">Pickup Service</span>
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection animation="slide-in-left">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img
                      src="/placeholder.svg?height=60&width=60"
                      alt="Student"
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <h4 className="font-semibold">Amit Sharma</h4>
                      <p className="text-sm text-gray-600">Nepal → Melbourne</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic mb-4">
                    "Landing at 2 AM with 4 heavy bags was scary, but the driver was waiting with my name board. He even
                    helped me get a local SIM card on the way to my accommodation!"
                  </p>
                  <div className="flex justify-between items-center">
                    <Badge className="bg-green-500">Highly Recommended</Badge>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img
                      src="/placeholder.svg?height=60&width=60"
                      alt="Student"
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <h4 className="font-semibold">Priya Patel</h4>
                      <p className="text-sm text-gray-600">India → Sydney</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic mb-4">
                    "My flight was delayed by 3 hours, but they tracked it and the driver was still there when I
                    arrived. Such professional service and very affordable compared to taxis!"
                  </p>
                  <div className="flex justify-between items-center">
                    <Badge className="bg-green-500">5 Star Service</Badge>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How It <span className="text-primary-600">Works</span>
              </h2>
              <p className="text-xl text-gray-600">Simple, straightforward process to book your airport transfer.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <AnimatedSection animation="scale-in" delay={200}>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-semibold mb-2">Book Online</h3>
                <p className="text-gray-600">Fill out the form with your flight details and destination</p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={400}>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-semibold mb-2">Get Quote</h3>
                <p className="text-gray-600">Receive exact pricing and driver details within 2 hours</p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={600}>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-semibold mb-2">Confirm Booking</h3>
                <p className="text-gray-600">Pay securely online and receive confirmation details</p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={800}>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-purple rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                  4
                </div>
                <h3 className="text-lg font-semibold mb-2">Meet & Greet</h3>
                <p className="text-gray-600">Driver meets you at arrivals with your name board</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Emergency Contact Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-in">
            <h2 className="text-3xl font-bold mb-4">Need Immediate Pickup?</h2>
            <p className="text-xl mb-8 opacity-90">Last-minute arrival or emergency? We're here to help 24/7.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                <Phone className="w-5 h-5 mr-2" />
                Emergency Hotline: +61 XXX XXX XXX
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary-600"
              >
                <Car className="w-5 h-5 mr-2" />
                WhatsApp for Instant Booking
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
