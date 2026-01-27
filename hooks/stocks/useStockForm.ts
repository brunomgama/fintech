import { addToPortfolio, updatePortfolio } from "@/api/stocks";
import { useAuth } from "@/context/AuthContext";
import { AssetType } from "@/types/stocks";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

export function useStockForm(params: any) {
  const router = useRouter();
  const { user } = useAuth();
  const isEditing = !!params.id;

  const [symbol, setSymbol] = useState("");
  const [name, setName] = useState("");
  const [shares, setShares] = useState("");
  const [type, setType] = useState<AssetType>('stock');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
      setSymbol(params.symbol || "");
      setName(params.name || "");
      setShares(params.shares || "");
      if (params.asset_type) setType(params.asset_type as AssetType);
    }
  }, [isEditing, params]);

  const save = async () => {
    if (!symbol || !shares) {
      Alert.alert("Missing Info", "Please enter a symbol and share count.");
      return;
    }
    if (!user) return;

    setLoading(true);
    try {
      if (isEditing) {
        await updatePortfolio(params.id, parseFloat(shares), type);
      } else {
        await addToPortfolio(user.id, symbol, name || symbol, parseFloat(shares), type);
      }
      router.dismiss();
      router.replace("/stocks");
    } catch (e: any) {
      Alert.alert("Error", e.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    symbol, setSymbol,
    name, setName,
    shares, setShares,
    type, setType,
    loading,
    isEditing,
    save
  };
}