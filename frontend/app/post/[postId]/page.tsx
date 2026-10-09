'use client'

import IPost from '@/interfaces/post-interface'

export default function PostItem({postId, image, title, description, countDownloads, countPurchases, onAddToCart}: IPost) {
  return (
    <div>
      postId: {postId}, image: {image}, title: {title}, description: {description}, countDownloads: {countDownloads}, countPurchases: {countPurchases}
    </div>
  )
}
