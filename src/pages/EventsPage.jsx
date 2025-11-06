import { Clock, MapPin } from 'lucide-react';

export default function EventsPage() {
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
    {
      id: 5,
      date: 'MAY 15',
      year: '2024',
      title: 'Data Science Workshop',
      description:
        'Introduction to data analysis and visualization using Python and popular libraries like Pandas and Matplotlib.',
      time: '1:00 PM - 4:00 PM',
      location: 'Computer Lab B',
    },
    {
      id: 6,
      date: 'MAY 28',
      year: '2024',
      title: 'Mobile App Development Talk',
      description:
        'Learn about iOS and Android development from industry experts. Q&A session included.',
      time: '4:00 PM - 6:00 PM',
      location: 'Auditorium',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-12 bg-linear-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Upcoming Events
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Join us for exciting workshops, seminars, and networking opportunities
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row">
                <div className="bg-linear-to-br from-blue-600 to-cyan-500 p-6 md:w-40 flex flex-row md:flex-col items-center justify-center text-white">
                  <div className="text-center">
                    <p className="text-3xl font-bold">{event.date}</p>
                    <p className="text-sm opacity-90 mt-1">{event.year}</p>
                  </div>
                </div>

                <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:space-x-8 space-y-3 sm:space-y-0 text-gray-600">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-blue-600 shrink-0" />
                      <span className="font-medium">{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-blue-600 shrink-0" />
                      <span className="font-medium">{event.location}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex items-center justify-center">
                  <button className="bg-linear-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200">
                    RSVP
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}