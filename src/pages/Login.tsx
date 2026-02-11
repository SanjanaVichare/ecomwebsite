import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {

    const nav = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const submit = async (e: any) => {
        e.preventDefault();

        try {

            const res = await API.post("/login", form);

            localStorage.setItem("token", res.data.token);

            alert("Login successful");

            nav("/products");

        } catch {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">

            <form
                onSubmit={submit}
                className="border p-8 w-96 space-y-4"
            >

                <h2 className="text-2xl text-center">
                    Login
                </h2>

                <input
                    placeholder="Email"
                    className="border p-2 w-full"
                    value={form.email}
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="border p-2 w-full"
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />

                <button className="bg-black text-white w-full p-2">
                    Login
                </button>

            </form>

        </div>
    );
}
