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
  }, !tool || tool === "requests" ? /* @__PURE__ */React.createElement(K.Section, {
    title: "Fake friend request",
    description: "Device-only preview. Accept is blocked; Ignore removes it without contacting Discord."
  }, /* @__PURE__ */React.createElement(K.Field, {
    label: "User ID, mention or profile link"
  }, /* @__PURE__ */React.createElement(K.Input, {
    key: inputKey,
    defaultValue: friendId,
    placeholder: "Paste here",
    autoCapitalize: "none",
    autoCorrect: false,
    returnKeyType: "done",
    onChangeText: setFriendId,
    onSubmitEditing: () => void add(),
    placeholderTextColor: "#777"
  })), /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8
    }
  }, /* @__PURE__ */React.createElement(host.Button, {
    text: "Paste",
    variant: "secondary",
    size: "sm",
    onPress: async () => {
      try {
        const text = await host.findByProps("setString", "getString")?.getString?.();
        if (text) {
          setFriendId(String(text));
          setInputKey(key => key + 1);
        } else host.showToast("Clipboard is empty.");
      } catch {
        host.showToast("Couldn't read the clipboard.");
      }
    }
  }), /* @__PURE__ */React.createElement(host.Button, {
    text: "Add request",
    variant: "primary",
    size: "sm",
    onPress: () => void add()
  }), host.savedFakeRequests().length ? /* @__PURE__ */React.createElement(host.Button, {
    text: "Remove all (" + host.savedFakeRequests().length + ")",
    variant: "secondary",
    size: "sm",
    onPress: () => {
      host.clearFakeFriendRequests();
      force();
    }
  }) : null), host.parseUserId(friendId) ? /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    color: "text-muted"
  }, "User ID: " + host.parseUserId(friendId)) : null) : null);
}
function FakeFriendRequests() {
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16,
      paddingBottom: 48
    }
  }, /* @__PURE__ */React.createElement(ExtrasCard, {
    section: "previews",
    tool: "requests",
    onReset: () => host.refreshPreview()
  }));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling FakeFriendRequests.');
    },
    SettingsComponent() { return host ? React.createElement(FakeFriendRequests) : null; },
    stop() { host = undefined; }
});
