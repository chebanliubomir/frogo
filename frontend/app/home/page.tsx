import Post from "@/components/Post/post";

export default function HomePage() {
  return (
    <>
      <div className="mt-5 mx-20 grid grid-cols-4 gap-5 items-center justify-items-center">
        <Post
          postId={1}
          image="https://dummyimage.com/1920x1080/461901/ffffff.jpg"
          title="test post title"
          description="test post description"
          countDownloads={0}
          countPurchases={0}
        />
        <Post
          postId={2}
          image="https://dummyimage.com/1920x1080/461901/ffffff.jpg"
          title="test post title"
          description="test post description"
          countDownloads={0}
          countPurchases={0}
        />
        <Post
          postId={3}
          image="https://dummyimage.com/1920x1080/461901/ffffff.jpg"
          title="test post title"
          description="test post description"
          countDownloads={0}
          countPurchases={0}
        />
        <Post
          postId={4}
          image="https://dummyimage.com/1920x1080/461901/ffffff.jpg"
          title="test post title"
          description="test post description"
          countDownloads={0}
          countPurchases={0}
        />
      </div>
    </>
  )
}
