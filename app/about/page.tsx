export default function AboutPage() {
  return (
    <main>
      <section className="px-5 ">
        <div className=" md:flex justify-around items-center">
          <div className="flex-1">
            <img src="/about-image.png" alt="" />
          </div>
          <div className="flex-1 space-y-3 pb-5">
            <p className="text-base font-medium">About printforge</p>
            <h1 className="text-4xl font-bold ">Empowering makers worldwide</h1>
            <p className="text-2xl font-normal">
              Founded in 2023, PrintForge has quickly become the go-to platform
              for 3D printing enthusiasts, makers, and professional designers to
              share and discover amazing STL files for 3D printing. <br /> Our
              mission is to foster a vibrant community where creativity meets
              technology, enabling anyone to bring their ideas to life through
              3D printing.
            </p>
          </div>
        </div>

        <hr />

        <div className=" space-y-5 py-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <div className="flex items-center">
              <img src="/Stack.png" alt="" />
              <h2 className="text-2xl font-bold">100K+ Models</h2>
            </div>
            <p className="text-base font-normal">
              Access our vast library of community-created 3D models, from
              practical tools to artistic creations.
            </p>
          </div>
          <div>
            <div className="flex items-center">
              <img src="/GlobeSimple.png" alt="" />
              <h2 className="text-2xl font-bold">Active Community</h2>
            </div>
            <p className="text-base font-normal">
              Join thousands of makers who share tips, provide feedback, and
              collaborate on projects.
            </p>
          </div>
          <div>
            <div className="flex items-center">
              <img src="/Flag.png" alt="" />
              <h2 className="text-2xl font-bold">Free to Use</h2>
            </div>
            <p className="text-base font-normal">
              Most models are free to download, with optional premium features
              for power users.
            </p>
          </div>
        </div>

        <hr />

        <div className=" space-y-5 py-5 text-wrap px-40">
          <h2 className="text-4xl font-bold">Our vision</h2>
          <p className="text-2xl font-normal">
            At PrintForge, we believe that 3D printing is revolutionizing the
            way we create, prototype, and manufacture. Our platform serves as a
            bridge between designers and makers, enabling the sharing of
            knowledge and creativity that pushes the boundaries of what's
            possible with 3D printing.
          </p>
          <p className="text-2xl font-normal">
            Whether you're a hobbyist looking for your next weekend project, an
            educator seeking teaching materials, or a professional designer
            wanting to share your creations, PrintForge provides the tools and
            community to support your journey in 3D printing.
          </p>
        </div>
      </section>
    </main>
  );
}
