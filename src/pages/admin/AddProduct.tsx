import { useState } from "react";
import API from "../../api";

export default function AddProduct() {
    const [form, setForm] = useState({
        name: "",
        price: "",
        image: "",
        colors: [],
        sizes: [],
        stock: "",
        supplier: "",
        category: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Predefined options for dropdowns
    const colorOptions = [
        "Black",
        "White",
        "Red",
        "Blue",
        "Green",
        "Yellow",
        "Orange",
        "Purple",
        "Pink",
        "Gray",
        "Brown",
        "Beige",
    ];

    const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

    const categoryOptions = [
        "Clothing",
        "Shoes",
        "Accessories",
        "Electronics",
        "Home & Garden",
        "Sports & Outdoors",
    ];

    const supplierOptions = [
        "Supplier A",
        "Supplier B",
        "Supplier C",
        "Supplier D",
        "Supplier E",
    ];

    const submit = async (e: any) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await API.post("/admin/product", {
                name: form.name,
                price: Number(form.price),
                image: form.image,
                colors: form.colors,
                sizes: form.sizes,
                stock: Number(form.stock),
                supplier: form.supplier,
                category: form.category,
            });

            alert("Product Added Successfully!");

            setForm({
                name: "",
                price: "",
                image: "",
                colors: [],
                sizes: [],
                stock: "",
                supplier: "",
                category: "",
            });
        } catch (err) {
            setError("Failed to add product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const toggleArrayValue = (field: "colors" | "sizes", value: string) => {
        const currentArray = form[field];
        if (currentArray.includes(value)) {
            setForm({
                ...form,
                [field]: currentArray.filter((item) => item !== value),
            });
        } else {
            setForm({ ...form, [field]: [...currentArray, value] });
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl mb-6 font-semibold">Add Inventory</h1>

            <form onSubmit={submit} className="grid grid-cols-2 gap-4 max-w-xl">
                {/* Product Name */}
                <div className="flex flex-col col-span-2">
                    <label className="text-sm font-medium mb-1 text-gray-700">
                        Product Name *
                    </label>
                    <input
                        type="text"
                        placeholder="Enter product name"
                        className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />
                </div>

                {/* Category Dropdown */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium mb-1 text-gray-700">
                        Category *
                    </label>
                    <select
                        className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent bg-white"
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        required
                    >
                        <option value="">Select category</option>
                        {categoryOptions.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Price */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium mb-1 text-gray-700">
                        Price *
                    </label>
                    <input
                        type="number"
                        placeholder="0.00"
                        step="0.01"
                        className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        required
                    />
                </div>

                {/* Image URL */}
                <div className="flex flex-col col-span-2">
                    <label className="text-sm font-medium mb-1 text-gray-700">
                        Image URL *
                    </label>
                    <input
                        type="url"
                        placeholder="https://example.com/image.jpg"
                        className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                        value={form.image}
                        onChange={(e) => setForm({ ...form, image: e.target.value })}
                        required
                    />
                </div>

                {/* Colors - Multi-select checkboxes */}
                <div className="flex flex-col col-span-2">
                    <label className="text-sm font-medium mb-2 text-gray-700">
                        Colors * (Select at least one)
                    </label>
                    <div className="border border-gray-300 rounded p-3 grid grid-cols-3 gap-2 max-h-40 overflow-y-auto bg-gray-50">
                        {colorOptions.map((color) => (
                            <label
                                key={color}
                                className="flex items-center space-x-2 cursor-pointer hover:bg-gray-100 p-1 rounded"
                            >
                                <input
                                    type="checkbox"
                                    checked={form.colors.includes(color)}
                                    onChange={() => toggleArrayValue("colors", color)}
                                    className="w-4 h-4"
                                />
                                <span className="text-sm">{color}</span>
                            </label>
                        ))}
                    </div>
                    {form.colors.length > 0 && (
                        <div className="text-xs text-gray-600 mt-1">
                            Selected: {form.colors.join(", ")}
                        </div>
                    )}
                </div>

                {/* Sizes - Multi-select checkboxes */}
                <div className="flex flex-col col-span-2">
                    <label className="text-sm font-medium mb-2 text-gray-700">
                        Sizes * (Select at least one)
                    </label>
                    <div className="border border-gray-300 rounded p-3 flex gap-2 flex-wrap bg-gray-50">
                        {sizeOptions.map((size) => (
                            <label
                                key={size}
                                className="flex items-center space-x-2 cursor-pointer hover:bg-gray-100 p-2 rounded border border-gray-200 bg-white"
                            >
                                <input
                                    type="checkbox"
                                    checked={form.sizes.includes(size)}
                                    onChange={() => toggleArrayValue("sizes", size)}
                                    className="w-4 h-4"
                                />
                                <span className="text-sm font-medium">{size}</span>
                            </label>
                        ))}
                    </div>
                    {form.sizes.length > 0 && (
                        <div className="text-xs text-gray-600 mt-1">
                            Selected: {form.sizes.join(", ")}
                        </div>
                    )}
                </div>

                {/* Stock */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium mb-1 text-gray-700">
                        Stock Quantity *
                    </label>
                    <input
                        type="number"
                        placeholder="0"
                        min="0"
                        className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                        value={form.stock}
                        onChange={(e) => setForm({ ...form, stock: e.target.value })}
                        required
                    />
                </div>

                {/* Supplier Dropdown */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium mb-1 text-gray-700">
                        Supplier *
                    </label>
                    <select
                        className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent bg-white"
                        value={form.supplier}
                        onChange={(e) => setForm({ ...form, supplier: e.target.value })}
                        required
                    >
                        <option value="">Select supplier</option>
                        {supplierOptions.map((supplier) => (
                            <option key={supplier} value={supplier}>
                                {supplier}
                            </option>
                        ))}
                    </select>
                </div>

                {error && (
                    <div className="col-span-2 bg-red-50 border border-red-200 text-red-700 p-3 rounded">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading || form.colors.length === 0 || form.sizes.length === 0}
                    className="bg-black text-white p-2 col-span-2 rounded hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
                >
                    {loading ? "Saving..." : "Save Product"}
                </button>
            </form>

            <p className="text-sm text-gray-500 mt-4">
                * Required fields
            </p>
        </div>
    );
}