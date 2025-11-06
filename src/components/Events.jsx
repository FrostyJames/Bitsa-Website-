import { Calendar, Clock, MapPin } from 'lucide-react';

export default function Events() {
  const events = [
    {
      id: 1,
      date: 'MAR 25',
      year: '2024',
      title: 'Web Development Workshop',
      description:
        'Learn modern web development with React and Node.js. Hands-on session for beginners and intermediate developers.',
      time: '2:00 PM - 5:00 PM',
      location: 'Computer Lab A',
    },
    {
      id: 2,
      date: 'APR 5',
      year: '2024',
      title: 'Industry Networking Night',
      description:
        'Connect with tech professionals and alumni. A great opportunity to expand your network and learn about career paths.',
      time: '6:00 PM - 9:00 PM',
      location: 'University Hall',
    },
    {
      id: 3,
      date: 'APR 18',
      year: '2024',
      title: 'Cybersecurity Seminar',
      description:
        'Discover the essentials of cybersecurity and ethical hacking. Guest speaker from industry-leading security firm.',
      time: '3:00 PM - 5:00 PM',
      location: 'Lecture Theater 3',
    },
    {
      id: 4,
      date: 'MAY 2',
      year: '2024',
      title: 'BITSA Annual Tech Fair',
      description:
        'Showcase your projects, compete for prizes, and celebrate innovation. The biggest event of the semester!',
      time: '10:00 AM - 6:00 PM',
      location: 'Main Campus Plaza',
    },
  ];

  return (
    <section id="events" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Upcoming Events
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join us for exciting workshops, seminars, and networking opportunities
          </p>
        </div>

        <div className="space-y-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row">
                <div className="bg-linear-to-br from-blue-600 to-cyan-500 p-6 md:w-32 flex flex-row md:flex-col items-center justify-center text-white">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{event.date}</p>
                    <p className="text-sm opacity-90">{event.year}</p>
                  </div>
                </div>

                <div className="flex-1 p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {event.description}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:space-x-6 space-y-2 sm:space-y-0 text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex items-center justify-center md:justify-start">
                  <button className="bg-gradient-to-right from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-md transition-all duration-200">
                    RSVP
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}