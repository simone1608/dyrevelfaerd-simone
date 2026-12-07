import AdoptBanner from "../../components/AdoptBanner";
import EmergencyBanner from "../../components/EmergencyBanner";
import Newsletter from "../../components/Newsletter";

export default function Volunteer() {
    return (
        <main className="volunteer">
            <EmergencyBanner />
            {/* Volunteer content goes here */}
            <Newsletter />
            <AdoptBanner />
        </main>
    );
}