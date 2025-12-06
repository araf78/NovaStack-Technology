import { Link } from 'react-router-dom'
import { Cloud, Cpu, Shield, Zap, ArrowRight, CheckCircle, LucideIcon } from 'lucide-react'
import Card from '../components/Card'
import TestimonialCard from '../components/TestimonialCard'

interface Service {
  icon: LucideIcon
  title: string
  description: string
}

interface Testimonial {
  name: string
  role: string
  company: string
  content: string
  rating: number
}

const Home = () => {
  const services: Service[] = [
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services for businesses of all sizes.'
    },
    {
      icon: Cpu,
      title: 'AI Development',
      description: 'Custom AI and machine learning solutions to transform your business operations.'
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Enterprise-grade security solutions to protect your digital assets and data.'
    },
    {
      icon: Zap,
      title: 'Web3 Integration',
      description: 'Blockchain and decentralized application development for the future web.'
    }
  ]

  const testimonials: Testimonial[] = [
    {
      name: 'Jannat Al Arafath',
      role: 'CTO',
      company: 'TechFlow Inc.',
      content: 'NovaStack transformed our cloud infrastructure, reducing costs by 40% while improving performance.',
      rating: 5
    },
    {
      name: 'Jannat Al Arafath',
      role: 'CEO',
      company: 'InnovateLabs',
      content: 'Their AI solutions helped us automate processes we never thought possible. Exceptional team!',
      rating: 5
    }
  ]

  const features: string[] = [
    '24/7 Technical Support',
    'Enterprise-grade Security',
    'Scalable Solutions',
    'Compliance Ready',
    'Rapid Deployment',
    'Cost Optimized'
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white">
              Building the Future of{' '}
              <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Technology
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              NovaStack provides cutting-edge technology solutions that drive innovation and transform businesses in the digital age.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/contact" className="btn-primary">
                Get Started <ArrowRight className="inline ml-2" size={20} />
              </Link>
              <Link to="/about" className="btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Core Services
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We offer a comprehensive suite of technology solutions designed to meet the unique needs of modern businesses.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                {...service}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose NovaStack?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                With years of expertise and a passion for innovation, we deliver solutions that exceed expectations and drive real business value.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="text-primary-600 dark:text-primary-400" size={20} />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl p-8 md:p-12 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Transform?</h3>
              <p className="mb-6 opacity-90">
                Join hundreds of satisfied clients who have accelerated their digital transformation with NovaStack.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
              >
                Start Your Journey
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Client Success Stories
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our clients have to say about working with NovaStack.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Elevate Your Technology?
          </h2>
          <p className="text-primary-100 text-xl mb-8 max-w-2xl mx-auto">
            Get in touch with our experts and discover how NovaStack can transform your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-300 text-lg"
            >
              Contact Us Now
            </Link>
            <Link
              to="/about"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-lg transition-colors duration-300 text-lg"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home