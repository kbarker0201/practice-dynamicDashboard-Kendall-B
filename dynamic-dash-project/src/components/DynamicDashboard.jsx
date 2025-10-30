
let isPremiumUser = true;
const memberMessage = <p>{isPremiumUser ? "Thank you for being a Premium member!"
     : "Upgrade to premium to enjoy exclusive features."}</p>;

function DynamicDashboard() {

    return (
        <h2 style={{fontSize: '20px'}}>{memberMessage}</h2>
    );
}

export default DynamicDashboard;