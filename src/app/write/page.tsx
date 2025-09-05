"use client"

import { useCallback, useState } from "react";
import { EditorState, convertToRaw } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Home() {
  // const [file, setFile] = useState(null);
  const [postContent, setPostContent] = useState<string>();
  const [editorState, setEditorState] = useState(EditorState.createEmpty());
  const [title, setTitle] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [imgFile, setImgFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false)

  const { status } = useSession();
  const router = useRouter()

  const handleEditorChange = useCallback((state: { getCurrentContent: () => any; }) => {
    setEditorState(state);
    const rawContentState = convertToRaw(state.getCurrentContent());

    setPostContent(JSON.stringify(rawContentState.blocks));
  }, []);

  const slugify = (str: string) =>
    str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");


  if (status === "loading") return <div className='absolute left-1/2 -translate-x-1/2 top-1/3 -translate-y-1/2'>Loading...</div>

  if (status === "unauthenticated") {
    router.push("/login")
  }

  async function handleSubmit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault()
    setSending(true)
    const fd = new FormData();
    fd.append("title", title);
    fd.append("desc", postContent!);
    fd.append("slug", slugify(title));
    fd.append("catSlug", catSlug || "culture");
    if (imgFile) fd.append("img", imgFile);

    const sendPost = await fetch("http://localhost:3000/api/posts", {
      method: "POST",
      body: fd,
    });

    if (sendPost.status === 200) {
      const data = await sendPost.json()
      router.push(`/posts/${data.slug}`)
    }
    setSending(false)
  }

  return (
    <section className='w-screen lg:w-[55%] px-[4%]'>
      <div className='flex flex-col gap-5 bg-gray-800 p-5 rounded-lg max-lg:mt-10 pt-10'>
        <div className='relative flex justify-center'>
          <label className='absolute -top-6 left-1.5 select-none' htmlFor="postTitle">
            Post title:
          </label>
          <input
            name="postTitle"
            id="postTitle"
            className='w-11/12 border border-gray-400 rounded-sm max-md:ml-1 py-1 px-3'
            type="text"
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className='flex items-start sm:items-center sm:justify-between max-sm:flex-col gap-5'>
          <select onChange={(e) => setCatSlug(e.target.value)}>
            <option selected disabled value="">Choose category</option>
            <option value="style">style</option>
            <option value="fashion">fashion</option>
            <option value="food">food</option>
            <option value="culture">culture</option>
            <option value="travel">travel</option>
            <option value="coding">coding</option>
          </select>
          <div className='flex items-center gap-3'>
            <label
              className={`${imgFile ? "bg-green-600 hover:bg-green-700 active:bg-green-500" : "bg-blue-700 hover:bg-blue-600 active:bg-blue-800"} transition-colors duration-150 px-3 py-1.5 rounded-lg cursor-pointer`}
              htmlFor="imgFile">
              {imgFile ? "Change image" : "Select image"}
            </label>
            <input onChange={(e) => setImgFile(e.target.files![0])} className='hidden' id="imgFile" type="file" accept="image/png, image/jpg, image/svg" />
            <span>{imgFile?.name ? imgFile?.name : "No image selected"}</span>
          </div>
        </div>
        <div className='max-h-82 flex flex-col overflow-y-auto'>
          <Editor
            editorState={editorState}
            onEditorStateChange={handleEditorChange}
            toolbar={{
              inline: { inDropdown: true },
              list: { inDropdown: true },
              textAlign: { inDropdown: true },
              link: { inDropdown: true },
              history: { inDropdown: true },
            }}
          />
        </div>
        <button onClick={handleSubmit} disabled={!title || !catSlug || !postContent || !imgFile || sending}
          className={`px-4 py-1 rounded-md bg-green-600 cursor-pointer 
                  ${((title || catSlug || postContent) && !sending) && "hover:scale-105 active:scale-95 transition-transform duration-150"}
                  disabled:opacity-75 disabled:cursor-not-allowed ${sending && "bg-yellow-500"}`} >
          {sending ? "Sending" : "Publish"}
        </button>
      </div>
    </section>
  )
}
