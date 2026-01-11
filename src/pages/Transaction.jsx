import { useEffect, useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "../components/Navbar";
import HeaderInfo from "../components/HeaderInfo";
import api from "../services/api";
import { setUser, setBalance } from "../redux/authSlice";

const Transaction = () => {
  const dispatch = useDispatch();
  const [transactions, setTransactions] = useState([]);
  const [offset, setOffset] = useState(0);
  const [limit] = useState(5);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHeaderData = async () => {
      try {
        const profileRes = await api.get("/profile");
        dispatch(setUser(profileRes.data.data));
        const balanceRes = await api.get("/balance");
        dispatch(setBalance(balanceRes.data.data.balance));
      } catch (error) {
        console.error(error);
      }
    };
    fetchHeaderData();
  }, [dispatch]);

  const fetchTransactions = useCallback(
    async (currentOffset) => {
      setLoading(true);
      try {
        const response = await api.get(
          `/transaction/history?offset=${currentOffset}&limit=${limit}`
        );
        const newRecords = response.data.data.records;
        if (currentOffset === 0) {
          setTransactions(newRecords);
        } else {
          setTransactions((prev) => [...prev, ...newRecords]);
        }
        if (newRecords.length < limit) {
          setHasMore(false);
        }
      } catch {
        toast.error("Gagal mengambil riwayat transaksi");
      } finally {
        setLoading(false);
      }
    },
    [limit]
  );

  useEffect(() => {
    fetchTransactions(0);
  }, [fetchTransactions]);

  const handleShowMore = () => {
    const newOffset = offset + limit;
    setOffset(newOffset);
    fetchTransactions(newOffset);
  };

  const formatDate = (dateString) => {
    const options = {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("id-ID", options) + " WIB";
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <Navbar />
      <ToastContainer position="top-center" />

      <div className="max-w-7xl mx-auto px-4 md:px-16 mt-8">
        <HeaderInfo />
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-6">
            Semua Transaksi
          </h2>

          <div className="space-y-4">
            {transactions.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 flex justify-between items-center hover:bg-gray-50 transition"
              >
                <div>
                  <h3
                    className={`text-xl font-bold mb-1 ${
                      item.transaction_type === "TOPUP"
                        ? "text-green-500"
                        : "text-primary"
                    }`}
                  >
                    {item.transaction_type === "TOPUP" ? "+ " : "- "}
                    Rp{item.total_amount.toLocaleString("id-ID")}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {formatDate(item.created_on)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-700">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
            {transactions.length === 0 && !loading && (
              <p className="text-center text-gray-400 py-10">
                Belum ada transaksi
              </p>
            )}
          </div>
          {hasMore && (
            <div className="text-center mt-8">
              <button
                onClick={handleShowMore}
                disabled={loading}
                className="text-primary font-bold text-sm hover:underline disabled:opacity-50"
              >
                {loading ? "Loading..." : "Show more"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transaction;
