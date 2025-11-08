import React from "react";

export default function FlipzWebsite() {
  return (
    <div className="min-h-screen font-sans bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#002366" }}>
              <span className="text-white font-bold">FZ</span>
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">Flipz Gymnastics</h1>
              <p className="text-sm text-gray-600">USA Gymnastics League • Certified Coaches</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#home" className="hover:underline">Home</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#classes" className="hover:underline">Classes</a>
            <a href="#team" className="hover:underline">Team</a>
            <a href="#contact" className="hover:underline">Contact</a>
            <a href="tel:8173081741" className="ml-4 inline-block px-4 py-2 rounded-md font-semibold" style={{ background: "#D4AF37", color: "#000" }}>Call: 817-308-1741</a>
          </nav>

          <div className="md:hidden">
            <a href="tel:8173081741" className="inline-block px-3 py-2 rounded-md font-semibold" style={{ background: "#002366", color: "#fff" }}>Call</a>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="bg-gradient-to-br from-[#002366] via-white to-transparent text-white py-16">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight" style={{ color: '#002366' }}>Flipz — Gymnastics for all ages</h2>
              <p className="mt-4 text-lg text-gray-700">Located in Bowling Green, Kentucky. We specialize in USA Gymnastics League training with certified coaches, focused on safety, skill progressions, and fun.</p>

              <div className="mt-6 flex gap-4">
                <a href="#classes" className="px-5 py-3 rounded-md font-semibold shadow" style={{ background: '#D4AF37' }}>View Classes</a>
                <a href="#contact" className="px-5 py-3 rounded-md font-semibold border-2" style={{ borderColor: '#002366', color: '#002366' }}>Contact Us</a>
              </div>

              <ul className="mt-6 space-y-2 text-sm text-gray-600">
                <li>• USA Gymnastics League programs</li>
                <li>• Certified, background-checked coaches</li>
                <li>• Classes for beginners through competitive levels</li>
                <li>• Team evaluations by request and evaluation only</li>
              </ul>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-md rounded-2xl shadow-lg overflow-hidden" style={{ border: '6px solid #002366' }}>
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold" style={{ color: '#002366' }}>Quick Contact</h3>
                  <p className="text-sm text-gray-600 mt-1">Questions? Call or text us.</p>

                  <div className="mt-4 space-y-3">
                    <div className="text-sm">
                      <strong>Phone:</strong>
                      <div className="mt-1"><a href="tel:8173081741" className="underline">817-308-1741</a></div>
                    </div>

                    <div className="text-sm">
                      <strong>Location:</strong>
                      <div className="mt-1">Bowling Green, Kentucky</div>
                    </div>

                    <div className="text-sm">
                      <strong>Email:</strong>
                      <div className="mt-1"><a href="mailto:flipz7338@gmail.com" className="underline">flipz7338@gmail.com</a></div>
                    </div>

                    <a href="#contact" className="block text-center mt-3 py-2 rounded-md font-semibold" style={{ background: '#002366', color: '#fff' }}>Get in Touch</a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section id="gallery" className="bg-gray-100 py-12">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h3 className="text-2xl font-bold mb-6" style={{ color: '#002366' }}>Gallery</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1,2,3,4,5,6].map((num) => (
                <div key={num} className="aspect-square bg-gray-300 rounded-lg shadow-sm flex items-center justify-center text-gray-600">
                  Image {num}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold" style={{ color: '#002366' }}>About Flipz</h3>
              <p className="mt-4 text-gray-700">Flipz is a gymnastics club in Bowling Green offering classes and league competition pathways. Our coaching staff are certified and focus on athlete development, safety, and sportsmanship. We welcome kids and teens at all skill levels — from beginners learning basic movement to athletes training for USA Gymnastics League meets.</p>

              <ul className="mt-4 space-y-2 text-gray-600">
                <li>• Certified coaches and background checks</li>
                <li>• Progressive skill curriculum</li>
                <li>• Small class sizes and individualized attention</li>
                <li>• Team evaluations available by request only</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h4 className="font-semibold">Our Coaches</h4>
              <p className="text-sm text-gray-600 mt-2">Experienced, certified coaches who prioritize safety and positive reinforcement.</p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 border rounded-lg">
                  <div className="font-bold">Coach Missy</div>
                  <div className="text-sm text-gray-600">Head Coach — USA Gymnastics Certified</div>
                </div>
                <div className="p-3 border rounded-lg">
                  <div className="font-bold">Coach Tara</div>
                  <div className="text-sm text-gray-600">Team Coach — Safety & Skills Specialist</div>
                </div>
              </div>

            </div>
          </div>
        </section>

        <section id="classes" className="bg-gray-100 py-12">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-2xl font-bold" style={{ color: '#002366' }}>Classes</h3>
            <p className="mt-2 text-gray-600">We run a range of classes for different ages and levels. Below are sample offerings — contact us for the current schedule.</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-lg shadow-sm">
                <h4 className="font-semibold">Recreational Classes</h4>
                <p className="text-sm text-gray-600 mt-2">Skill progressions for school-age children and teens.</p>
                <div className="mt-3 text-sm font-medium">Ages 5+</div>
              </div>

              <div className="bg-white p-5 rounded-lg shadow-sm">
                <h4 className="font-semibold">Competitive / League Training</h4>
                <p className="text-sm text-gray-600 mt-2">Structured training for athletes preparing for USA Gymnastics League meets.</p>
                <div className="mt-3 text-sm font-medium">By evaluation</div>
              </div>
            </div>

            <p className="mt-6 text-sm text-gray-600">Interested in joining a team? Team evaluations are by request and held by evaluation only. Please <a href="#contact" className="underline">contact us</a> to request an evaluation.</p>

          </div>
        </section>

        <section id="team" className="max-w-6xl mx-auto px-6 py-12">
          <h3 className="text-2xl font-bold" style={{ color: '#002366' }}>Team & Evaluations</h3>
          <p className="mt-3 text-gray-600">Flipz fields teams that participate in the USA Gymnastics League. Team placement is determined through evaluations. If you'd like your athlete evaluated, please contact us — evaluations are scheduled by request only.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">What to Expect</h4>
              <ul className="mt-3 list-disc list-inside text-gray-600">
                <li>Short skills assessment</li>
                <li>Coach feedback and recommended training path</li>
                <li>Evaluation results shared within 48 hours</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">Request an Evaluation</h4>
              <p className="text-sm text-gray-600 mt-2">To request an evaluation, call or text 817-308-1741 or send an email to <a href="mailto:flipz7338@gmail.com" className="underline">flipz7338@gmail.com</a>.</p>
              <a href="tel:8173081741" className="inline-block mt-4 px-4 py-2 rounded-md font-semibold" style={{ background: '#002366', color: '#fff' }}>Request Evaluation</a>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-gradient-to-t from-white to-transparent py-12">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
              <h3 className="text-2xl font-bold" style={{ color: '#002366' }}>Contact</h3>
              <p className="mt-3 text-gray-600">Questions about classes, scheduling, or evaluations? Get in touch.</p>

              <div className="mt-6 space-y-4 text-sm text-gray-700">
                <div>
                  <strong>Phone:</strong>
                  <div className="mt-1"><a href="tel:8173081741" className="underline">817-308-1741</a></div>
                </div>

                <div>
                  <strong>Location:</strong>
                  <div className="mt-1">Bowling Green, Kentucky</div>
                </div>

                <div>
                  <strong>Email:</strong>
                  <div className="mt-1"><a href="mailto:flipz7338@gmail.com" className="underline">flipz7338@gmail.com</a></div>
                </div>
              </div>
            </div>

            <div>
              <form className="bg-white p-6 rounded-lg shadow-sm">
                <label className="block text-sm font-medium">Your name</label>
                <input className="mt-1 w-full rounded-md border px-3 py-2" placeholder="Full name" />

                <label className="block text-sm font-medium mt-4">Phone or Email</label>
                <input className="mt-1 w-full rounded-md border px-3 py-2" placeholder="Phone or email" />

                <label className="block text-sm font-medium mt-4">Message</label>
                <textarea className="mt-1 w-full rounded-md border px-3 py-2" rows={4} placeholder="How can we help?" />

                <div className="mt-4 flex items-center gap-3">
                  <button type="button" className="px-4 py-2 rounded-md font-semibold" style={{ background: '#D4AF37' }}>Send Message</button>
                  <a href="tel:8173081741" className="text-sm underline">Or call: 817-308-1741</a>
                </div>
              </form>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-black text-white py-6 mt-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm">© {new Date().getFullYear()} Flipz Gymnastics — Bowling Green, KY</div>
          <div className="text-sm">Follow us on social media (placeholders)</div>
        </div>
      </footer>
    </div>
  );
}
