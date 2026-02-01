import ThemeChange from "@/components/themeChanger/themeChange";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 justify-center items-center h-screen dark:bg-black">
      <p className="text-black font-bold text-2xl tracking-wider font-mono dark:text-white">Theme Changer set up</p>
      <ThemeChange />
    </div>
  );
}
