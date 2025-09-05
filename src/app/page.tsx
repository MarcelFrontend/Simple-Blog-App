import Hero from "@/components/main/Hero";
import BlogStats from "@/components/main/BlogStats";

export default async function Home() {

  return (
    <>
      <div className='flex items-center flex-col gap-10 max-lg:px-[4%]'>
        <Hero />
        <BlogStats />
      </div>
    </>
  );
}
