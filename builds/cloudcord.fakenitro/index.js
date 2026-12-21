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
  }, !tool || tool === "nitro" ? /* @__PURE__ */React.createElement(K.Section, {
    title: "Fake Nitro",
    description: "Only on this device. Nothing changes for other people."
  }, /* @__PURE__ */React.createElement(host.ToggleRow, {
    label: "Act like I have Nitro",
    subLabel: "Removes Nitro previews and upsells. Real Nitro features still need Nitro",
    value: state.fakeNitro === true,
    onPress: () => save({
      ...state,
      fakeNitro: !state.fakeNitro
    })
  })) : null);
}
function FakeNitro() {
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16,
      paddingBottom: 48
    }
  }, /* @__PURE__ */React.createElement(ExtrasCard, {
    section: "previews",
    tool: "nitro",
    onReset: () => host.refreshPreview()
  }));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling FakeNitro.');
        host.setEnabled(true);
    },
    SettingsComponent() { return host ? React.createElement(FakeNitro) : null; },
    stop() { host?.setEnabled(false); host = undefined; }
});
