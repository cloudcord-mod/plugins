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
  }, !tool || tool === "gift" ? /* @__PURE__ */React.createElement(K.Section, {
    title: "Fake Nitro gift",
    description: "Shows as a Nitro gift only on your device. Everyone else sees an invalid link, and it can't be redeemed."
  }, /* @__PURE__ */React.createElement(K.Field, {
    label: "Gift"
  }, /* @__PURE__ */React.createElement(K.Chips, {
    options: host.GIFT_PLANS.map(item => ({
      value: item.id,
      label: item.label
    })),
    value: state.giftPlan ?? host.GIFT_PLANS[0].id,
    onChange: value => save({
      ...state,
      giftPlan: value,
      giftCode: state.giftCode && host.newGiftCode()
    })
  })), /* @__PURE__ */React.createElement(K.Field, {
    label: "Design"
  }, /* @__PURE__ */React.createElement(K.Chips, {
    options: host.GIFT_STYLES,
    value: state.giftStyle ?? 4,
    onChange: value => save({
      ...state,
      giftStyle: value,
      giftCode: state.giftCode && host.newGiftCode()
    })
  })), link ? /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-xs/medium",
    color: "text-muted"
  }, "Changing the gift or design makes a new link, because Discord remembers each link once it's shown.") : null, link ? /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/semibold",
    selectable: true
  }, link) : null, /* @__PURE__ */React.createElement(host.View, {
    style: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8
    }
  }, /* @__PURE__ */React.createElement(host.Button, {
    text: link ? "Refresh link" : "Make link",
    variant: "primary",
    size: "sm",
    onPress: () => save({
      ...state,
      giftCode: host.newGiftCode(),
      giftPaused: false
    })
  }), link ? /* @__PURE__ */React.createElement(host.Button, {
    text: "Copy",
    variant: "secondary",
    size: "sm",
    onPress: () => {
      try {
        host.findByProps("setString", "getString")?.setString?.(link);
        host.showToast("Copied gift link.");
      } catch {
        host.Alert.alert("Gift link", link);
      }
    }
  }) : null, link ? /* @__PURE__ */React.createElement(host.Button, {
    text: "Remove",
    variant: "secondary",
    size: "sm",
    onPress: () => save({
      ...state,
      giftCode: void 0
    })
  }) : null)) : null);
}
function FakeGift() {
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16,
      paddingBottom: 48
    }
  }, /* @__PURE__ */React.createElement(ExtrasCard, {
    section: "previews",
    tool: "gift",
    onReset: () => host.refreshPreview()
  }));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling FakeGift.');
        host.setEnabled(true);
    },
    SettingsComponent() { return host ? React.createElement(FakeGift) : null; },
    stop() { host?.setEnabled(false); host = undefined; }
});
