import { Building2, Users, Lightbulb, Heart } from 'lucide-react'
import BottomNavigation from '@/components/BottomNavigation'

export default function About() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description:
        'We embrace new technologies and design methodologies to push the boundaries of what\'s possible in architecture.',
    },
    {
      icon: Heart,
      title: 'Sustainability',
      description:
        'Environmental responsibility is at the core of our design philosophy, ensuring a better future for generations to come.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description:
        'We work closely with clients, contractors, and consultants to ensure seamless project delivery and exceptional results.',
    },
    {
      icon: Building2,
      title: 'Excellence',
      description:
        'We maintain the highest standards in every aspect of our work, from initial concept to final construction.',
    },
  ]

  return (
    <div className="min-h-screen bg-pearl-white">
      {/* Hero */}
      <section className="py-20 px-4 bg-gradient-to-br from-sky-blue to-sky-blue/60 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-white/90">
            Passionate architects creating spaces that matter
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Our Design Philosophy
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We believe that great architecture goes beyond aesthetics—it creates
              meaningful connections between people and their environments.
            </p>
          </div>

          <div className="prose prose-lg max-w-none mb-16">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Founded in 2010, Studio Melange has established itself as a leading
              architecture firm known for innovative design and exceptional client
              service. Our diverse portfolio spans residential, commercial, and
              institutional projects, each tailored to meet the unique needs and
              aspirations of our clients.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              We approach every project with fresh eyes, combining creativity with
              technical expertise to deliver solutions that are both beautiful and
              functional. Our commitment to sustainable design ensures that our
              buildings not only serve their immediate purpose but also contribute
              positively to the environment and community.
            </p>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="bg-pearl-white p-8 rounded-lg border border-sky-blue/20 hover:shadow-lg transition"
                >
                  <div className="w-16 h-16 bg-sky-blue/20 rounded-full flex items-center justify-center mb-6">
                    <Icon size={32} className="text-sky-blue" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">
                    {value.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Team</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Our team consists of experienced architects, designers, and project
            managers who bring diverse perspectives and expertise to every project.
            Together, we create spaces that inspire and transform.
          </p>
          <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
            <span className="text-gray-400 text-lg">Team Photo</span>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
            Our Journey
          </h2>
          <div className="space-y-8">
            {[
              { year: '2010', title: 'Foundation', description: 'Studio Melange was founded with a vision to create innovative architectural solutions.' },
              { year: '2015', title: 'Expansion', description: 'Expanded our team and opened new offices to serve clients nationwide.' },
              { year: '2020', title: 'Sustainability Focus', description: 'Launched our sustainability initiative, committing to eco-friendly design practices.' },
              { year: '2024', title: 'Innovation Leader', description: 'Recognized as a leader in sustainable and innovative architecture.' },
            ].map((milestone, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-sky-blue rounded-full flex items-center justify-center text-white font-bold">
                    {milestone.year}
                  </div>
                </div>
                <div className="flex-1 pb-8 border-b border-gray-200 last:border-0">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-700">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BottomNavigation />
    </div>
  )
}
