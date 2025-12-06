import { LucideIcon } from 'lucide-react'

interface CardProps {
  icon: LucideIcon
  title: string
  description: string
  className?: string
  style?: React.CSSProperties
}

const Card = ({ icon: Icon, title, description, className = '', style }: CardProps) => {
  return (
    <div 
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 ${className}`}
      style={style}
    >
      <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center mb-6">
        <Icon size={28} className="text-white" />
      </div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  )
}

export default Card