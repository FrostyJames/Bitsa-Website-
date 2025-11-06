import { UserPlus, BookOpen, Calendar } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: UserPlus,
      title: 'Student Registration',
      description:
        'Join our growing community of BIT students. Register today to access exclusive events, resources, and networking opportunities.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: BookOpen,
      title: 'Blog Updates',
      description:
        'Stay informed with the latest news, tech insights, and student stories. Our blog covers everything from career advice to industry trends.',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: Calendar,
      title: 'Upcoming Events',
      description:
        'Never miss out on workshops, seminars, networking sessions, and social gatherings. Check out our calendar for exciting upcoming events.',
      color: 'from-blue-600 to-cyan-500',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <div
                  className={`bg-linear-to-r ${feature.color} w-14 h-14 rounded-lg flex items-center justify-center mb-6`}
                >
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}