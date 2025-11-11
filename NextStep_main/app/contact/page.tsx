"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react"

const contactMethods = [
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak directly with our team",
    details: ["+61 XXX XXX XXX", "Available 9 AM - 6 PM AEST"],
    color: "bg-green-500",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "24/7 instant messaging support",
    details: ["+61 XXX XXX XXX", "Quick responses guaranteed"],
    color: "bg-green-600",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "Detailed inquiries and documentation",
    details: ["info@nextstep.com.au", "Response within 24 hours"],
    color: "bg-blue-500",
  },
  {
    icon: MapPin,
    title: "Office Visit",
    description: "Meet us in person",
    details: ["Melbourne CBD", "By appointment only"],
    color: "bg-purple-500",
  },
]

const offices = [
  {
    city: "Melbourne",
    address: "Level 10, 123 Collins Street, Melbourne VIC 3000",
    phone: "+61 3 XXXX XXXX",
    email: "melbourne@nextstep.com.au",
    hours: "Mon-Fri: 9 AM - 6 PM",
  },
  {
    city: "Sydney",
    address: "Suite 15, 456 George Street, Sydney NSW 2000",
    phone: "+61 2 XXXX XXXX",
    email: "sydney@nextstep.com.au",
    hours: "Mon-Fri: 9 AM - 6 PM",
  },
  {
    city: "Brisbane",
    address: "Level 8, 789 Queen Street, Brisbane QLD 4000",
    phone: "+61 7 XXXX XXXX",
    email: "brisbane@nextstep.com.au",
    hours: "Mon-Fri: 9 AM - 6 PM",
  },
]

const faqs = [
  {
    question: "How quickly can you help me with airport pickup?",
    answer:
      "We can arrange airport pickup with as little as 24 hours notice, though we recommend booking 48-72 hours in advance for the best rates and availability.",
  },
  {
    question: "Do you charge for consultation services?",
    answer:
      "Our initial consultation is completely free. We only charge for specific services like accommodation placement, course enrollment assistance, or job placement support.",
  },
  {
    question: "Can you help if I'm already in Australia?",
    answer:
      "Many of our services are designed for students already in Australia, including job help, course changes, accommodation assistance, and PR pathway guidance.",
  },
  {
    question: "What makes NextStep different from other agencies?",
    answer:
      "We focus specifically on the South Asian community and understand the unique challenges you face. Our team has personal experience with the migration journey and provides ongoing support, not just one-time services.",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Get in <span className="text-primary-600">Touch</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're here to help you every step of the way. Reach out to us through any of the channels below and
                we'll get back to you as soon as possible.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactMethods.map((method, index) => (
                <Card key={method.title} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div
                      className={`w-16 h-16 ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                    >
                      <method.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{method.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{method.description}</p>
                    <div className="space-y-1">
                      {method.details.map((detail, idx) => (
                        <div key={idx} className="text-sm font-medium text-primary-600">
                          {detail}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <AnimatedSection animation="slide-in-left">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Send us a Message</CardTitle>
                  <CardDescription>Fill out the form below and we'll get back to you within 24 hours</CardDescription>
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

                  <div>
                    <label className="text-sm font-medium mb-2 block">Subject</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="pickup">Airport Pickup</SelectItem>
                        <SelectItem value="accommodation">Accommodation</SelectItem>
                        <SelectItem value="college">College Tours</SelectItem>
                        <SelectItem value="job">Job Help</SelectItem>
                        <SelectItem value="courses">Short Courses</SelectItem>
                        <SelectItem value="pr">PR Pathway</SelectItem>
                        <SelectItem value="referral">Referral Program</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Current Location</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Where are you currently?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nepal">Nepal</SelectItem>
                        <SelectItem value="india">India</SelectItem>
                        <SelectItem value="bangladesh">Bangladesh</SelectItem>
                        <SelectItem value="sri-lanka">Sri Lanka</SelectItem>
                        <SelectItem value="pakistan">Pakistan</SelectItem>
                        <SelectItem value="australia">Already in Australia</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Message</label>
                    <Textarea placeholder="Tell us how we can help you..." rows={5} />
                  </div>

                  <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Office Information */}
            <AnimatedSection animation="slide-in-right">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Our Offices</h2>
                  <div className="space-y-6">
                    {offices.map((office, index) => (
                      <Card key={office.city}>
                        <CardContent className="p-6">
                          <h3 className="text-xl font-semibold mb-3 text-primary-600">{office.city}</h3>
                          <div className="space-y-2 text-gray-600">
                            <div className="flex items-start space-x-2">
                              <MapPin className="w-4 h-4 mt-1 text-gray-400" />
                              <span className="text-sm">{office.address}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Phone className="w-4 h-4 text-gray-400" />
                              <span className="text-sm">{office.phone}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Mail className="w-4 h-4 text-gray-400" />
                              <span className="text-sm">{office.email}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4 text-gray-400" />
                              <span className="text-sm">{office.hours}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Quick Stats */}
                <Card className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Why Students Choose Us</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">24/7</div>
                        <div className="text-sm opacity-90">Support Available</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">2000+</div>
                        <div className="text-sm opacity-90">Students Helped</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">95%</div>
                        <div className="text-sm opacity-90">Satisfaction Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">5★</div>
                        <div className="text-sm opacity-90">Average Rating</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Frequently Asked <span className="text-primary-600">Questions</span>
              </h2>
              <p className="text-xl text-gray-600">Quick answers to common questions</p>
            </div>
          </AnimatedSection>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <AnimatedSection key={index} animation="scale-in" delay={index * 100}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-in">
            <h2 className="text-3xl font-bold mb-4">Need Immediate Help?</h2>
            <p className="text-xl mb-8 opacity-90">
              For urgent matters like airport pickup or emergency accommodation, contact us immediately.
            </p>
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
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp: +61 XXX XXX XXX
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
