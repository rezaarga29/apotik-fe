"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Pill,
  Package,
  Activity,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Star,
  Heart,
} from "lucide-react";

function BerandaUser() {
  const [data, setData] = useState({
    obats: [],
    transaksiUser: [],
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchBeranda = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(`${import.meta.env.VITE_API_URL}/beranda`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setMessage(res.data?.message || "");
        console.log(res.data);
        setData({
          obats: res.data?.data?.obats || [],
          transaksiUser: res.data?.data?.transaksiUser || [],
        });
      } catch (err) {
        console.error("Gagal fetch data beranda user:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBeranda();
  }, []);

  const getStockStatus = (stock) => {
    if (!stock || stock <= 0)
      return {
        status: "habis",
        variant: "destructive",
        icon: XCircle,
        color: "from-red-500 to-red-600",
      };
    if (stock <= 10)
      return {
        status: "terbatas",
        variant: "secondary",
        icon: AlertTriangle,
        color: "from-amber-500 to-orange-500",
      };
    return {
      status: "tersedia",
      variant: "default",
      icon: CheckCircle,
      color: "from-green-500 to-emerald-500",
    };
  };

  const getTransactionStatus = (status) => {
    const statusMap = {
      pending: {
        variant: "secondary",
        icon: Clock,
        color: "from-blue-500 to-indigo-500",
      },
      completed: {
        variant: "default",
        icon: CheckCircle,
        color: "from-green-500 to-emerald-500",
      },
      cancelled: {
        variant: "destructive",
        icon: XCircle,
        color: "from-red-500 to-red-600",
      },
    };
    return (
      statusMap[status?.toLowerCase()] || {
        variant: "secondary",
        icon: Activity,
        color: "from-gray-500 to-gray-600",
      }
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-bounce">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-full">
              <Pill className="h-12 w-12 text-white" />
            </div>
          </div>
          <p className="text-lg font-medium bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Memuat data apotik...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 via-blue-50 to-teal-50">
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-teal-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-48 translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32"></div>

        <div className="container mx-auto px-6 py-16 relative z-10">
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-6 mb-6">
              <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
                <Pill className="h-10 w-10 text-white" />
              </div>
              <div>
                <h1 className="text-5xl font-bold text-white text-balance mb-2">
                  Beranda Apotik
                </h1>
                <p className="text-xl text-white/90 text-pretty">
                  ✨ Selamat datang di sistem manajemen apotik yang modern
                </p>
              </div>
            </div>
            {message && (
              <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl p-6 mt-8">
                <p className="text-white font-medium text-lg">{message}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 space-y-16">
        <section className="animate-fade-in-up">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-full mb-4">
              <Package className="h-6 w-6" />
              <h2 className="text-2xl font-bold">Inventori Obat</h2>
            </div>
            <p className="text-gray-600 text-lg">
              Koleksi obat-obatan berkualitas untuk kesehatan Anda
            </p>
          </div>

          {data.obats.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.obats.map((obat, index) => {
                const stockAmount = obat.stok?.[0]?.jumlah ?? 0;
                const stockStatus = getStockStatus(stockAmount);
                const StatusIcon = stockStatus.icon;

                const cardColors = [
                  "from-blue-400 to-purple-500",
                  "from-green-400 to-teal-500",
                  "from-pink-400 to-rose-500",
                  "from-orange-400 to-red-500",
                  "from-indigo-400 to-blue-500",
                  "from-teal-400 to-green-500",
                ];
                const cardColor = cardColors[index % cardColors.length];

                return (
                  <Card
                    key={obat.id}
                    className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 overflow-hidden bg-white/80 backdrop-blur-sm"
                  >
                    <div className={`h-2 bg-gradient-to-r ${cardColor}`}></div>
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors">
                          {obat.nama}
                        </CardTitle>
                        <div
                          className={`p-2 bg-gradient-to-r ${stockStatus.color} rounded-full`}
                        >
                          <StatusIcon className="h-5 w-5 text-white" />
                        </div>
                      </div>
                      <Badge className="w-fit text-sm bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-0">
                        {obat.kategori?.nama || "Umum"}
                      </Badge>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                        <span className="text-sm font-medium text-gray-700">
                          💰 Harga
                        </span>
                        <span className="font-bold text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                          {formatCurrency(obat.harga)}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                        <span className="text-sm font-medium text-gray-700">
                          📦 Stok
                        </span>
                        <Badge
                          className={`font-bold text-white bg-gradient-to-r ${stockStatus.color} border-0 px-4 py-2`}
                        >
                          {stockAmount} unit
                        </Badge>
                      </div>

                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl">
                        <span className="text-sm font-medium text-gray-700">
                          📅 Kedaluwarsa
                        </span>
                        <span className="text-sm font-bold text-orange-600">
                          {formatDate(obat.stok?.[0]?.expired)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 border-0">
              <CardContent>
                <div className="bg-gradient-to-r from-gray-400 to-gray-500 p-6 rounded-full w-fit mx-auto mb-6">
                  <Package className="h-16 w-16 text-white" />
                </div>
                <p className="text-xl font-semibold text-gray-600 mb-2">
                  Tidak ada data obat tersedia
                </p>
                <p className="text-gray-500">Data obat akan muncul di sini</p>
              </CardContent>
            </Card>
          )}
        </section>

        <section className="animate-fade-in-up">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-3 rounded-full mb-4">
              <Activity className="h-6 w-6" />
              <h2 className="text-2xl font-bold">Riwayat Transaksi</h2>
            </div>
            <p className="text-gray-600 text-lg">
              Pantau semua aktivitas pembelian obat Anda
            </p>
          </div>

          {data.transaksiUser.length > 0 ? (
            <div className="space-y-6">
              {data.transaksiUser.map((transaksi, index) => {
                const statusInfo = getTransactionStatus(transaksi.status);
                const StatusIcon = statusInfo.icon;

                const isEven = index % 2 === 0;
                const gradientBg = isEven
                  ? "from-purple-50 via-pink-50 to-rose-50"
                  : "from-blue-50 via-indigo-50 to-purple-50";

                return (
                  <Card
                    key={transaksi.id}
                    className={`hover:shadow-xl transition-all duration-500 border-0 bg-gradient-to-r ${gradientBg} overflow-hidden`}
                  >
                    <div
                      className={`h-1 bg-gradient-to-r ${statusInfo.color}`}
                    ></div>
                    <CardHeader className="pb-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div
                            className={`p-3 bg-gradient-to-r ${statusInfo.color} rounded-full`}
                          >
                            <StatusIcon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-xl font-bold text-gray-800">
                              🧾 Transaksi #{transaksi.id}
                            </CardTitle>
                            <p className="text-sm text-gray-600 mt-1 font-medium">
                              📅 {formatDate(transaksi.created_at)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={`mb-3 font-bold text-white bg-gradient-to-r ${statusInfo.color} border-0 px-4 py-2`}
                          >
                            {transaksi.status}
                          </Badge>
                          <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                            {formatCurrency(transaksi.total)}
                          </p>
                        </div>
                      </div>
                    </CardHeader>

                    {transaksi.detail && transaksi.detail.length > 0 && (
                      <CardContent className="pt-0">
                        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/50">
                          <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <Star className="h-5 w-5 text-yellow-500" />
                            Detail Pembelian:
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {transaksi.detail.map((detail, detailIndex) => (
                              <div
                                key={detail.id}
                                className="flex justify-between items-center p-4 bg-white/80 rounded-lg border border-white/50"
                              >
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
                                  <span className="font-medium text-gray-800">
                                    {detail.obat?.nama ||
                                      "Obat tidak diketahui"}
                                  </span>
                                </div>
                                <span className="font-bold text-purple-600">
                                  {detail.jumlah} ×{" "}
                                  {formatCurrency(detail.harga)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="text-center py-16 bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50 border-0">
              <CardContent>
                <div className="bg-gradient-to-r from-orange-400 to-pink-500 p-6 rounded-full w-fit mx-auto mb-6">
                  <Activity className="h-16 w-16 text-white" />
                </div>
                <p className="text-xl font-semibold text-gray-700 mb-2">
                  Belum ada riwayat transaksi
                </p>
                <p className="text-gray-600 mb-4">
                  Transaksi Anda akan muncul di sini setelah melakukan pembelian
                </p>
                <div className="flex items-center justify-center gap-2 text-pink-500">
                  <Heart className="h-5 w-5" />
                  <span className="font-medium">
                    Mulai berbelanja sekarang!
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </section>
      </div>
    </div>
  );
}

export default BerandaUser;
