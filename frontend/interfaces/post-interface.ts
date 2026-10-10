export default interface IPost {
  postId: number;
  image: string;
  title: string;
  description: string;
  countDownloads: number;
  countPurchases: number;
  onAddToCart?: (id: number) => void;
}
