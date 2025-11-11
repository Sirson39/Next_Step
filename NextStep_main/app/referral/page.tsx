"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Users, Gift, DollarSign, Star, Share2, Trophy, Heart, CheckCircle } from "lucide-react"

const rewards = [
  {
    referrals: "1 Referral",
    reward: "$100 Cash",
    description: "For each successful enrollment",
    icon: DollarSign,
    color: "bg-green-500",
  },
  {
    referrals: "5 Referrals",
    reward: "$600 Bonus",
    description: "Extra $100 bonus for 5th referral",
    icon: Gift,
    color: "bg-blue-500",
  },
  {
    referrals: "10 Referrals",
    reward: "$1,500 Total",
    description: "Extra $400 bonus for 10th referral",
    icon: Trophy,
    color: "bg-purple-500",
  },
  {
    referrals: "20 Referrals",
    reward: "$3,500 Total",
    description: "Extra $500 bonus + VIP status",
    icon: Star,
    color: "bg-orange-500",
  },
]

const benefits = [
  {
    title: "Help Your Friends",
    description: "Share valuable resources and support with friends and family back home",
    icon: Heart,
  },
  {
    title: "Earn Extra Income",
    description: "Generate substantial income while studying or working in Australia",
    icon: DollarSign,
  },
  {
    title: "Build Your Network",
    description: "Expand your professional and social network in Australia",
    icon: Users,
  },
  {
    title: "VIP Treatment",
    description: "Get priority support and exclusive benefits as a top referrer",
    icon: Star,
  },
]

const steps = [
  {
    step: "1",
    title: "Sign Up",
    description: "Register for our referral program and get your unique referral code",
  },
  {
    step: "2",
    title: "Share",
    description: "Share your code with friends, family, and social networks",
  },
  {
    step: "3",
    title: "Track",
    description: "Monitor your referrals and earnings through your dashboard",
  },
  {
    step: "4",
    title: "Earn",
    description: "Receive payments when your referrals successfully enroll",
  },
]

const testimonials = [
  {
    name: "Suman Thapa",
    earnings: "$2,400",
    referrals: 18,
    text: "I've helped 18 friends come to Australia and earned enough to pay for my entire semester!",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    name: "Priya Sharma",
    earnings: "$1,800",
    referrals: 12,
    text: "The referral program helped me support my family while studying. It's a win-win for everyone!",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    name: "Raj Patel",
    earnings: "$3,200",
    referrals: 25,
    text: "As a VIP referrer, I get amazing support and my friends trust my recommendations.",
    image: "/placeholder.svg?height=60&width=60",
  },
]

