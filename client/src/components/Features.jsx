function Features() {
  return (
    <section className="grid md:grid-cols-3 gap-10 px-10 py-20">

      <div className="p-6 rounded-xl bg-white/5 backdrop-blur-lg">
        <h2 className="text-xl font-bold mb-3 text-cyan-400">
          Fast
        </h2>
        <p className="text-gray-400">
          Powered by modern web technologies.
        </p>
      </div>

      <div className="p-6 rounded-xl bg-white/5 backdrop-blur-lg">
        <h2 className="text-xl font-bold mb-3 text-cyan-400">
          Secure
        </h2>
        <p className="text-gray-400">
          Built with best security practices.
        </p>
      </div>

      <div className="p-6 rounded-xl bg-white/5 backdrop-blur-lg">
        <h2 className="text-xl font-bold mb-3 text-cyan-400">
          Scalable
        </h2>
        <p className="text-gray-400">
          Designed to grow with your business.
        </p>
      </div>

    </section>
  )
}

export default Features