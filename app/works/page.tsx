import Navbar from "../components/Navbar";
import WorksSection from "../components/WorksSection";
import Footer from "../components/Footer";

export default function WorksPage() {
    return (
        <div
            className="min-h-screen font-poppins text-pink-200 relative"
            style={{
                backgroundImage: "url('https://i.pinimg.com/1200x/18/0f/37/180f37f9d241985c23cee550893ea4ec.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Full black overlay */}
            <div className="bg-black/80 min-h-screen">
                <Navbar />

                <main className="px-6 py-16">
                    {/* Works Section */}
                    <WorksSection />
                </main>

                <Footer />
            </div>
        </div>
    );
}


