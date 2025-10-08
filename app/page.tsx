export default function Home() {
  return (
    <main className="px-5 py-10 space-y-5 ">
      <div className=" lg:flex justify-between items-center">
        <div className=" space-y-5">
          <p className="text-2xl font-normal hidden md:block">
            Your go-to platform for 3D printing files
          </p>
          <h1 className="text-4xl font-bold ">
            Discover what’s possible with 3D printing
          </h1>
          <p className="text-2xl font-normal">
            Join our community of creators and explore a vast library of
            user-submitted models.
          </p>
          <button className="w-48 h-12 border-2 p-3 mb-5">Browse models</button>
        </div>
        <img src="/hero-image.png" alt="" />
      </div>
    </main>
  );
}
