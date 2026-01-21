// import React, { 
//   useState, 
//   useEffect, 
//   createContext, 
//   useContext, 
//   useRef,
//   type ReactNode,
//   type HTMLAttributes,
//   type ButtonHTMLAttributes} from "react";

// const cn = (...classes: (string | undefined | null | false)[]): string => {
//   return classes.filter(Boolean).join(' ');
// };

// interface CVAConfig {
//   variants?: Record<string, Record<string, string>>;
//   defaultVariants?: Record<string, string>;
// }

// const cva = (base: string, config: CVAConfig) => {
//   return (props?: Record<string, any>): string => {
//     if (!props) return base;
    
//     let classes = base;
    
//     if (config.variants) {
//       Object.keys(config.variants).forEach(variantKey => {
//         const variantValue = props[variantKey];
//         if (variantValue && config.variants![variantKey][variantValue]) {
//           classes += ' ' + config.variants![variantKey][variantValue];
//         }
//       });
//     }
    
   
//     if (config.defaultVariants) {
//       Object.keys(config.defaultVariants).forEach(variantKey => {
//         if (props[variantKey] === undefined) {
//           const defaultValue = config.defaultVariants![variantKey];
//           if (config.variants && config.variants[variantKey] && config.variants[variantKey][defaultValue]) {
//             classes += ' ' + config.variants[variantKey][defaultValue];
//           }
//         }
//       });
//     }
    
//     return classes;
//   };
// };

// interface DrawerContextValue {
//   open: boolean;
//   onOpenChange?: (open: boolean) => void;
// }

// const DrawerContext = createContext<DrawerContextValue | null>(null);

// const useDrawerContext = () => {
//   const context = useContext(DrawerContext);
//   if (!context) {
//     throw new Error('Drawer components must be used within a Drawer');
//   }
//   return context;
// };


// interface DrawerProps {
//   children: ReactNode;
//   open: boolean;
//   onOpenChange?: (open: boolean) => void;
// }

// const Drawer = ({ children, open, onOpenChange }: DrawerProps) => {
//   const contextValue: DrawerContextValue = {
//     open,
//     onOpenChange
//   };
  
//   return (
//     <DrawerContext.Provider value={contextValue}>
//       {children}
//     </DrawerContext.Provider>
//   );
// };

// interface DrawerPortalProps {
//   children: ReactNode;
// }

// const DrawerPortal = ({ children }: DrawerPortalProps) => {
//   const [mounted, setMounted] = useState(false);
  
//   useEffect(() => {
//     setMounted(true);
//     return () => setMounted(false);
//   }, []);
  
//   if (!mounted) return null;
  
//   return (
//     <div className="drawer-portal">
//       {children}
//     </div>
//   );
// };

// interface DrawerOverlayProps extends HTMLAttributes<HTMLDivElement> {}

// const DrawerOverlay = React.forwardRef<HTMLDivElement, DrawerOverlayProps>(
//   ({ className, ...props }, ref) => {
//     const { open, onOpenChange } = useDrawerContext();
    
//     if (!open) return null;
    
//     return (
//       <div
//         ref={ref}
//         className={cn(
//           'fixed inset-0 z-50 bg-black/80',
//           'data-[state=open]:animate-in data-[state=closed]:animate-out',
//           'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
//           className
//         )}
//         data-state={open ? 'open' : 'closed'}
//         onClick={() => onOpenChange?.(false)}
//         {...props}
//       />
//     );
//   }
// );
// DrawerOverlay.displayName = 'DrawerOverlay';

// const drawerVariants = cva(
//   'fixed z-50 gap-4 bg-white p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out',
//   {
//     variants: {
//       side: {
//         top: 'inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
//         bottom: 'inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
//         left: 'inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm',
//         right: 'inset-y-0 right-0 h-full w-3/5 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right ',
//       },
//     },
//     defaultVariants: {
//       side: 'right',
//     },
//   }
// );

// interface DrawerContentProps extends HTMLAttributes<HTMLDivElement> {
//   side?: 'top' | 'bottom' | 'left' | 'right';
// }

// const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
//   ({ side = 'right', className, children, ...props }, ref) => {
//     const { open, onOpenChange } = useDrawerContext();
//     const contentRef = useRef<HTMLDivElement>(null);
    
//     useEffect(() => {
//       if (open) {
//         document.body.style.overflow = 'hidden';
//       } else {
//         document.body.style.overflow = '';
//       }
      
//       return () => {
//         document.body.style.overflow = '';
//       };
//     }, [open]);
    
