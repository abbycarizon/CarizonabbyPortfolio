import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
    return (
        <div
            className="min-h-screen font-poppins text-pink-200 relative"
            style={{
                backgroundImage: "url('https://i.pinimg.com/736x/49/62/62/49626260b6473d7662873afa50998885.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Dark overlay to make text readable */}
            <div className="bg-black/80 min-h-screen">
                <Navbar />

                <main className="px-6 py-20 max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold mb-6 text-pink-200 drop-shadow-md">
                        Contact Me
                    </h1>

                    <p className="text-pink-100/80 text-lg leading-relaxed mb-8">
                        I’d love to hear from you! Whether you want to collaborate on a project,
                        inquire about my services, or just say hi, feel free to reach out.
                    </p>

                    <form className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder="Enter Your Name"
                            className="p-3 rounded-xl bg-black/80 border border-pink-200/50 text-pink-100/80 focus:outline-none focus:border-pink-300"
                        />
                        <input
                            type="email"
                            placeholder="Enter Your Email"
                            className="p-3 rounded-xl bg-black/80 border border-pink-200/50 text-pink-100/80 focus:outline-none focus:border-pink-300"
                        />
                        <textarea
                            placeholder="Message"
                            className="p-3 rounded-xl bg-black/80 border border-pink-200/50 text-pink-100/80 focus:outline-none focus:border-pink-300"
                            rows={6}
                        />
                        <button
                            type="submit"
                            className="bg-pink-200 text-black font-bold py-3 rounded-xl hover:bg-pink-300 transition"
                        >
                            Send Message
                        </button>
                    </form>
                </main>

                <Footer />
            </div>
        </div>
    );
}

