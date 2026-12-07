import AdoptBanner from "../../components/AdoptBanner";
import EmergencyBanner from "../../components/EmergencyBanner";
import Newsletter from "../../components/Newsletter";

export default function Adopt() {
    return (
        <main className="adopt">
            <AdoptBanner />
            {/* Animal overview goes here */}
            <Newsletter />
            <EmergencyBanner />
        </main>
    );
}