//     useEffect(() => {
//       const handleEscape = (e: KeyboardEvent) => {
//         if (e.key === 'Escape' && open) {
//           onOpenChange?.(false);
//         }
//       };
      
//       document.addEventListener('keydown', handleEscape);
//       return () => document.removeEventListener('keydown', handleEscape);
//     }, [open, onOpenChange]);
    
//     if (!open) return null;
    
//     return (
//       <div
//         ref={ref}
//         className={cn(drawerVariants({ side }), className)}
//         data-state={open ? 'open' : 'closed'}
//         {...props}
//       >
//         {children}
//       </div>
//     );
//   }
// );
// DrawerContent.displayName = 'DrawerContent';

// interface DrawerTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
//   asChild?: boolean;
//   children: ReactNode;
// }

// const DrawerTrigger = React.forwardRef<HTMLButtonElement, DrawerTriggerProps>(
//   ({ children, asChild, ...props }, ref) => {
//     const { onOpenChange } = useDrawerContext();
    
//     const handleClick = () => {
//       onOpenChange?.(true);
//     };
    
//     if (asChild && React.isValidElement(children)) {
//       return React.cloneElement(children, {
//         ...props,
//         onClick: handleClick,
//         ref
//       } as any);
//     }
    
//     return (
//       <button ref={ref} onClick={handleClick} {...props}>
//         {children}
//       </button>
//     );
//   }
// );
// DrawerTrigger.displayName = 'DrawerTrigger';

// interface DrawerCloseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
//   asChild?: boolean;
//   children?: ReactNode;
// }

// const DrawerClose = React.forwardRef<HTMLButtonElement, DrawerCloseProps>(
//   ({ children, asChild, ...props }, ref) => {
//     const { onOpenChange } = useDrawerContext();
    
//     const handleClick = () => {
//       onOpenChange?.(false);
//     };
    
//     if (asChild && React.isValidElement(children)) {
//       return React.cloneElement(children, {
//         ...props,
//         onClick: handleClick,
//         ref
//       } as any);
//     }
    
//     return (
//       <button
//         ref={ref}
//         onClick={handleClick}
//         className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
//         {...props}
//       >
//         {children || (
//           <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//           </svg>
//         )}
//         <span className="sr-only">Close</span>
//       </button>
//     );
//   }
// );
// DrawerClose.displayName = 'DrawerClose';

// const DrawerHeader = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
//   <div
//     className={cn('flex flex-col space-y-2 text-center sm:text-left', className)}
//     {...props}
//   />
// );
// DrawerHeader.displayName = 'DrawerHeader';

// const DrawerFooter = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
//   <div
//     className={cn(
//       'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2',
//       className
//     )}
//     {...props}
//   />
// );
// DrawerFooter.displayName = 'DrawerFooter';

// interface DrawerTitleProps extends HTMLAttributes<HTMLHeadingElement> {}

// const DrawerTitle = React.forwardRef<HTMLHeadingElement, DrawerTitleProps>(
//   ({ className, ...props }, ref) => (
//     <h2
//       ref={ref}
//       className={cn('text-lg font-semibold text-gray-900', className)}
//       {...props}
//     />
//   )
// );
// DrawerTitle.displayName = 'DrawerTitle';

// interface DrawerDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

// const DrawerDescription = React.forwardRef<HTMLParagraphElement, DrawerDescriptionProps>(
//   ({ className, ...props }, ref) => (
//     <p
//       ref={ref}
//       className={cn('text-sm text-gray-500', className)}
//       {...props}
//     />
//   )
// );
// DrawerDescription.displayName = 'DrawerDescription';

// interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
//   variant?: 'default' | 'outline' | 'primary';
// }

// const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
//   ({ children, variant = 'default', className, ...props }, ref) => {
//     const variants = {
//       default: 'bg-gray-900 text-white hover:bg-gray-800',
//       outline: 'border border-gray-300 bg-white hover:bg-gray-50',
//       primary: 'bg-blue-600 text-white hover:bg-blue-700',
//     };
    
//     return (
//       <button
//         ref={ref}
//         className={cn(
//           'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
//           variants[variant],
//           className
//         )}
//         {...props}
//       >
//         {children}
//       </button>
//     );
//   }
// );
// Button.displayName = 'Button';

// export {
//   Drawer,
//   DrawerPortal,
//   DrawerOverlay,
//   DrawerTrigger,
//   DrawerClose,
//   DrawerContent,
//   DrawerHeader,
//   DrawerFooter,
//   DrawerTitle,
//   DrawerDescription,
//   Button
// };