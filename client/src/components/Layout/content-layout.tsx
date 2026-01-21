type ContentLayoutProps = {
    children: React.ReactNode;
    title: string;
    className?: string;
  };
  
  export const ContentLayout = ({ children, title, className = "" }: ContentLayoutProps) => {
    return (
      <div className="p-6">
        <h2 className={`text-xl font-semibold m-2 ${className}`}>
          {title}
        </h2>
        {children}
      </div>
    );
  };
  