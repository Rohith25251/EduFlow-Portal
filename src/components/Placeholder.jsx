import React from 'react';
import { Construction } from 'lucide-react';

const Placeholder = ({ title }) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center premium-card p-12 text-center">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary animate-pulse">
        <Construction size={40} />
      </div>
      <h3 className="text-2xl font-bold mb-2">{title} Page</h3>
      <p className="text-muted-foreground max-w-md">
        This feature is currently under development as part of the next phase. 
        Stay tuned for more updates!
      </p>
    </div>
  );
};

export default Placeholder;
