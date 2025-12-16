import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Welcome to my diet tracker!</h1>
      <ul>
        <li><Link href="/meals">Log your meals</Link></li>
        <li> Track your calories</li>
      </ul>
    </>
  );
}
