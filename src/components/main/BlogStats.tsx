import PopularCategories from "./PopCat";
import RecentPosts from "./RecentPosts";
import PopularPosts from "./PopPosts";

export default function BlogStats() {

    return (
        <section className='lg:w-3/4 flex flex-col gap-6 lg:gap-20'>
            <PopularCategories />
            <PopularPosts />
            <RecentPosts />
        </section>
    )
}