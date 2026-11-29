import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Work } from '@/data/works';
import OptimizedImage from './OptimizedImage';

export type { Work };

interface WorkCardProps {
  work: Work;
  onClick: () => void;
  index: number;
}

const WorkCard = ({ work, onClick, index }: WorkCardProps) => {
  const categoryLabel = work.category === 'web'
    ? 'Web/App'
    : work.category === 'uiux'
      ? 'UI/UX'
      : 'Design';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group transform-gpu ${work.featured ? 'sm:col-span-2 lg:col-span-2' : ''}`}
    >
      <button
        type="button"
        onClick={onClick}
        className="glass-card-hover h-full w-full text-left overflow-hidden block"
      >
        <div className={`relative overflow-hidden ${work.featured ? 'aspect-[16/9] sm:aspect-[16/10]' : 'aspect-[4/3]'}`}>
          <OptimizedImage
            asset={work.image}
            alt={work.title}
            sizes="(min-width: 1024px) 40vw, 92vw"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-105 will-change-transform"
            fallbackLabel={work.title}
          />

          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-foreground/10 sm:backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowUpRight size={16} aria-hidden="true" className="text-foreground sm:w-[18px] sm:h-[18px]" />
          </div>

          <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
            <span className="px-2.5 py-1 sm:px-3 text-xs font-medium bg-background/90 sm:bg-background/60 sm:backdrop-blur-sm rounded-full text-foreground/80 border border-white/10">
              {categoryLabel}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {work.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3 sm:mb-4">
            {work.description}
          </p>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {work.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs text-muted-foreground bg-muted/50 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </button>
    </motion.article>
  );
};

export default WorkCard;
