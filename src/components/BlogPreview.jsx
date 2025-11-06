import { ArrowRight } from 'lucide-react';

export default function BlogPreview() {
  const blogPosts = [
    {
      id: 1,
      title: 'The Future of AI in Business Technology',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      excerpt:
        'Explore how artificial intelligence is transforming the business landscape and what it means for BIT students entering the workforce.',
      date: 'March 15, 2024',
    },
    {
      id: 2,
      title: 'Career Tips: Landing Your First Tech Internship',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      excerpt:
        'A comprehensive guide to preparing your resume, acing interviews, and securing that dream internship in the tech industry.',
      date: 'March 10, 2024',
    },
    {
      id: 3,
      title: 'BITSA Annual Hackathon 2024 Highlights',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
      excerpt:
        'Relive the excitement of our biggest hackathon yet. Check out the winning projects and amazing innovations from our talented students.',
      date: 'March 5, 2024',
    },
  ];

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest from Our Blog
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest insights, stories, and news from the BITSA community
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-blue-600 font-semibold mb-2">
                  {post.date}
                </p>
                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <button className="text-blue-600 font-semibold inline-flex items-center space-x-2 hover:text-cyan-500 transition-colors">
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
