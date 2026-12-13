import "./Paper.css";

interface PaperProps {
  children: React.ReactElement;
}

export default function Paper({ children }: PaperProps) {
  return (
    <main className='container mx-auto lg:max-w-(--breakpoint-A4) print:max-w-(--breakpoint-A4) mx-w-xl bg-white print:shadow-none shadow-2xl p-8 md:p-12 print:py-0 print:px-4 rounded-md lg:rounded-sm'>
      {children}
    </main>
  );
}
