import { Logo } from "@/components/layout/logo";
import { Photo } from "@/components/ui/photo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="grid flex-1 lg:grid-cols-2">
      <div className="flex flex-col px-5 py-8 sm:px-10">
        <Logo />
        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-[420px]">{children}</div>
        </div>
      </div>
      <div className="hidden bg-linen p-4 lg:block">
        <Photo
          src="/photos/course-noir-blanc.jpg"
          className="h-full min-h-[600px] w-full"
          alt="Une coureuse en pleine course, en noir et blanc"
          sizes="50vw"
          priority
        />
      </div>
    </main>
  );
}
