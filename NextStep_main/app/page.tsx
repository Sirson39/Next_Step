"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import {
  MessageCircle,
  Car,
  Home,
  GraduationCap,
  Briefcase,
  BookOpen,
  Route,
  Users,
  Star,
  Phone,
  MapPin,
  Heart,
  Globe,
  Award,
} from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: MessageCircle,
    title: "Talk to Us",
    description: "Free consultation and guidance for new migrants",
    href: "/talk-to-us",
    color: "bg-blue-500",
  },
  {
    icon: Car,
    title: "Pickup & Drop",
    description: "Airport pickup and safe transportation services",
    href: "/pickup-drop",
    color: "bg-green-500",
  },
  {
    icon: Home,
    title: "Accommodation",
    description: "Find perfect rooms and roommate matching",
    href: "/accommodation",
    color: "bg-purple-500",
  },
  {
    icon: GraduationCap,
    title: "College Tours",
    description: "Guided tours and course information",
    href: "/college-tours",
    color: "bg-orange-500",
  },
  {
    icon: Briefcase,
    title: "Job Help",
    description: "Resume support and job placement assistance",
    href: "/job-help",
    color: "bg-red-500",
  },
  {
    icon: BookOpen,
    title: "Short Courses",
    description: "Aged care and high-demand course enrollment",
    href: "/short-courses",
    color: "bg-teal-500",
  },
  {
    icon: Route,
    title: "PR Pathway",
    description: "Course change help for permanent residency",
    href: "/pr-pathway",
    color: "bg-indigo-500",
  },
  {
    icon: Users,
    title: "Referral Program",
    description: "Earn rewards by referring friends",
    href: "/referral",
    color: "bg-pink-500",
  },
]

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Nepal → Melbourne",
    text: "NextStep made my transition to Australia so smooth. From airport pickup to finding accommodation, they helped with everything!",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    name: "Rajesh Patel",
    location: "India → Sydney",
    text: "The job help service was incredible. They helped me with my resume and I got a job within 2 weeks of arriving!",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    name: "Anita Gurung",
    location: "Nepal → Brisbane",
    text: "College tour service helped me choose the right course. Now I'm on track for PR through their pathway guidance.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60",
  },
]

const stats = [
  { number: "2000+", label: "Students Helped" },
  { number: "95%", label: "Success Rate" },
  { number: "50+", label: "Partner Colleges" },
  { number: "24/7", label: "Support Available" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-in">
            <Badge className="mb-6 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
              🇦🇺 Welcome to Australia
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Your{" "}
              <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                NextStep
              </span>{" "}
              in Australia
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Comprehensive support for international students and migrants from Nepal and South Asia. From arrival to
              permanent residency - we're with you every step of the way.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-lg px-8 py-6"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Talk to Us - Free Consultation
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                <Phone className="w-5 h-5 mr-2" />
                Book Airport Pickup
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-in" delay={600}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary-600">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Complete Support for Your <span className="text-primary-600">Australian Journey</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From the moment you land to achieving permanent residency, we provide comprehensive services tailored
                for international students and migrants.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} animation="scale-in" delay={index * 100}>
                <Link href={service.href}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group">
                    <CardHeader className="text-center">
                      <div
                        className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <service.icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-lg group-hover:text-primary-600 transition-colors">
                        {service.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-center">{service.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Choose <span className="text-primary-600">NextStep</span>?
              </h2>
              <p className="text-xl text-gray-600">
                We understand the challenges of moving to a new country because we've been there too.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection animation="slide-in-left" delay={200}>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Personal Touch</h3>
                <p className="text-gray-600">
                  We treat every student like family. Our team understands the cultural nuances and challenges faced by
                  South Asian students.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={400}>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Local Expertise</h3>
                <p className="text-gray-600">
                  Deep knowledge of Australian education system, job market, and immigration pathways to guide you
                  effectively.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right" delay={600}>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Proven Success</h3>
                <p className="text-gray-600">
                  95% success rate in helping students achieve their goals, from course completion to permanent
                  residency.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Success Stories from Our <span className="text-primary-600">Community</span>
              </h2>
              <p className="text-xl text-gray-600">
                Real experiences from students who trusted NextStep with their Australian journey.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} animation="scale-in" delay={index * 200}>
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">{testimonial.location}</p>
                      </div>
                    </div>
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 italic">"{testimonial.text}"</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Start Your Australian Journey?</h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of successful students who chose NextStep for their Australian adventure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                <MessageCircle className="w-5 h-5 mr-2" />
                Get Free Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary-600"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +61 XXX XXX XXX
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Contact Section */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <AnimatedSection animation="slide-in-left">
              <div className="flex items-center justify-center space-x-3">
                <Phone className="w-6 h-6 text-primary-400" />
                <div>
                  <p className="font-semibold">Call Us</p>
                  <p className="text-gray-400">+61 XXX XXX XXX</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={200}>
              <div className="flex items-center justify-center space-x-3">
                <MessageCircle className="w-6 h-6 text-secondary-400" />
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p className="text-gray-400">24/7 Support</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right" delay={400}>
              <div className="flex items-center justify-center space-x-3">
                <MapPin className="w-6 h-6 text-accent-orange" />
                <div>
                  <p className="font-semibold">Visit Us</p>
                  <p className="text-gray-400">Melbourne, Australia</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  )
}
