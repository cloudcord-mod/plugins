const { React, ReactNative } = bunny.metro.common;
const { View, Text, TextInput, ScrollView } = ReactNative;
const { findByStoreName } = bunny.metro;
const { after } = bunny.api.patcher;
const storage = bunny.plugin.createStorage();
let removeWalletPatch;
let wallet;

function accountId() {
    return findByStoreName("UserStore")?.getCurrentUser?.()?.id;
}

function previewBalance() {
    const id = accountId();
    const balance = id ? storage.balances?.[id] : undefined;
    return Number.isSafeInteger(balance) && balance >= 0 ? balance : undefined;
}

function attachWalletPatch() {
    if (removeWalletPatch) return;
    const candidate = findByStoreName("WalletBalanceStore");
    if (typeof candidate?.getBalance !== "function") return;
    removeWalletPatch = after("getBalance", candidate, (_, actual) => previewBalance() ?? actual);
    wallet = candidate;
}

function refreshWallet() {
    wallet?.emitChange?.();
}

function SettingsComponent() {
    const id = accountId();
    const [text, setText] = React.useState(() => String(previewBalance() ?? ""));
    const [supported, setSupported] = React.useState(() => Boolean(wallet));
    React.useEffect(() => {
        attachWalletPatch();
        setSupported(Boolean(wallet));
    }, []);
    return React.createElement(ScrollView, { keyboardShouldPersistTaps: "handled", contentContainerStyle: { padding: 16 } },
        React.createElement(View, { style: { backgroundColor: "#2b2d31", borderRadius: 14, padding: 16, gap: 10 } },
            React.createElement(Text, { style: { color: "#fff", fontSize: 18, fontWeight: "600" } }, "FakeOrbs"),
            React.createElement(Text, { style: { color: "#b5bac1" } }, !supported ? "This Discord build does not expose a compatible wallet." : id ? "Enter a local preview balance. Leave it blank to show your real balance." : "Sign in to configure a preview balance."),
            React.createElement(TextInput, {
                accessibilityLabel: "Preview Orbs balance",
                editable: Boolean(id && supported),
                keyboardType: "number-pad",
                maxLength: 9,
                placeholder: "Preview balance",
                placeholderTextColor: "#b5bac1",
                value: text,
                style: { backgroundColor: "#1e1f22", color: "#fff", padding: 12, borderRadius: 8 },
                onChangeText(value) {
                    if (!id || accountId() !== id) return;
                    const clean = value.replace(/\D/g, "").slice(0, 9);
                    const balances = { ...storage.balances };
                    if (clean) balances[id] = Number(clean);
                    else delete balances[id];
                    storage.balances = balances;
                    setText(clean);
                    refreshWallet();
                }
            })
        )
    );
}

var plugin = definePlugin({
    SettingsComponent,
    start() { attachWalletPatch(); refreshWallet(); },
    stop() {
        removeWalletPatch?.();
        removeWalletPatch = undefined;
        refreshWallet();
        wallet = undefined;
    }
});
