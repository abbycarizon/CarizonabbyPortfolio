import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
    return (
        <div
            className="min-h-screen font-poppins text-pink-200 relative"
            style={{
                backgroundImage: "url('https://i.pinimg.com/736x/49/62/62/49626260b6473d7662873afa50998885.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="bg-black/80 min-h-screen">
                <Navbar />

                <main className="px-6 py-20 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-shrink-0">
                        <img
                            src="/IMG_8769 (1).JPG"
                            alt="Abigail Carizon"
                            className="w-48 h-48 rounded-full border-4 border-pink-200 shadow-lg object-cover"
                        />
                    </div>

                    <div>
                        <h1 className="text-4xl font-bold mb-6 drop-shadow-md">
                            About Me
                        </h1>

                        <p className="text-pink-100/80 text-lg leading-relaxed mb-4">
                            Hi, I’m Abigail Carizon, a digital artist and multimedia creator based in Pasong Tamo, Quezon City.
                            I’m a 4th-year BSEMC-DAT student and 21 years old.
                            I specialize in creating art that blends striking visuals with powerful emotions, bringing stories to life through every piece.
                        </p>

                        <p className="text-pink-100/80 text-lg leading-relaxed">
                            My skills include Video Editing, Digital Illustration, 3D Modeling,
                            Logo Design, and Photo Editing. I strive to bring creativity and emotion
                            into every project I work on.
                        </p>
                    </div>
                </main>

                <Footer />
            </div>
        </div>
    );
}


