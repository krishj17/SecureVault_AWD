import Navbar from "./Navbar";

function Layout({ children }) {
    return (
        <div className="page min-h-screen">
            <div className="ambient-glow top-[-150px] left-[-150px]" />
            <Navbar />

            <main>
                {children}
            </main>
        </div>
    );
}

export default Layout;