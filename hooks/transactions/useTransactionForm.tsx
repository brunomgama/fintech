import { fetchAccounts } from "@/api/account";
import { fetchCategories } from "@/api/categories";
import { createTransaction, deleteTransaction, getTransactionById, updateTransaction } from "@/api/transactions";
import { useAuth } from "@/context/AuthContext";
import { Account } from "@/types/account";
import { Category } from "@/types/category";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

export function useTransactionForm(id?: string) {
  const router = useRouter();
  const { user } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [accountId, setAccountId] = useState<string>("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [type, setType] = useState<"income" | "expense">("expense");

  useEffect(() => {
    async function init() {
      setLoading(true);
      try {
        const [accData, catData] = await Promise.all([
            fetchAccounts(), 
            fetchCategories()
        ]);
        setAccounts(accData);
        setCategories(catData);

        if (id) {
          const t = await getTransactionById(id);
          setTitle(t.title);
          setAmount(Math.abs(t.amount).toString());
          setAccountId(t.account_id);
          setCategoryId(t.category_id);
          setType(t.amount >= 0 ? "income" : "expense");
        } else {
          if (accData.length > 0) setAccountId(accData[0].id);
        }
      } catch (error) {
        console.error("Error loading form:", error);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [id]);

  const selectCategory = (cat: Category) => {
    setCategoryId(cat.id);
    if (cat.type) setType(cat.type);
  };

  const save = async () => {
    if (!title || !amount || !accountId || !categoryId) {
      Alert.alert("Missing Fields", "Please fill out all fields.");
      return;
    }

    setLoading(true);
    try {
      const finalAmount = parseFloat(amount) * (type === "expense" ? -1 : 1);
      const payload = {
        title,
        amount: finalAmount,
        account_id: accountId,
        category_id: categoryId,
        user_id: user?.id,
        date: new Date().toISOString(),
      };

      if (id) {
        await updateTransaction(id, payload);
      } else {
        await createTransaction(payload);
      }
      router.back();
    } catch (err: any) {
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    if (!id) return;
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: async () => {
          await deleteTransaction(id);
          router.back();
      }}
    ]);
  };

  return {
    accounts,
    categories,
    loading,
    title, setTitle,
    amount, setAmount,
    accountId, setAccountId,
    categoryId, selectCategory,
    type, setType,
    save,
    remove
  };
}