"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Pill,
  ShoppingCart,
  Package,
  AlertTriangle,
  UserCheck,
  Truck,
} from "lucide-react";

function BerandaAdmin() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBeranda = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/beranda`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setData(res.data);
      } catch (err) {
        console.error("Gagal fetch data beranda:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBeranda();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">
            Tidak ada data tersedia
          </p>
        </div>
      </div>
    );
  }

  const { users, obats, pembelians, transaksis } = data.data;

  // Calculate statistics
  const totalUsers = users?.length || 0;
  const totalObats = obats?.length || 0;
  const totalPembelian =
    pembelians?.reduce((sum, p) => sum + (p.total || 0), 0) || 0;
  const totalTransaksi =
    transaksis?.reduce((sum, t) => sum + (t.total || 0), 0) || 0;
  const lowStockObats =
    obats?.filter((o) => (o.stok?.[0]?.jumlah || 0) < 10).length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent mb-2">
            Dashboard Admin Apotik
          </h1>
          <p className="text-lg text-gray-600">{data.message}</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">
                    Total Users
                  </p>
                  <p className="text-3xl font-bold">{totalUsers}</p>
                </div>
                <Users className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">
                    Total Obat
                  </p>
                  <p className="text-3xl font-bold">{totalObats}</p>
                </div>
                <Pill className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">
                    Pembelian
                  </p>
                  <p className="text-2xl font-bold">
                    Rp {totalPembelian.toLocaleString("id-ID")}
                  </p>
                </div>
                <Package className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">
                    Transaksi
                  </p>
                  <p className="text-2xl font-bold">
                    Rp {totalTransaksi.toLocaleString("id-ID")}
                  </p>
                </div>
                <ShoppingCart className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">
                    Stok Rendah
                  </p>
                  <p className="text-3xl font-bold">{lowStockObats}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Users Section */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Users className="h-6 w-6" />
              Manajemen Users
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-blue-100">
                    <th className="text-left p-3 font-semibold text-gray-700">
                      ID
                    </th>
                    <th className="text-left p-3 font-semibold text-gray-700">
                      Username
                    </th>
                    <th className="text-left p-3 font-semibold text-gray-700">
                      Email
                    </th>
                    <th className="text-left p-3 font-semibold text-gray-700">
                      Role
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users?.map((u, index) => (
                    <tr
                      key={u.id}
                      className={`hover:bg-blue-50 transition-colors ${
                        index % 2 === 0 ? "bg-gray-50" : "bg-white"
                      }`}
                    >
                      <td className="p-3">
                        <Badge
                          variant="outline"
                          className="bg-blue-100 text-blue-700 border-blue-200"
                        >
                          {u.id}
                        </Badge>
                      </td>
                      <td className="p-3 font-medium text-gray-800">
                        {u.username}
                      </td>
                      <td className="p-3 text-gray-600">{u.email}</td>
                      <td className="p-3">
                        <Badge
                          className={
                            u.role?.name === "admin"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-green-100 text-green-700"
                          }
                        >
                          {u.role?.name}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Obat Section */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Pill className="h-6 w-6" />
              Inventori Obat
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-green-100">
                    <th className="text-left p-3 font-semibold text-gray-700">
                      Nama Obat
                    </th>
                    <th className="text-left p-3 font-semibold text-gray-700">
                      Harga
                    </th>
                    <th className="text-left p-3 font-semibold text-gray-700">
                      Kategori
                    </th>
                    <th className="text-left p-3 font-semibold text-gray-700">
                      Stok
                    </th>
                    <th className="text-left p-3 font-semibold text-gray-700">
                      Expired
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {obats?.map((o, index) => {
                    const stok = o.stok?.[0]?.jumlah || 0;
                    const isLowStock = stok < 10;
                    const expiredDate = new Date(o.stok?.[0]?.expired);
                    const isExpiringSoon =
                      expiredDate <
                      new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

                    return (
                      <tr
                        key={o.id}
                        className={`hover:bg-green-50 transition-colors ${
                          index % 2 === 0 ? "bg-gray-50" : "bg-white"
                        }`}
                      >
                        <td className="p-3 font-medium text-gray-800">
                          {o.nama}
                        </td>
                        <td className="p-3">
                          <span className="font-semibold text-green-600">
                            Rp{" "}
                            {Number.parseInt(o.harga).toLocaleString("id-ID")}
                          </span>
                        </td>
                        <td className="p-3">
                          <Badge className="bg-teal-100 text-teal-700">
                            {o.kategori?.nama}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Badge
                            className={
                              isLowStock
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                            }
                          >
                            {stok} unit
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Badge
                            className={
                              isExpiringSoon
                                ? "bg-amber-100 text-amber-700"
                                : "bg-gray-100 text-gray-700"
                            }
                          >
                            {expiredDate.toLocaleDateString("id-ID")}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Pembelian Section */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Truck className="h-6 w-6" />
              Riwayat Pembelian
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {pembelians?.map((p) => (
                <div
                  key={p.id}
                  className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-4 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Package className="h-5 w-5 text-purple-600" />
                      <span className="font-semibold text-gray-800">
                        Supplier: {p.supplier?.nama}
                      </span>
                    </div>
                    <Badge className="bg-purple-100 text-purple-700 text-lg px-3 py-1">
                      Rp {Number.parseInt(p.total).toLocaleString("id-ID")}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {p.detail?.map((d) => (
                      <div
                        key={d.id}
                        className="bg-white rounded-md p-3 border border-purple-100"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Pill className="h-4 w-4 text-green-600" />
                          <span className="font-medium text-gray-800">
                            {d.obat?.nama}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          {d.jumlah} unit × Rp{" "}
                          {Number.parseInt(d.harga).toLocaleString("id-ID")}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Transaksi Section */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-xl">
              <ShoppingCart className="h-6 w-6" />
              Riwayat Transaksi
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {transaksis?.map((t) => (
                <div
                  key={t.id}
                  className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-lg p-4 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <UserCheck className="h-5 w-5 text-orange-600" />
                      <span className="font-semibold text-gray-800">
                        User: {t.user?.username}
                      </span>
                    </div>
                    <Badge className="bg-orange-100 text-orange-700 text-lg px-3 py-1">
                      Rp {Number.parseInt(t.total).toLocaleString("id-ID")}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {t.detail?.map((d) => (
                      <div
                        key={d.id}
                        className="bg-white rounded-md p-3 border border-orange-100"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Pill className="h-4 w-4 text-green-600" />
                          <span className="font-medium text-gray-800">
                            {d.obat?.nama}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          {d.jumlah} unit × Rp{" "}
                          {Number.parseInt(d.harga).toLocaleString("id-ID")}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default BerandaAdmin;
