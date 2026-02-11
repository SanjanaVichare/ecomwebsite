import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {
    return (
        <div className="flex min-h-screen">

            {/* SIDEBAR */}
            <div className="w-64 bg-black text-white p-6">

                <h2 className="text-xl font-bold mb-8">
                    Admin Panel
                </h2>

                <nav className="space-y-4">

                    <Link
                        to="/admin/add"
                        className="block hover:opacity-70"
                    >
                        ➕ Add Inventory
                    </Link>

                    <Link
                        to="/admin/inventory"
                        className="block hover:opacity-70"
                    >
                        📦 View Inventory
                    </Link>

                    <Link
                        to="/admin/orders"
                        className="block hover:opacity-70"
                    >
                        🧾 View Orders
                    </Link>

                </nav>
            </div>

            {/* MAIN CONTENT */}
            <div className="flex-1 p-8 bg-gray-50">

                <Outlet />

            </div>

        </div>
    );
}
