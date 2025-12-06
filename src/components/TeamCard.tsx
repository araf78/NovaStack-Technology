interface TeamCardProps {
  name: string
  role: string
  description: string
  imageUrl?: string
}

const TeamCard = ({ name, role, description }: TeamCardProps) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group">
      <div className="h-64 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center overflow-hidden">
        <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-white text-5xl font-bold">
          {name.charAt(0)}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">{name}</h3>
        <p className="text-primary-600 dark:text-primary-400 font-medium mb-4">{role}</p>
        <p className="text-gray-600 dark:text-gray-300">{description}</p>
        <div className="flex space-x-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          {['Twitter', 'LinkedIn', 'GitHub'].map((platform) => (
            <a
              key={platform}
              href="#"
              className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 text-sm font-medium"
            >
              {platform}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TeamCard