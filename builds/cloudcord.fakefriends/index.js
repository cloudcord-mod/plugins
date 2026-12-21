const { React } = bunny.metro.common;
let host;
function FakeFriends() {
  const [draft, setDraft] = host.useState("");
  const [friends, setFriends] = host.useState([]);
  const name = draft.trim();
  const duplicate = friends.some(friend => friend.toLowerCase() === name.toLowerCase());
  const add = () => {
    if (!name || duplicate || friends.length >= 30) return;
    setFriends([...friends, name]);
    setDraft("");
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
  }, "Friends \xB7 ", friends.length), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/normal"
  }, "Local preview. Closing this page clears the list. No requests are sent."), /* @__PURE__ */React.createElement(host.TextInput, {
    accessibilityLabel: "Friend name",
    placeholder: "Display name",
    maxLength: 32,
    value: draft,
    onChange: setDraft
  }), /* @__PURE__ */React.createElement(host.Button, {
    text: duplicate ? "Already in list" : "Add to preview",
    disabled: !name || duplicate || friends.length >= 30,
    onPress: add
  }), friends.map(friend => /* @__PURE__ */React.createElement(host.Card, {
    key: friend
  }, /* @__PURE__ */React.createElement(host.Stack, {
    spacing: 8
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-md/bold"
  }, friend), /* @__PURE__ */React.createElement(host.Button, {
    variant: "secondary",
    text: "Remove",
    onPress: () => setFriends(friends.filter(item => item !== friend))
  }))))));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling FakeFriends.');
    },
    SettingsComponent() { return host ? React.createElement(FakeFriends) : null; },
    stop() { host = undefined; }
});
