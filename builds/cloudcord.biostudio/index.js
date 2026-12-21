const { React } = bunny.metro.common;
let host;
function BioStudio() {
  const [bio, setBio] = host.useState("");
  const [prefix, setPrefix] = host.useState("");
  const output = bio.split("\n").map(line => line.trim() ? prefix + line.trim() : "").join("\n").trim();
  const count = Array.from(output).length;
  return /* @__PURE__ */React.createElement(host.ScrollView, {
    keyboardShouldPersistTaps: "handled",
    contentContainerStyle: {
      padding: 16
    }
  }, /* @__PURE__ */React.createElement(host.Stack, {
    spacing: 12
  }, /* @__PURE__ */React.createElement(host.TextInput, {
    multiline: true,
    accessibilityLabel: "Profile bio",
    placeholder: "Write your bio here",
    value: bio,
    onChange: setBio
  }), ["", "\u2726 ", "\u203A ", "\u2661 "].map(mark => /* @__PURE__ */React.createElement(host.Button, {
    key: mark || "plain",
    variant: mark === prefix ? "primary" : "secondary",
    text: mark || "Plain text",
    onPress: () => setPrefix(mark)
  })), /* @__PURE__ */React.createElement(host.Card, null, /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-md/normal"
  }, output || "Preview")), /* @__PURE__ */React.createElement(host.Text, {
    variant: "text-sm/normal"
  }, count, " / 190"), /* @__PURE__ */React.createElement(host.Button, {
    text: "Copy bio",
    disabled: !count || count > 190,
    onPress: async () => {
      await host.clipboard.setString(output);
      host.showToast("Bio copied");
    }
  })));
}
var plugin = definePlugin({
    start() {
        host = bunny.plugin.cloudCordTools?.();
        if (!host) throw new Error('Update CloudCord Mobile before enabling BioStudio.');
    },
    SettingsComponent() { return host ? React.createElement(BioStudio) : null; },
    stop() { host = undefined; }
});
