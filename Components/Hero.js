import Image from "next/image";

export default function Hero() {
    return (
        <div>
            <Image src="/profile.jpg" width={200} height={200} alt="profile" />
            <h1>Hi, I'm Udeme</h1>
            <p>Frontend Dev | React | Next.js</p>
        </div>
    );
}