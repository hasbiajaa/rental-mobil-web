import { ChevronRight } from 'lucide-react';

interface BreadcrumbProps {
  items: string[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index > 0 && <ChevronRight className="w-4 h-4" />}
          <span className={index === items.length - 1 ? 'text-blue-600 font-medium' : ''}>
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}