import type { ReactNode } from "react";

interface InfoItemProps {
  icon: ReactNode;
  title: string;
  content: string;
}

export function InfoItem({ icon, title, content }: InfoItemProps) {
  return (
    <>
    
  

         <div className="flex items-start space-x-4">
      <div className="p-3 rounded-full bg-[#dd183b]">{icon}</div>
      <div className="p-4 rounded-lg bg-[hsl(var(--color-bg))]/50 text-[hsl(var(--color-text))] shadow">
        <h4 className="font-medium mb-1">{title}</h4>
        <p className="text-[#dd183b]">{content}</p>
      </div>
    </div>
    
    </>
   
  );
}
