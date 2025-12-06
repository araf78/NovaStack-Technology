import { Link } from 'react-router-dom'
import { Target, Eye, TrendingUp, Users, Award, Clock, LucideIcon } from 'lucide-react'
import TeamCard from '../components/TeamCard'

interface TeamMember {
  name: string
  role: string
  description: string
}

interface Milestone {
  year: string
  title: string
  description: string
}

interface StatCard {
  icon: LucideIcon
  value: string
  label: string
}

const About = () => {
  const teamMembers: TeamMember[] = [
    {
      name: 'Jannat Al Arafath',
      role: 'CEO & Founder',
      description: 'Technology visionary with 15+ years of experience in enterprise software solutions.'
    },
    {
      name: 'Jannat Al Arafath',
      role: 'Chief Technology Officer',
      description: 'PhD in Computer Science, specializing in AI and machine learning systems.'
    },
    {
      name: 'Jannat Al Arafath',
      role: 'Head of Engineering',
      description: 'Former lead engineer at multiple Fortune 500 tech companies.'
    },
    {
      name: 'Jannat Al Arafath',
      role: 'VP of Product',
      description: 'Product strategy expert with a background in UX and business development.'
    }
  ]

  const milestones: Milestone[] = [
    { year: '2018', title: 'Company Founded', description: 'Started with a vision to revolutionize tech solutions' },
    { year: '2019', title: 'First Major Client', description: 'Secured enterprise partnership with TechFlow Inc.' },
    { year: '2020', title: 'AI Division Launch', description: 'Expanded into artificial intelligence services' },
    { year: '2021', title: 'Global Expansion', description: 'Opened offices in 3 new countries' },
    { year: '2022', title: 'Award Recognition', description: 'Won "Innovation of the Year" award' },
    { year: '2023', title: '100+ Team Members', description: 'Grew to over 100 dedicated professionals' }
  ]

  const statCards: StatCard[] = [
    { icon: Users, value: '100+', label: 'Team Members' },
    { icon: Award, value: '250+', label: 'Projects Delivered' },
    { icon: TrendingUp, value: '15+', label: 'Countries Served' },
    { icon: Clock, value: '24/7', label: 'Support' }
  ]

  const values = [
    {
      title: 'Innovation',
      description: 'Constantly pushing boundaries to deliver cutting-edge solutions.'
    },
    {
      title: 'Excellence',
      description: 'Committed to delivering the highest quality in everything we do.'
    },
    {
      title: 'Collaboration',
      description: 'Working together with clients as partners in success.'
    },
    {
      title: 'Integrity',
      description: 'Transparent, honest, and ethical in all our dealings.'
    }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              About <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">NovaStack</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              We are a forward-thinking technology company dedicated to building innovative solutions that shape the future of digital transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <p>
                  Founded in 2018, NovaStack Technologies began with a simple yet powerful vision: to make cutting-edge technology accessible to businesses of all sizes.
                </p>
                <p>
                  What started as a small team of passionate engineers has grown into a global technology partner serving clients across 15+ countries.
                </p>
                <p>
                  Today, we combine deep technical expertise with business acumen to deliver solutions that don't just work—they transform.
                </p>
              </div>
              <div className="mt-8">
                <Link to="/contact" className="btn-primary inline-flex items-center">
                  Partner With Us
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500/10 to-secondary-500/10 dark:from-primary-500/5 dark:to-secondary-500/5 rounded-2xl p-8 md:p-12">
              <div className="grid grid-cols-2 gap-6">
                {statCards.map((stat, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                    <stat.icon className="mx-auto mb-4 text-primary-600 dark:text-primary-400" size={32} />
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</div>
                    <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-10 shadow-lg">
              <div className="w-16 h-16 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-6">
                <Target className="text-primary-600 dark:text-primary-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in an increasingly digital world.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-10 shadow-lg">
              <div className="w-16 h-16 rounded-lg bg-secondary-100 dark:bg-secondary-900/30 flex items-center justify-center mb-6">
                <Eye className="text-secondary-600 dark:text-secondary-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To be the leading global technology partner, recognized for transforming businesses through cutting-edge solutions and exceptional service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              These principles guide everything we do, from client interactions to technological innovation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-4">
                  {index + 1}.
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Our Journey
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-400 to-secondary-400 hidden md:block"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="md:w-1/2 flex justify-center mb-4 md:mb-0">
                    <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 max-w-md ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                      <div className="text-primary-600 dark:text-primary-400 font-bold text-lg mb-2">{milestone.year}</div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{milestone.title}</h4>
                      <p className="text-gray-600 dark:text-gray-300">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-primary-600 absolute left-1/2 transform -translate-x-1/2 hidden md:block"></div>
                  <div className="md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Leadership
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our team combines decades of experience with fresh perspectives to drive innovation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {teamMembers.map((member, index) => (
              <TeamCard key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Join Our Growing Success
            </h2>
            <p className="text-primary-100 text-xl mb-8 max-w-2xl mx-auto">
              Ready to work with a team that's passionate about technology and client success?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-300 text-lg"
              >
                Contact Our Team
              </Link>
              <Link
                to="/"
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-lg transition-colors duration-300 text-lg"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About