const { React } = bunny.metro.common;
let host;
function ExtrasCard({
  section,
  onReset,
  tool
}) {
  const [, force] = host.useReducer(x => x + 1, 0);
  const K = host.modules["@core/ui/settings/components/ProfileStudio"];
  const [friendId, setFriendId] = host.useState("");
  const [inputKey, setInputKey] = host.useState(0);
  const add = async () => {
    if (await host.addFakeFriendRequest(friendId)) {
      setFriendId("");
      setInputKey(key => key + 1);
    }
    force();
  };
  const state = host.extrasState();
  const link = state.giftCode ? "https://discord.gift/" + state.giftCode : "";
  const save = next => {
    host.setExtras(next);
    host.applyFakeNitro();
    force();
  };
  return /* @__PURE__ */React.createElement(host.View, {
    style: {
      padding: 16,
      gap: 24
    }
  }, !tool || tool === "conversations" ? /* @__PURE__ */React.createElement(FakeConversationsList, null) : null);
}
function FakeConversationsList() {
  const K = host.modules["@core/ui/settings/components/ProfileStudio"];
  const [, force] = host.useReducer(x => x + 1, 0);
  const list = host.savedConversations();
  if (!list.length) return null;
  return /* @__PURE__ */React.createElement(K.Section, {
    title: "All your fake conversations (" + list.length + ")",
    description: "Delete one to remove its messages (and its DM, if it made one) from this device."
  }, list.map(item => /* @__PURE__ */React.createElement(host.View, {
    key: item.id,
    style: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8
    }
  }, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/medium",
    style: {
      flex: 1
    }
  }, item.name + (item.dm ? " (DM)" : "") + " \xB7 " + item.lines.length + " messages"), /* @__PURE__ */React.createElement(host.Button, {
    text: "Delete",
    variant: "destructive",
    size: "sm",
    onPress: () => {
      host.fakeMessages?.hide(item.id);
      host.saveConversations(host.savedConversations().filter(other => other.id !== item.id));
      force();
    }
  }))));
}
function FakeConversations() {
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16,
      paddingBottom: 48
    }
  }, /* @__PURE__ */React.createElement(ExtrasCard, {
    section: "previews",
    tool: "conversations",
    onReset: () => host.refreshPreview()
  }));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling FakeConversations.');
    },
    SettingsComponent() { return host ? React.createElement(FakeConversations) : null; },
    stop() { host = undefined; }
});
