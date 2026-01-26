export interface Account {
    id: string;
    name: string;
    type: string;
    balance: number;
    last_digits: string;
    color: string;
    user_id: string;
    created_at: string;
}

export const ACCOUNT_THEMES = [
    "bg-gray-900",
    "bg-blue-500",
    "bg-orange-400",
    "bg-green-500",
    "bg-purple-400",
    "bg-red-600",
]

export const CARD_TYPES = [
    "Current",
    "Savings",
    "Investments"
];