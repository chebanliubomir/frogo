import React from 'react'

interface IPost {
  postId: number;
  image: string;
  title: string;
  description: string;
  countDownloads: number;
  countPurchases: number;
  onAddToCart?: (id: number) => void;
}

export default function PostItem({postId, image, title, description, countDownloads, countPurchases, onAddToCart}: IPost) {
  return (
    <div>PostItem</div>
  )
}
