import { createAccount, deleteAccount, getAccountById, updateAccount } from "@/api/account";
import { useAuth } from "@/context/AuthContext";
import { ACCOUNT_THEMES } from "@/types/account";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

export function useAccountForm(id?: string) {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    bank: "",
    last4: "",
    balance: "",
    color: ACCOUNT_THEMES[0],
    type: "Physical",
  });

  useEffect(() => {
    if (id) {
      setLoading(true);
      getAccountById(id)
        .then((data) => { setForm({
            bank: data.name,
            last4: data.last_digits,
            balance: String(data.balance),
            color: data.color,
            type: data.type || "Physical",
          });
        })
        .catch((e) => console.error(e))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const saveAccount = async () => {
    if (!form.bank || !form.balance) {
      return Alert.alert("Missing Info", "Please enter a bank details and current balance.");
    }
    if (!user) return;

    setLoading(true);
    try {
      const payload = {
        name: form.bank,
        type: form.type,
        balance: parseFloat(form.balance),
        last_digits: form.last4 || "0000",
        color: form.color,
        user_id: user.id,
      };

      if (id) {
        await updateAccount(id, payload);
      } else {
        await createAccount(payload);
      }
      router.back();
    } catch (e: any) {
      Alert.alert("Error", e.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteCard = () => {
    Alert.alert("Delete Card", "Are you sure? This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive",
        onPress: async () => {
          if (id) {
            setLoading(true);
            try {
              await deleteAccount(id);
              router.back();
            } catch (e: any) {
              Alert.alert("Error", e.message);
            } finally {
              setLoading(false);
            }
          }
        },
      },
    ]);
  };

  return { form, setForm, loading, saveAccount, deleteCard };
}