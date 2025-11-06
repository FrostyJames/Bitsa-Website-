import { ArrowRight } from 'lucide-react';

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: 'The Future of AI in Business Technology',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      excerpt:
        'Explore how artificial intelligence is transforming the business landscape and what it means for BIT students entering the workforce.',
      content:
        'Artificial intelligence is no longer just a buzzword—it\'s reshaping how businesses operate. From machine learning algorithms to natural language processing, AI technologies are becoming integral to business strategy. This comprehensive guide explores the implications for students pursuing careers in technology.',
      date: 'March 15, 2024',
    },
    {
      id: 2,
      title: 'Career Tips: Landing Your First Tech Internship',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      excerpt:
        'A comprehensive guide to preparing your resume, acing interviews, and securing that dream internship in the tech industry.',
      content:
        'Breaking into the tech industry can be challenging, but with the right preparation and strategy, you can land that coveted internship. Learn how to build a compelling portfolio, network effectively, and ace your technical interviews. We\'ll walk you through each step of the process.',
      date: 'March 10, 2024',
    },
    {
      id: 3,
      title: 'BITSA Annual Hackathon 2024 Highlights',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
      excerpt:
        'Relive the excitement of our biggest hackathon yet. Check out the winning projects and amazing innovations from our talented students.',
      content:
        'This year\'s BITSA hackathon was a resounding success with over 200 students participating and developing innovative solutions to real-world problems. The winning teams showcased exceptional creativity and technical expertise, demonstrating the incredible talent within our student community.',
      date: 'March 5, 2024',
    },
    {
      id: 4,
      title: 'Web Development Trends to Watch in 2024',
      image: 'https://images.pexels.com/photos/1181262/pexels-photo-1181262.jpeg?auto=compress&cs=tinysrgb&w=800',
      excerpt:
        'From React to Vue, the web development landscape continues to evolve. Discover the frameworks and tools that will dominate in 2024.',
      content:
        'The web development ecosystem is constantly evolving with new frameworks and best practices emerging regularly. In this article, we discuss the technologies and trends that are shaping the future of web development and why students should be aware of them.',
      date: 'February 28, 2024',
    },
    {
      id: 5,
      title: 'Building Your Personal Brand as a Tech Student',
      image: 'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=800',
      excerpt:
        'In a competitive job market, your personal brand matters. Learn how to establish and grow your presence in the tech community.',
      content:
        'Your personal brand is your professional identity. Whether through GitHub contributions, blog posts, or social media presence, building a strong brand can open doors in the tech industry. This guide provides actionable tips for establishing yourself as a credible professional.',
      date: 'February 20, 2024',
    },
    {
      id: 6,
      title: 'Understanding Cloud Computing: AWS vs Azure vs GCP',
      image: 'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=800',
      excerpt:
        'Cloud platforms are essential for modern development. Compare the three major players and understand which is right for your needs.',
      content:
        'Amazon Web Services, Microsoft Azure, and Google Cloud Platform are the leading cloud providers. Each has unique strengths and use cases. Understanding the differences will help you make informed decisions for your projects and career development.',
      date: 'February 15, 2024',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-12 bg-linear-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            BITSA Blog
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Insights, stories, and updates from the Business Information Technology Student Association
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
              <div className="p-6 flex flex-col h-full">
                <p className="text-sm text-blue-600 font-semibold mb-2">
                  {post.date}
                </p>
                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed grow">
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
    </div>
  );
}