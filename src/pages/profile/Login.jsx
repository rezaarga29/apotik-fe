"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, Lock, User, Heart, Shield } from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/users/login`,
        {
          username,
          password,
        }
      );

      console.log("[v0] Login successful:", response.data);

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }
      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }

      await Swal.fire({
        icon: "success",
        title: "Login Berhasil!",
        text: "Selamat datang di Sistem Apotek",
        confirmButtonColor: "#059669",
        timer: 2000,
        timerProgressBar: true,
      });

      navigate("/");
    } catch (err) {
      console.log("[v0] Login error:", err);

      await Swal.fire({
        icon: "error",
        title: "Login Gagal",
        text:
          err.response?.data?.message || "Periksa username dan password Anda.",
        confirmButtonColor: "#059669",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Heart className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-emerald-800">Sistem Apotek</h1>
          <p className="text-emerald-600">Masuk ke sistem manajemen apotek</p>
        </div>

        <Card className="border-emerald-200 bg-white/80 backdrop-blur-sm shadow-2xl">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-emerald-600" />
              <CardTitle className="text-2xl text-center text-emerald-800">
                Login Apotek
              </CardTitle>
            </div>
            <CardDescription className="text-center text-emerald-600">
              Masukkan kredensial Anda untuk mengakses sistem
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="username"
                  className="text-emerald-700 font-medium"
                >
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-emerald-500" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Masukkan username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 bg-white border-emerald-200 text-emerald-800 placeholder:text-emerald-400 focus:ring-emerald-500 focus:border-emerald-500"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-emerald-700 font-medium"
                >
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-emerald-500" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 bg-white border-emerald-200 text-emerald-800 placeholder:text-emerald-400 focus:ring-emerald-500 focus:border-emerald-500"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  "Masuk ke Sistem"
                )}
              </Button>
            </form>

            <div className="mt-6 text-center space-y-2">
              <p className="text-sm text-emerald-600">
                Lupa password?{" "}
                <button className="text-emerald-700 hover:underline font-medium">
                  Reset di sini
                </button>
              </p>
              <p className="text-sm text-emerald-600">
                Butuh bantuan?{" "}
                <button className="text-emerald-700 hover:underline font-medium">
                  Hubungi Admin
                </button>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <p className="text-xs text-emerald-600">
            Sistem Apotek v1.0 - Terpercaya & Aman
          </p>
        </div>
      </div>
    </div>
  );
}
