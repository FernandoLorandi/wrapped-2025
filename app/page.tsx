import HomePage from "@/components/sections/home-page";
import SquadStats from "@/components/sections/squad-stats";

export default function Home() {
  return (
      <main className="flex min-h-screen items-center justify-center bg-[#2f2034] font-sans dark:bg-black">
          <div className="flex min-h-screen w-full flex-col content-center p-10 dark:bg-black sm:items-start">
              <HomePage />
              <SquadStats />
          </div>
      </main>

  );
}
