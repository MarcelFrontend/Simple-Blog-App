import PostEl from "@/components/posts/Post";
import { Post } from "@prisma/client";

type SearchProp =
    | { cat: string; filter: null }
    | { filter: string; cat: null };

async function getPosts(searchBy: string, searchValue: string) {
    const response = await fetch(`http://localhost:3000/api/posts?${searchBy}=${searchValue}`, {
        cache: "no-store"
    });

    if (!response.ok) {
        throw new Error("Failed while fetching category posts");
    }

    return response.json();
}

export default async function Page({ searchParams }: { searchParams: SearchProp }) {
    const { cat, filter } = await searchParams;

    const { posts } = cat ? await getPosts("cat", cat) : filter ? await getPosts("filter", filter) : [];

    return (
        <section className='flex items-center justify-center flex-col gap-20 pt-5 lg:pt-10'>
            {cat && (
                <span className='font-black text-2xl text-orange-600'>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </span>
            )}
            {posts.length > 0 ? (
                <ul className='w-11/12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-10'>
                    {posts.map((post: Post) => (
                        <PostEl extraStyles={""} key={post.id} post={post} />
                    ))}
                </ul>
            ) : (
                <div>No posts found</div>
            )}
        </section>
    );
}
