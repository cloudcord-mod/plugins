const { React } = bunny.metro.common;
let host;
function FakeFriends() {
  const friendsApi = host.modules["@core/ui/settings/pages/FakeProfile"];
  host.useProxy(host.settings);
  const [draft, setDraft] = host.useState("");
  const [busy, setBusy] = host.useState(false);
  const [error, setError] = host.useState("");
  const friends = friendsApi.savedFakeFriends();
  const add = async () => {
    if (!draft.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      await friendsApi.addFakeFriendById(draft);
      setDraft("");
    } catch (error2) {
      setError(error2 instanceof Error ? error2.message : "Couldn't add this user.");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16
    }
  }, /* @__PURE__ */React.createElement(host.Stack, {
    spacing: 12
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "heading-lg/bold"
  }, "Fake Friends"), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/normal"
  }, "Add someone to your Friends list on this device. No request is sent."), /* @__PURE__ */React.createElement(host.TextInput, {
    accessibilityLabel: "Discord user ID",
    placeholder: "Paste a Discord user ID",
    maxLength: 20,
    keyboardType: "number-pad",
    value: draft,
    onChange: value => {
      setDraft(value);
      setError("");
    }
  }), /* @__PURE__ */React.createElement(host.Button, {
    text: busy ? "Looking up user\u2026" : "Add fake friend",
    disabled: !draft.trim() || busy,
    onPress: () => void add()
  }), error ? /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/medium",
    color: "text-danger"
  }, error) : null, friends.map(friend => /* @__PURE__ */React.createElement(host.Card, {
    key: friend.id
  }, /* @__PURE__ */React.createElement(host.Stack, {
    spacing: 8
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-md/bold"
  }, friend.user.global_name || friend.user.username), /* @__PURE__ */React.createElement(host.Button, {
    variant: "secondary",
    text: "Remove fake friend",
    onPress: () => friendsApi.removeFakeFriendById(friend.id)
  }))))));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!(host?.modules?.["@core/ui/settings/pages/FakeProfile"]?.addFakeFriendById)) throw new Error('Update CloudCord Mobile before enabling FakeFriends.');
    },
    SettingsComponent() { return host ? React.createElement(FakeFriends) : null; },
    stop() { host = undefined; }
});
