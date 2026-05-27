"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AnimatedSection } from "@/components/ui/animated-section"
import { MessageCircle, Phone, Mail, Clock, CheckCircle, Users, Globe, Heart } from "lucide-react"

const faqs = [
  {
    question: "How much does the consultation cost?",
    answer:
      "Our initial consultation is completely free! We believe in helping students make informed decisions before they invest in our services.",
  },
  {
    question: "What documents do I need for the consultation?",
    answer:
      "Bring your passport, academic transcripts, IELTS/PTE scores, and any visa documents you have. Don't worry if you don't have everything - we can still help!",
  },
  {
    question: "Can you help with visa applications?",
    answer:
      "While we provide guidance and connect you with registered migration agents, we focus on settlement services, accommodation, and educational pathways.",
  },
  {
    question: "Do you only help students from Nepal?",
    answer:
      "We welcome students from all South Asian countries including Nepal, India, Bangladesh, Sri Lanka, and Pakistan.",
  },
]

export default function TalkToUsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Let's Talk About Your <span className="text-primary-600">Australian Dreams</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Free consultation with our experienced team. We understand your journey because we've walked the same
                path.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact Form */}
            <AnimatedSection animation="slide-in-left">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Book Your Free Consultation</CardTitle>
                  <CardDescription>Fill out the form below and we'll get back to you within 24 hours.</CardDescription>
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
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <Input type="email" placeholder="your.email@example.com" />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone Number</label>
                    <Input placeholder="+977 or +61 XXXXXXXXX" />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Current Country</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your current country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nepal">Nepal</SelectItem>
                        <SelectItem value="india">India</SelectItem>
                        <SelectItem value="bangladesh">Bangladesh</SelectItem>
                        <SelectItem value="sri-lanka">Sri Lanka</SelectItem>
                        <SelectItem value="pakistan">Pakistan</SelectItem>
                        <SelectItem value="australia">Australia</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">What do you need help with?</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your main concern" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="arrival">Arrival and Airport Pickup</SelectItem>
                        <SelectItem value="accommodation">Finding Accommodation</SelectItem>
                        <SelectItem value="college">College Selection and Tours</SelectItem>
                        <SelectItem value="job">Job Search and Resume Help</SelectItem>
                        <SelectItem value="courses">Short Courses (Aged Care, etc.)</SelectItem>
                        <SelectItem value="pr">PR Pathway Guidance</SelectItem>
                        <SelectItem value="general">General Guidance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Tell us more about your situation</label>
                    <Textarea
                      placeholder="Share your current situation, goals, and any specific questions you have..."
                      rows={4}
                    />
                  </div>

                  <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Book Free Consultation
                  </Button>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Contact Info & Benefits */}
            <AnimatedSection animation="slide-in-right">
              <div className="space-y-8">
                {/* Contact Methods */}
                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Phone className="w-5 h-5 mr-2 text-primary-600" />
                      Immediate Support
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">Call Us Now</p>
                        <p className="text-gray-600">+61 XXX XXX XXX</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MessageCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">WhatsApp</p>
                        <p className="text-gray-600">24/7 Support Available</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-gray-600">info@nextstep.com.au</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Why Choose Our Consultation */}
                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle>Why Our Consultation?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">100% Free</p>
                        <p className="text-sm text-gray-600">No hidden costs or obligations</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Heart className="w-5 h-5 text-red-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Personal Experience</p>
                        <p className="text-sm text-gray-600">Our team has been in your shoes</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Globe className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Local Expertise</p>
                        <p className="text-sm text-gray-600">Deep knowledge of Australian systems</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Users className="w-5 h-5 text-purple-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Community Support</p>
                        <p className="text-sm text-gray-600">Connect with other students</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Response Time */}
                <Card className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-sm">
                  <CardContent className="p-6 text-center">
                    <Clock className="w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Quick Response Guarantee</h3>
                    <p>We respond to all inquiries within 24 hours, often much sooner!</p>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-gray-600">Quick answers to common questions about our consultation service.</p>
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

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-in">
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Don't hesitate to reach out. We're here to help make your Australian journey successful.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary-500 hover:bg-primary-600">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