export default function ReferralPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                💰 Earn While You Help
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Referral Program - <span className="text-primary-600">Earn Up to $3,500</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Help your friends and family start their Australian journey while earning substantial rewards. The more
                you refer, the more you earn!
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">$100</div>
                <div className="text-gray-600">Per Successful Referral</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-600">2000+</div>
                <div className="text-gray-600">Active Referrers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-orange">$500k+</div>
                <div className="text-gray-600">Total Paid Out</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-purple">95%</div>
                <div className="text-gray-600">Referrer Satisfaction</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Rewards Structure */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Rewards <span className="text-primary-600">Structure</span>
              </h2>
              <p className="text-xl text-gray-600">The more you refer, the more you earn with bonus rewards</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {rewards.map((reward, index) => (
              <AnimatedSection key={reward.referrals} animation="scale-in" delay={index * 100}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
                  <CardHeader>
                    <div
                      className={`w-16 h-16 ${reward.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                    >
                      <reward.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-lg">{reward.referrals}</CardTitle>
                    <div className="text-2xl font-bold text-primary-600">{reward.reward}</div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{reward.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection animation="fade-in" delay={500}>
            <div className="mt-12 text-center">
              <Card className="max-w-2xl mx-auto bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">VIP Referrer Benefits</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>Priority customer support</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>Exclusive events and networking</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>Higher commission rates</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>Special recognition and awards</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Join Our <span className="text-primary-600">Referral Program</span>?
              </h2>
              <p className="text-xl text-gray-600">More than just earning money - it's about building community</p>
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

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How It <span className="text-primary-600">Works</span>
              </h2>
              <p className="text-xl text-gray-600">Simple steps to start earning through referrals</p>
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

      {/* Success Stories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Success <span className="text-primary-600">Stories</span>
              </h2>
              <p className="text-xl text-gray-600">Real earnings from our top referrers</p>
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
                        <div className="text-sm text-gray-600">
                          {testimonial.referrals} referrals • {testimonial.earnings} earned
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 italic">"{testimonial.text}"</p>
                    <div className="mt-4 flex justify-between items-center">
                      <Badge className="bg-green-500">{testimonial.earnings}</Badge>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Sign Up Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Join Our <span className="text-primary-600">Referral Program</span>
              </h2>
              <p className="text-xl text-gray-600">
                Start earning today by helping others achieve their Australian dreams
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">Referral Program Registration</CardTitle>
                <CardDescription>Sign up now and start earning $100 for each successful referral</CardDescription>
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
                    <label className="text-sm font-medium mb-2 block">Current Status</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>Current NextStep Student</option>
                      <option>Former NextStep Student</option>
                      <option>Community Member</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Preferred Payment Method</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>Bank Transfer</option>
                      <option>PayPal</option>
                      <option>Cash</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">How do you plan to refer people?</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" />
                      <span className="text-sm">Social Media</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" />
                      <span className="text-sm">Friends & Family</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" />
                      <span className="text-sm">WhatsApp Groups</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" />
                      <span className="text-sm">Community Events</span>
                    </label>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Terms & Conditions</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Referral bonus paid only after successful enrollment and payment</li>
                    <li>• Minimum payout threshold is $200</li>
                    <li>• Payments processed monthly</li>
                    <li>• Referrer must be disclosed to the referred person</li>
                  </ul>
                  <label className="flex items-center space-x-2 mt-3">
                    <input type="checkbox" required />
                    <span className="text-sm">I agree to the terms and conditions</span>
                  </label>
                </div>

                <Button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600">
                  <Users className="w-4 h-4 mr-2" />
                  Join Referral Program
                </Button>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* Referral Dashboard Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Your <span className="text-primary-600">Referral Dashboard</span>
              </h2>
              <p className="text-xl text-gray-600">Track your referrals and earnings in real-time</p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scale-in" delay={300}>
            <Card className="shadow-xl max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle>Dashboard Preview</CardTitle>
                <CardDescription>See how your referral dashboard will look once you join</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div className="text-center p-4 bg-primary-50 rounded-lg">
                    <div className="text-2xl font-bold text-primary-600">12</div>
                    <div className="text-sm text-gray-600">Total Referrals</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">8</div>
                    <div className="text-sm text-gray-600">Successful</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">3</div>
                    <div className="text-sm text-gray-600">Pending</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">$800</div>
                    <div className="text-sm text-gray-600">Total Earned</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Recent Referrals</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">Priya Sharma</div>
                        <div className="text-sm text-gray-600">Referred on Jan 10, 2024</div>
                      </div>
                      <Badge className="bg-green-500">Enrolled - $100</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">Raj Patel</div>
                        <div className="text-sm text-gray-600">Referred on Jan 8, 2024</div>
                      </div>
                      <Badge className="bg-orange-500">In Progress</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">Suman Thapa</div>
                        <div className="text-sm text-gray-600">Referred on Jan 5, 2024</div>
                      </div>
                      <Badge className="bg-green-500">Enrolled - $100</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* Referral FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Referral Program <span className="text-primary-600">FAQ</span>
              </h2>
              <p className="text-xl text-gray-600">Everything you need to know about our referral terms</p>
            </div>
          </AnimatedSection>

          <div className="space-y-6">
            <AnimatedSection animation="scale-in" delay={100}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">When do I get paid?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    You receive payment within 30 days after your referral successfully enrolls and makes their first
                    payment. We process payments monthly on the 15th of each month.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={200}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What counts as a successful referral?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    A successful referral is when someone you referred enrolls in any of our paid services
                    (accommodation, college tours, job help, short courses, or PR pathway assistance) and completes
                    their payment.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={300}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Is there a limit to how many people I can refer?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    No limit! The more you refer, the more you earn. Our top referrers earn over $3,000 per month. Plus,
                    you get bonus rewards for reaching referral milestones.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={400}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Can I refer people who are already in Australia?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Absolutely! Many of our services like job help, accommodation, course changes, and PR pathway
                    guidance are for students already in Australia. You can refer anyone who needs our services.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="scale-in" delay={500}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">How do I track my referrals?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Once you join the program, you'll get access to your personal dashboard where you can track all your
                    referrals, see their status, and monitor your earnings in real-time.
                  </p>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Start Earning?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of referrers who are earning while helping their community succeed in Australia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                <Share2 className="w-5 h-5 mr-2" />
                Start Referring Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary-600"
              >
                <Gift className="w-5 h-5 mr-2" />
                View Referral Dashboard
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
